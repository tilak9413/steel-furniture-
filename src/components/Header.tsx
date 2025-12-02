import { Container, Navbar, Nav } from 'react-bootstrap';
import { FaMapMarkerAlt, FaCheckCircle, FaPhoneAlt, FaEnvelope, FaBars, FaSearch, FaCaretDown } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
    return (
        <header>
            {/* Top Header */}
            <div className="top-header py-3">
                <Container fluid className="px-lg-5">
                    <div className="d-flex flex-column flex-lg-row justify-content-between align-items-center gap-3">
                        {/* Left Side */}
                        <div className="d-flex flex-column align-items-start">
                            <h1 className="company-name">Modern Steel Furniture</h1>
                            <div className="d-flex flex-wrap gap-3 mt-1">
                                <div className="header-info-item">
                                    <FaMapMarkerAlt className="text-success" />
                                    <span>Indore, Madhya Pradesh</span>
                                </div>
                                <div className="header-info-item">
                                    <FaCheckCircle className="text-success" />
                                    <span className="fw-bold">GST No.-23AKNPL5881D1Z1</span>
                                </div>
                            </div>
                        </div>

                        {/* Right Side */}
                        <div className="d-flex flex-wrap align-items-center gap-3">
                            {/* Trust Seal Placeholder */}
                            <div className="d-flex flex-column align-items-center">
                                <div className="bg-warning rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                                    <span className="fw-bold small text-dark">TRUST</span>
                                </div>
                                <span className="text-muted" style={{ fontSize: '10px' }}>SEAL</span>
                            </div>

                            <div className="call-box">
                                <FaPhoneAlt className="text-success" size={20} />
                                <div className="d-flex flex-column">
                                    <span className="fw-bold text-dark">Call 08046065018</span>
                                    <span className="text-muted" style={{ fontSize: '11px' }}>79% Response rate</span>
                                </div>
                            </div>

                            <Link to="/contact" className="send-email-btn">
                                <FaEnvelope />
                                Send Email
                            </Link>
                        </div>
                    </div>
                </Container>
            </div>

            {/* Navigation Bar */}
            <Navbar className="custom-navbar" expand="lg">
                <Container fluid className="px-lg-5">
                    <Navbar.Toggle aria-controls="basic-navbar-nav" className="bg-white" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="me-auto">
                            <Nav.Link as={Link as any} to="/shop" className="nav-link-white">
                                <FaBars /> Business Segments
                            </Nav.Link>
                            <Nav.Link as={Link as any} to="/services" className="nav-link-white">
                                Services
                            </Nav.Link>
                            <Nav.Link as={Link as any} to="/about" className="nav-link-white">
                                About Us <FaCaretDown size={12} />
                            </Nav.Link>
                            <Nav.Link as={Link as any} to="/contact" className="nav-link-white">
                                Contact Us
                            </Nav.Link>
                        </Nav>

                        <div className="py-2 py-lg-0">
                            <div className="search-container">
                                <input type="text" className="search-input" placeholder="Search Products/Services" />
                                <button className="search-btn">
                                    <FaSearch /> Search
                                </button>
                            </div>
                        </div>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </header>
    );
};

export default Header;
