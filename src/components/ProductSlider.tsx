import { useRef } from 'react';
import { Card, Badge, Button, Container } from 'react-bootstrap';
import { FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import './BestsellerSlider.css'; // Reusing existing styles

interface Product {
    id: string | number;
    name: string;
    image: string;
    price: number;
    originalPrice?: number;
    rating: number;
    colors?: string[];
    badge?: string;
}

interface ProductSliderProps {
    title: string;
    products: Product[];
}

const ProductSlider = ({ title, products }: ProductSliderProps) => {
    const scrollRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const { current } = scrollRef;
            const scrollAmount = 300;
            if (direction === 'left') {
                current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
            } else {
                current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
            }
        }
    };

    return (
        <section className="py-5 bg-white">
            <Container>
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h2 className="text-uppercase fw-bold mb-0">{title}</h2>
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
                        <Link key={product.id} to={`/product/${product.id}`} className="text-decoration-none text-dark">
                            <Card className="product-card border-0 h-100">
                                <div className="position-relative">
                                    <Card.Img variant="top" src={product.image} className="product-img rounded-4" />
                                    <div className="position-absolute top-0 start-0 p-3 d-flex flex-column gap-2">
                                        {product.badge && (
                                            <Badge bg="dark" className="text-uppercase px-3 py-2 rounded-pill fw-normal">{product.badge}</Badge>
                                        )}
                                        <Badge bg="success" className="text-uppercase px-3 py-2 rounded-pill fw-normal">Save 25%</Badge>
                                    </div>
                                    <div className="position-absolute bottom-0 end-0 p-3">
                                        <Badge bg="light" text="dark" className="d-flex align-items-center gap-1 px-2 py-1 rounded-3 shadow-sm">
                                            <FaStar className="text-warning" /> {product.rating}
                                        </Badge>
                                    </div>
                                </div>
                                <Card.Body className="px-0 pt-3">
                                    <Card.Title className="text-uppercase fw-bold fs-6 mb-1">{product.name}</Card.Title>
                                    <div className="d-flex align-items-center gap-2 mb-2">
                                        <span className="text-success fw-bold">{product.price.toFixed(2)} EUR</span>
                                        {product.originalPrice && (
                                            <span className="text-muted text-decoration-line-through small">{product.originalPrice.toFixed(2)} EUR</span>
                                        )}
                                    </div>
                                    <div className="d-flex gap-2">
                                        {product.colors && product.colors.map((color, idx) => (
                                            <div
                                                key={idx}
                                                className="rounded-circle border border-1"
                                                style={{ width: '16px', height: '16px', backgroundColor: color, cursor: 'pointer' }}
                                            ></div>
                                        ))}
                                        <span className="small text-muted">+ more</span>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Link>
                    ))}
                </div>
            </Container>
        </section>
    );
};

export default ProductSlider;
