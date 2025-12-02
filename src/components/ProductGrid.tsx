import { Card, Badge, Container, Row, Col, Button } from 'react-bootstrap';
import { FaStar } from 'react-icons/fa';
import product1 from '../assets/images/product-1.png';
import product2 from '../assets/images/product-2.png';
import product3 from '../assets/images/product-3.png';
import product4 from '../assets/images/product-4.png';
import slider1 from '../assets/images/slider-1.png';
import slider2 from '../assets/images/slider-2.png';
import slider3 from '../assets/images/slider-3.png';
import './BestsellerSlider.css'; // Reusing the same styles for consistency
import { Link } from 'react-router-dom';

const products = [
    {
        id: 1,
        name: "SIDE TABLE COSMO",
        image: product1,
        price: 221.25,
        originalPrice: 295.00,
        rating: 4.8,
        colors: ['#000000', '#ffffff', '#e5e5e5', '#d4af37'],
        badge: "New"
    },
    {
        id: 2,
        name: "SHOE RACK NEVA",
        image: product2,
        price: 221.25,
        originalPrice: 295.00,
        rating: 4.9,
        colors: ['#000000', '#ffffff', '#e5e5e5', '#add8e6'],
        badge: "Sale"
    },
    {
        id: 3,
        name: "CLOTHES RAIL RUBI",
        image: product3,
        price: 82.50,
        originalPrice: 110.00,
        rating: 4.9,
        colors: ['#000000', '#ffffff'],
        badge: ""
    },
    {
        id: 4,
        name: "LEATHER S-HOOKS",
        image: product4,
        price: 22.50,
        originalPrice: 30.00,
        rating: 4.9,
        colors: ['#000000', '#ffffff', '#e5e5e5'],
        badge: "Hot"
    },
    {
        id: 5,
        name: "PREMIUM COOKWARE SET",
        image: slider1,
        price: 450.00,
        originalPrice: 599.00,
        rating: 5.0,
        colors: ['#c0c0c0', '#000000'],
        badge: "Premium"
    },
    {
        id: 6,
        name: "INDUSTRIAL BEAM LIGHT",
        image: slider2,
        price: 125.00,
        originalPrice: 180.00,
        rating: 4.7,
        colors: ['#808080', '#000000'],
        badge: ""
    },
    {
        id: 7,
        name: "MODERN LOUNGE CHAIR",
        image: slider3,
        price: 899.00,
        originalPrice: 1200.00,
        rating: 4.9,
        colors: ['#f5f5dc', '#8b4513'],
        badge: "Luxury"
    },
    {
        id: 8,
        name: "MINIMALIST HANGER SET",
        image: product1, // Reusing image
        price: 35.00,
        originalPrice: 45.00,
        rating: 4.6,
        colors: ['#000000'],
        badge: ""
    }
];

const ProductGrid = () => {
    return (
        <section className="py-5 bg-white">
            <Container>
                <div className="text-center mb-5">
                    <h4 className="text-uppercase text-primary fw-bold letter-spacing-2">Our Products</h4>
                    <h2 className="display-5 fw-bold">Trending Now</h2>
                </div>

                <Row className="g-4">
                    {products.map((product) => (
                        <Col key={product.id} sm={6} md={4} lg={3}>
                            <Link to={`/product/${product.id}`} className="text-decoration-none text-dark">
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
                                            <span className="text-muted text-decoration-line-through small">{product.originalPrice.toFixed(2)} EUR</span>
                                        </div>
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
                                    </Card.Body>
                                </Card>
                            </Link>
                        </Col>
                    ))}
                </Row>

                <div className="text-center mt-5">
                    <Button variant="outline-dark" size="lg" className="px-5 rounded-pill">View All Products</Button>
                </div>
            </Container>
        </section>
    );
};

export default ProductGrid;
