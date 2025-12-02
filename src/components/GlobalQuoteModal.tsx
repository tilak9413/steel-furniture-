import { useState, useEffect } from 'react';
import { Modal, Button, Form, Row, Col } from 'react-bootstrap';
import axios from 'axios';
// import logo from '../assets/images/logo.png'; // Assuming you have a logo, or use a placeholder

const GlobalQuoteModal = () => {
    const [show, setShow] = useState(false);
    const [mobile, setMobile] = useState('');
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        // Check if user has already seen/submitted the modal in this session
        const hasSeenModal = sessionStorage.getItem('hasSeenGlobalQuoteModal');

        if (!hasSeenModal) {
            const timer = setTimeout(() => {
                setShow(true);
                sessionStorage.setItem('hasSeenGlobalQuoteModal', 'true');
            }, 10000); // 10 seconds

            return () => clearTimeout(timer);
        }
    }, []);

    const handleSubmit = async () => {
        if (!mobile) return;

        const mobileRegex = /^[0-9]{10}$/;
        if (!mobileRegex.test(mobile)) {
            alert('Please enter a valid 10-digit mobile number');
            return;
        }

        try {
            await axios.post('http://localhost:5000/api/quotes', {
                mobile,
                productName: 'General Inquiry (Popup)',
            });
            setSubmitted(true);
            setTimeout(() => {
                setShow(false);
                setSubmitted(false);
                setMobile('');
            }, 3000);
        } catch (error) {
            console.error('Error submitting quote:', error);
            alert('Failed to submit. Please try again.');
        }
    };

    return (
        <Modal show={show} onHide={() => setShow(false)} size="lg" centered>
            <Modal.Header closeButton className="border-0" />
            <Modal.Body className="p-0">
                <Row className="g-0">
                    <Col md={6} className="d-none d-md-flex align-items-center justify-content-center bg-light p-4">
                        <div className="text-center">
                            {/* Use a placeholder or actual image if available */}
                            <img
                                src="https://via.placeholder.com/300x400?text=Modern+Steel+Furniture"
                                alt="Modern Steel Furniture"
                                className="img-fluid rounded shadow-sm"
                                style={{ maxHeight: '300px' }}
                            />
                            <h5 className="mt-3 fw-bold">Modern Steel Furniture</h5>
                            <p className="text-muted small">Quality furniture for your home and office.</p>
                        </div>
                    </Col>
                    <Col md={6} className="p-4 p-md-5">
                        {submitted ? (
                            <div className="text-center py-5">
                                <div className="mb-3 text-success" style={{ fontSize: '3rem' }}>✓</div>
                                <h4 className="fw-bold text-success">Thank You!</h4>
                                <p className="text-muted">We will contact you shortly on your mobile.</p>
                            </div>
                        ) : (
                            <>
                                <h4 className="fw-bold mb-3">Get Best Quote</h4>
                                <p className="text-muted mb-4">
                                    Get details from "Modern Steel Furniture" on your mobile quickly.
                                </p>
                                <Form.Group className="mb-4">
                                    <Form.Label className="fw-bold small text-uppercase text-muted">Mobile Number</Form.Label>
                                    <div className="d-flex border rounded p-1">
                                        <div className="bg-light px-3 py-2 d-flex align-items-center border-end fw-bold text-muted">
                                            +91
                                        </div>
                                        <Form.Control
                                            type="tel"
                                            placeholder="Enter your mobile number"
                                            className="border-0 shadow-none py-2"
                                            value={mobile}
                                            onChange={(e) => {
                                                const val = e.target.value;
                                                if (/^\d*$/.test(val) && val.length <= 10) {
                                                    setMobile(val);
                                                }
                                            }}
                                            maxLength={10}
                                            autoFocus
                                        />
                                    </div>
                                    <Form.Text className="text-muted small mt-2 d-block">
                                        We respect your privacy. No spam.
                                    </Form.Text>
                                </Form.Group>
                                <Button
                                    variant="primary"
                                    size="lg"
                                    className="w-100 fw-bold"
                                    style={{ backgroundColor: '#004d40', borderColor: '#004d40' }}
                                    onClick={handleSubmit}
                                >
                                    Submit Now
                                </Button>
                            </>
                        )}
                    </Col>
                </Row>
            </Modal.Body>
        </Modal>
    );
};

export default GlobalQuoteModal;
