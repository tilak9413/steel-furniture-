import { Container, Row, Col } from 'react-bootstrap';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="bg-dark text-light py-5 mt-auto">
            <Container>
                <Row>
                    <Col md={4} className="mb-4">
                        <h5 className="text-uppercase mb-4">E-Shop</h5>
                        <p>
                            Premium e-commerce experience. Quality products, fast delivery, and excellent customer service.
                        </p>
                    </Col>
                    <Col md={4} className="mb-4">
                        <h5 className="text-uppercase mb-4">Quick Links</h5>
                        <ul className="list-unstyled">
                            <li><a href="/" className="text-light text-decoration-none">Home</a></li>
                            <li><a href="/shop" className="text-light text-decoration-none">Shop</a></li>
                            <li><a href="/about" className="text-light text-decoration-none">About Us</a></li>
                            <li><a href="/contact" className="text-light text-decoration-none">Contact</a></li>
                        </ul>
                    </Col>
                    <Col md={4} className="mb-4">
                        <h5 className="text-uppercase mb-4">Follow Us</h5>
                        <div className="d-flex gap-3">
                            <a href="#" className="text-light"><FaFacebook size={24} /></a>
                            <a href="#" className="text-light"><FaTwitter size={24} /></a>
                            <a href="#" className="text-light"><FaInstagram size={24} /></a>
                            <a href="#" className="text-light"><FaLinkedin size={24} /></a>
                        </div>
                    </Col>
                </Row>
                <hr className="my-4" />
                <div className="text-center">
                    <p className="mb-0">&copy; {new Date().getFullYear()} E-Shop. All rights reserved.</p>
                </div>
            </Container>
        </footer>
    );
};

export default Footer;
