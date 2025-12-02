import { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Row, Col, Button, Form, Table, Badge, Image, Modal } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { FaTruck, FaTools, FaShieldAlt, FaTag } from 'react-icons/fa';
import slider3 from '../assets/images/slider-3.png'; // Using as placeholder for furniture
import './ProductDetails.css';

const ProductDetails = () => {
    const { id } = useParams();
    // const navigate = useNavigate(); // Removed unused navigate
    const [mainImage, setMainImage] = useState(slider3);
    const [quantity, setQuantity] = useState(1);
    const [showQuoteModal, setShowQuoteModal] = useState(false);
    const [mobile, setMobile] = useState('');
    const [quoteSubmitted, setQuoteSubmitted] = useState(false);

    const handleQuoteSubmit = async () => {
        const mobileRegex = /^[0-9]{10}$/;
        if (!mobileRegex.test(mobile)) {
            alert('Please enter a valid 10-digit mobile number');
            return;
        }

        try {
            await axios.post('http://localhost:5000/api/quotes', {
                mobile,
                productId: product._id,
                productName: product.name,
                productImage: mainImage
            });
            setQuoteSubmitted(true);
            setTimeout(() => {
                setShowQuoteModal(false);
                setQuoteSubmitted(false);
                setMobile('');
            }, 2000);
        } catch (error) {
            console.error('Error submitting quote:', error);
            alert('Failed to submit quote');
        }
    };

    const [product, setProduct] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const { data } = await axios.get(`http://localhost:5000/api/products/${id}`);
                setProduct(data);
                if (data.image) setMainImage(`http://localhost:5000${data.image}`);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching product:', error);
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    if (loading) return <div className="text-center py-5">Loading...</div>;
    if (!product) return <div className="text-center py-5">Product not found</div>;

    return (
        <div className="bg-light py-5">
            <Container className="bg-white p-4 rounded-3 shadow-sm">
                <Row>
                    {/* Left Column - Image Gallery */}
                    <Col lg={7} className="mb-4 mb-lg-0">
                        <div className="product-main-image mb-3 position-relative">
                            <Image src={mainImage} alt={product.title} fluid className="rounded-3 w-100" />
                            <Button variant="light" className="position-absolute top-50 start-0 translate-middle-y ms-2 rounded-circle shadow-sm">
                                &lt;
                            </Button>
                            <Button variant="light" className="position-absolute top-50 end-0 translate-middle-y me-2 rounded-circle shadow-sm">
                                &gt;
                            </Button>
                        </div>
                        <div className="d-flex gap-2 overflow-auto">
                            {product.thumbnails && product.thumbnails.map((thumb: string, idx: number) => (
                                <img
                                    key={idx}
                                    src={`http://localhost:5000${thumb}`}
                                    alt={`Thumbnail ${idx}`}
                                    className={`rounded-2 cursor-pointer border ${mainImage === `http://localhost:5000${thumb}` ? 'border-primary' : 'border-light'}`}
                                    style={{ width: '80px', height: '80px', objectFit: 'cover', cursor: 'pointer' }}
                                    onClick={() => setMainImage(`http://localhost:5000${thumb}`)}
                                    onMouseEnter={() => setMainImage(`http://localhost:5000${thumb}`)}
                                />
                            ))}
                        </div>

                        {/* Banner below image as seen in screenshot */}
                        <div className="mt-4 p-3 bg-warning bg-opacity-10 border border-warning rounded-3 d-flex justify-content-between align-items-center">
                            <div>
                                <h5 className="text-danger fw-bold mb-0">WEDDING SEASON Sale</h5>
                                <small className="text-dark fw-bold">UPTO 50% OFF</small>
                            </div>
                            <Badge bg="primary" className="p-2">HDFC BANK</Badge>
                        </div>
                    </Col>

                    {/* Right Column - Product Details */}
                    <Col lg={5}>
                        <div className="d-flex justify-content-between align-items-start">
                            <div>
                                <h2 className="fw-bold mb-1">{product.name} <span className="text-muted fs-5 fw-normal">{product.category}</span></h2>
                                <p className="text-warning mb-2 small">By {product.brand}</p>
                            </div>
                            <Badge bg="danger" className="fw-normal"><FaTag /> 4 sold in last 24 hours</Badge>
                        </div>

                        <div className="mb-3">
                            <span className="display-6 fw-bold text-orange">₹{product.price?.toLocaleString()}</span>
                            {product.originalPrice && (
                                <span className="text-muted text-decoration-line-through ms-2">₹{product.originalPrice.toLocaleString()}</span>
                            )}
                            {product.originalPrice && product.price && (
                                <span className="text-success fw-bold ms-2">{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF</span>
                            )}
                            <small className="text-muted d-block">Incl all taxes*</small>
                        </div>

                        <div className="d-flex gap-3 mb-4 bg-light p-3 rounded-3">
                            <div className="d-flex align-items-center gap-2">
                                <FaShieldAlt className="text-muted" />
                                <div className="lh-1">
                                    <small className="d-block fw-bold">36 Months'</small>
                                    <small className="text-muted" style={{ fontSize: '0.7rem' }}>Warranty</small>
                                </div>
                            </div>
                            <div className="vr"></div>
                            <div className="d-flex align-items-center gap-2">
                                <FaTools className="text-muted" />
                                <div className="lh-1">
                                    <small className="d-block fw-bold">Free Installation</small>
                                </div>
                            </div>
                            <div className="vr"></div>
                            <div className="d-flex align-items-center gap-2">
                                <FaTruck className="text-muted" />
                                <div className="lh-1">
                                    <small className="d-block fw-bold">Free Delivery</small>
                                </div>
                            </div>
                        </div>

                        <div className="mb-4">
                            <Form.Label className="fw-bold small">Delivery : <span className="text-muted fw-normal">( Check Delivery availability by are your area )</span></Form.Label>
                            <div className="d-flex gap-2">
                                <Form.Control type="text" placeholder="Enter Pincode" />
                                <Button variant="warning" className="text-white">Check</Button>
                            </div>
                        </div>

                        <div className="mb-4 d-flex align-items-center gap-3">
                            <span className="fw-bold">Quantity</span>
                            <Form.Select
                                style={{ width: '80px' }}
                                value={quantity}
                                onChange={(e) => setQuantity(parseInt(e.target.value))}
                            >
                                {[1, 2, 3, 4, 5].map(num => (
                                    <option key={num} value={num}>{num}</option>
                                ))}
                            </Form.Select>
                        </div>

                        <div className="d-grid gap-2 mb-4">
                            <Button variant="light" size="lg" className="border fw-bold">ADD TO CART</Button>
                            <Button
                                variant="warning"
                                size="lg"
                                className="text-white fw-bold"
                                style={{ backgroundColor: '#004d40', borderColor: '#004d40' }}
                                onClick={() => setShowQuoteModal(true)}
                            >
                                Get Quote
                            </Button>
                        </div>

                        <div className="mb-4">
                            <h6 className="fw-bold">Available offers:</h6>
                            <ul className="list-unstyled small mb-0">
                                <li className="mb-1"><FaTag className="text-primary me-2" /> EMI - Starting from Rs 5250 on HDFC credit card & More</li>
                            </ul>
                        </div>

                        <div className="mb-4">
                            <h6 className="fw-bold mb-2">Finish Option</h6>
                            <div className="d-flex gap-3">
                                {product.finishOptions && product.finishOptions.map((option: any, idx: number) => (
                                    <div key={idx} className="text-center cursor-pointer">
                                        <img src={`http://localhost:5000${option.image}`} alt={option.name} className="rounded-2 border mb-1" style={{ width: '80px', height: '60px', objectFit: 'cover' }} />
                                        <small className="d-block">{option.name}</small>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h5 className="fw-bold mb-3 border-bottom pb-2">Product Details</h5>
                            <Table borderless size="sm" className="product-details-table">
                                <tbody>
                                    <tbody>
                                        <tr className="border-bottom">
                                            <td className="text-muted w-50 py-2">Brand :</td>
                                            <td className="py-2">{product.brand}</td>
                                        </tr>
                                        <tr className="border-bottom">
                                            <td className="text-muted w-50 py-2">SKU :</td>
                                            <td className="py-2">{product.sku}</td>
                                        </tr>
                                        {product.specifications && product.specifications.map((spec: any, idx: number) => (
                                            <tr key={idx} className="border-bottom">
                                                <td className="text-muted w-50 py-2">{spec.label} :</td>
                                                <td className="py-2">{spec.value}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </tbody>
                            </Table>
                        </div>
                    </Col>
                </Row>
            </Container>

            <Modal show={showQuoteModal} onHide={() => setShowQuoteModal(false)} size="lg" centered>
                <Modal.Header closeButton className="border-0">
                </Modal.Header>
                <Modal.Body>
                    <Row>
                        <Col md={6} className="border-end">
                            <div className="text-center mb-3">
                                <Image src={mainImage} fluid style={{ maxHeight: '300px', objectFit: 'contain' }} />
                            </div>
                            <h5>{product.name}</h5>
                            <h4 className="fw-bold">₹ {product.price?.toLocaleString()} <small className="text-muted fs-6 fw-normal">/ Piece</small></h4>
                            <p className="text-muted small">Sold By - Modern Steel Furniture</p>
                            <ul className="list-unstyled small text-muted">
                                <li>Load per Layer: 100 kg</li>
                                <li>Number of Shelves: 6</li>
                                <li>Material: metal</li>
                                <li>Color: Gray</li>
                            </ul>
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
                </Modal.Body>
            </Modal>
        </div>
    );
};

export default ProductDetails;
