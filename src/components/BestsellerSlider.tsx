import { useRef, useState, useEffect } from 'react';
import { Card, Badge, Button, Container, Modal, Form, Row, Col, Image } from 'react-bootstrap';
import { FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './BestsellerSlider.css';

interface Product {
    _id: string;
    name: string;
    image: string;
    price: number;
    originalPrice?: number;
    rating: number;
    colors?: string[];
    isBestSeller: boolean;
}

const BestsellerSlider = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const scrollRef = useRef<HTMLDivElement>(null);
    const [showQuoteModal, setShowQuoteModal] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [mobile, setMobile] = useState('');
    const [quoteSubmitted, setQuoteSubmitted] = useState(false);

    const handleQuoteClick = (e: React.MouseEvent, product: Product) => {
        e.preventDefault();
        setSelectedProduct(product);
        setShowQuoteModal(true);
    };

    const handleQuoteSubmit = async () => {
        if (!selectedProduct) return;

        const mobileRegex = /^[0-9]{10}$/;
        if (!mobileRegex.test(mobile)) {
            alert('Please enter a valid 10-digit mobile number');
            return;
        }

        try {
            await axios.post('http://localhost:5000/api/quotes', {
                mobile,
                productId: selectedProduct._id,
                productName: selectedProduct.name,
                productImage: getImageUrl(selectedProduct.image)
            });
            setQuoteSubmitted(true);
            setTimeout(() => {
                setShowQuoteModal(false);
                setQuoteSubmitted(false);
                setMobile('');
                setSelectedProduct(null);
            }, 2000);
        } catch (error) {
            console.error('Error submitting quote:', error);
            alert('Failed to submit quote');
        }
    };

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/products');
                // Filter for best sellers
                const bestSellers = data.filter((p: any) => p.isBestSeller);
                setProducts(bestSellers);
            } catch (error) {
                console.error('Error fetching best sellers:', error);
            }
        };
        fetchProducts();
    }, []);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const { current } = scrollRef;
            const scrollAmount = 300; // Adjust based on card width
            if (direction === 'left') {
                current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
            } else {
                current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
            }
        }
    };

    // Helper to get full image URL
    const getImageUrl = (path: string) => {
        if (!path) return 'https://via.placeholder.com/300';
        return path.startsWith('http') ? path : `http://localhost:5000${path}`;
    };

    if (products.length === 0) return null;

    return (
        <section className="py-5 bg-white">
            <h4 className={'text-center text-dark mb-4'} >BEST SELLER</h4>
            <Container>
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h2 className="text-uppercase fw-bold mb-0">Bestseller</h2>
                    <div className="d-flex gap-2">
                        <Button variant="outline-dark" className="rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }} onClick={() => scroll('left')}>
                            <FaChevronLeft />
                        </Button>
                        <Button variant="outline-dark" className="rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }} onClick={() => scroll('right')}>
                            <FaChevronRight />
                        </Button>
                    </div>
                </div>

                <div className="product-slider-container" ref={scrollRef}>
                    {products.map((product) => (
                        <Link key={product._id} to={`/product/${product._id}`} className="text-decoration-none text-dark">
                            <Card className="product-card border-0 h-100">
                                <div className="position-relative">
                                    <Card.Img variant="top" src={getImageUrl(product.image)} className="product-img rounded-4" />
                                    <div className="position-absolute top-0 start-0 p-3 d-flex flex-column gap-2">
                                        <Badge bg="dark" className="text-uppercase px-3 py-2 rounded-pill fw-normal">Bestseller</Badge>
                                        {product.originalPrice && product.originalPrice > product.price && (
                                            <Badge bg="success" className="text-uppercase px-3 py-2 rounded-pill fw-normal">
                                                Save {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                                            </Badge>
                                        )}
                                    </div>
                                    <div className="position-absolute bottom-0 end-0 p-3">
                                        <Badge bg="light" text="dark" className="d-flex align-items-center gap-1 px-2 py-1 rounded-3 shadow-sm">
                                            <FaStar className="text-warning" /> {product.rating || 0}
                                        </Badge>
                                    </div>
                                </div>
                                <Card.Body className="px-0 pt-3">
                                    <Card.Title className="text-uppercase fw-bold fs-6 mb-1">{product.name}</Card.Title>
                                    <div className="d-flex align-items-center gap-2 mb-2">
                                        <span className="text-success fw-bold">₹{product.price.toFixed(2)}</span>
                                        {product.originalPrice && product.originalPrice > product.price && (
                                            <span className="text-muted text-decoration-line-through small">₹{product.originalPrice.toFixed(2)}</span>
                                        )}
                                    </div>
                                    {/* Colors are not yet in the backend model fully, so we might skip or mock them if needed. 
                                        For now, hiding color circles if data is missing to avoid errors. 
                                    */}
                                    {product.colors && product.colors.length > 0 && (
                                        <div className="d-flex gap-2">
                                            {product.colors.map((color, idx) => (
                                                <div
                                                    key={idx}
                                                    className="rounded-circle border border-1"
                                                    style={{ width: '16px', height: '16px', backgroundColor: color, cursor: 'pointer' }}
                                                ></div>
                                            ))}
                                            <span className="small text-muted">+ more</span>
                                        </div>
                                    )}
                                    <Button
                                        variant="warning"
                                        className="w-100 mt-3 text-white fw-bold"
                                        style={{ backgroundColor: '#004d40', borderColor: '#004d40' }}
                                        onClick={(e) => handleQuoteClick(e, product)}
                                    >
                                        Get Quote
                                    </Button>
                                </Card.Body>
                            </Card>
                        </Link>
                    ))}
                </div>
            </Container>

            <Modal show={showQuoteModal} onHide={() => setShowQuoteModal(false)} size="lg" centered>
                <Modal.Header closeButton className="border-0">
                </Modal.Header>
                <Modal.Body>
                    {selectedProduct && (
                        <Row>
                            <Col md={6} className="border-end">
                                <div className="text-center mb-3">
                                    <Image src={getImageUrl(selectedProduct.image)} fluid style={{ maxHeight: '300px', objectFit: 'contain' }} />
                                </div>
                                <h5>{selectedProduct.name}</h5>
                                <h4 className="fw-bold">₹ {selectedProduct.price?.toLocaleString()} <small className="text-muted fs-6 fw-normal">/ Piece</small></h4>
                                <p className="text-muted small">Sold By - Modern Steel Furniture</p>
                            </Col>
                            <Col md={6} className="p-4">
                                {quoteSubmitted ? (
                                    <div className="text-center text-success py-5">
                                        <h4>Thank you!</h4>
                                        <p>We will contact you shortly.</p>
                                    </div>
                                ) : (
                                    <>
                                        <h5 className="mb-4">Get Best Quote and details from "Modern Steel Furniture" on your mobile quickly</h5>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Mobile Number</Form.Label>
                                            <div className="d-flex border rounded p-1">
                                                <div className="bg-light px-2 py-1 d-flex align-items-center border-end">
                                                    <img src="https://flagcdn.com/w20/in.png" alt="India" className="me-1" /> +91
                                                </div>
                                                <Form.Control
                                                    type="text"
                                                    placeholder="Enter your mobile"
                                                    className="border-0 shadow-none"
                                                    value={mobile}
                                                    onChange={(e) => {
                                                        const val = e.target.value;
                                                        if (/^\d*$/.test(val) && val.length <= 10) {
                                                            setMobile(val);
                                                        }
                                                    }}
                                                    maxLength={10}
                                                />
                                            </div>
                                            <Form.Text className="text-muted">
                                                We will contact you on this number
                                            </Form.Text>
                                        </Form.Group>
                                        <Button
                                            variant="success"
                                            className="w-100 py-2"
                                            style={{ backgroundColor: '#00a99d', borderColor: '#00a99d' }}
                                            onClick={handleQuoteSubmit}
                                        >
                                            Submit Now
                                        </Button>
                                    </>
                                )}
                            </Col>
                        </Row>
                    )}
                </Modal.Body>
            </Modal>
        </section>
    );
};

export default BestsellerSlider;
