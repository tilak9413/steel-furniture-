import { useState, useEffect } from 'react';
import { Container, Row, Col, Form, Button, Card, ListGroup, Image } from 'react-bootstrap';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Checkout = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { product, quantity } = location.state || {};

    const [shippingAddress, setShippingAddress] = useState({
        fullName: '',
        address: '',
        city: '',
        postalCode: '',
        country: 'India',
        mobile: '',
        email: '',
    });

    const [paymentMethod, setPaymentMethod] = useState('COD');

    useEffect(() => {
        if (!product) {
            navigate('/');
        }
    }, [product, navigate]);

    const calculateTotal = () => {
        if (!product) return 0;
        return product.price * quantity;
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setShippingAddress({ ...shippingAddress, [name]: value });
    };

    const placeOrder = async (e: React.FormEvent) => {
        e.preventDefault();

        const orderData = {
            orderItems: [
                {
                    name: product.name,
                    qty: quantity,
                    image: product.image,
                    price: product.price,
                    product: product._id,
                },
            ],
            shippingAddress,
            paymentMethod,
            itemsPrice: product.price * quantity,
            taxPrice: 0, // Add logic if needed
            shippingPrice: 0, // Add logic if needed
            totalPrice: calculateTotal(),
        };

        try {
            const { data } = await axios.post('http://localhost:5000/api/orders', orderData);
            alert('Order Placed Successfully!');
            navigate('/'); // Redirect to success page or home
        } catch (error) {
            console.error('Error placing order:', error);
            alert('Error placing order. Please try again.');
        }
    };

    if (!product) return null;

    return (
        <Container className="py-5">
            <h2 className="mb-4 fw-bold">Checkout</h2>
            <Row>
                <Col md={8}>
                    <Card className="mb-4 border-0 shadow-sm">
                        <Card.Body>
                            <h4 className="mb-3">Shipping Details</h4>
                            <Form onSubmit={placeOrder}>
                                <Row>
                                    <Col md={6} className="mb-3">
                                        <Form.Label>Full Name</Form.Label>
                                        <Form.Control
                                            type="text"
                                            name="fullName"
                                            required
                                            value={shippingAddress.fullName}
                                            onChange={handleInputChange}
                                        />
                                    </Col>
                                    <Col md={6} className="mb-3">
                                        <Form.Label>Mobile Number</Form.Label>
                                        <Form.Control
                                            type="text"
                                            name="mobile"
                                            required
                                            value={shippingAddress.mobile}
                                            onChange={handleInputChange}
                                        />
                                    </Col>
                                </Row>
                                <Row>
                                    <Col md={6} className="mb-3">
                                        <Form.Label>Email</Form.Label>
                                        <Form.Control
                                            type="email"
                                            name="email"
                                            required
                                            value={shippingAddress.email}
                                            onChange={handleInputChange}
                                        />
                                    </Col>
                                    <Col md={6} className="mb-3">
                                        <Form.Label>City</Form.Label>
                                        <Form.Control
                                            type="text"
                                            name="city"
                                            required
                                            value={shippingAddress.city}
                                            onChange={handleInputChange}
                                        />
                                    </Col>
                                </Row>
                                <Row>
                                    <Col md={6} className="mb-3">
                                        <Form.Label>Postal Code</Form.Label>
                                        <Form.Control
                                            type="text"
                                            name="postalCode"
                                            required
                                            value={shippingAddress.postalCode}
                                            onChange={handleInputChange}
                                        />
                                    </Col>
                                    <Col md={6} className="mb-3">
                                        <Form.Label>Country</Form.Label>
                                        <Form.Control
                                            type="text"
                                            name="country"
                                            required
                                            value={shippingAddress.country}
                                            onChange={handleInputChange}
                                        />
                                    </Col>
                                </Row>
                                <div className="mb-3">
                                    <Form.Label>Address</Form.Label>
                                    <Form.Control
                                        as="textarea"
                                        rows={3}
                                        name="address"
                                        required
                                        value={shippingAddress.address}
                                        onChange={handleInputChange}
                                    />
                                </div>

                                <h4 className="mb-3 mt-4">Payment Method</h4>
                                <Form.Check
                                    type="radio"
                                    label="Cash on Delivery (COD)"
                                    name="paymentMethod"
                                    id="cod"
                                    checked={paymentMethod === 'COD'}
                                    onChange={() => setPaymentMethod('COD')}
                                    className="mb-2"
                                />
                                <Form.Check
                                    type="radio"
                                    label="Online Payment (Coming Soon)"
                                    name="paymentMethod"
                                    id="online"
                                    disabled
                                />

                                <Button variant="primary" type="submit" size="lg" className="mt-4 w-100">
                                    Place Order
                                </Button>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4}>
                    <Card className="border-0 shadow-sm">
                        <Card.Body>
                            <h4 className="mb-3">Order Summary</h4>
                            <ListGroup variant="flush">
                                <ListGroup.Item className="d-flex justify-content-between align-items-center border-0 px-0">
                                    <div className="d-flex align-items-center gap-2">
                                        <Image src={`http://localhost:5000${product.image}`} rounded style={{ width: '50px', height: '50px', objectFit: 'cover' }} />
                                        <div>
                                            <h6 className="my-0">{product.name}</h6>
                                            <small className="text-muted">Qty: {quantity}</small>
                                        </div>
                                    </div>
                                    <span className="text-muted">₹{product.price * quantity}</span>
                                </ListGroup.Item>
                                <ListGroup.Item className="d-flex justify-content-between align-items-center border-0 px-0 mb-3">
                                    <div>
                                        <strong>Total Amount</strong>
                                    </div>
                                    <span><strong>₹{calculateTotal()}</strong></span>
                                </ListGroup.Item>
                            </ListGroup>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default Checkout;
