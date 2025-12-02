import { useState } from 'react';
import { Container, Card, Form, Button, Alert, Spinner } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import loginBg from '../../assets/images/login-bg.png';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const submitHandler = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const { data } = await axios.post('http://localhost:5000/api/users/login', {
                email,
                password,
            });

            localStorage.setItem('userInfo', JSON.stringify(data));
            navigate('/admin');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Invalid username or password');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            style={{
                backgroundImage: `url(${loginBg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                minHeight: '100vh',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
            }}
        >
            <Container className="d-flex justify-content-center">
                <Card
                    className="shadow-lg p-4 border-0"
                    style={{
                        width: '400px',
                        borderRadius: '15px',
                        backgroundColor: 'rgba(255, 255, 255, 0.85)', // Glassmorphism effect
                        backdropFilter: 'blur(10px)',
                    }}
                >
                    <Card.Body>
                        <div className="text-center mb-4">
                            <h2 className="fw-bold text-dark">Welcome Back</h2>
                            <p className="text-muted">Sign in to your admin dashboard</p>
                        </div>

                        {error && <Alert variant="danger" className="text-center">{error}</Alert>}

                        <Form onSubmit={submitHandler}>
                            <Form.Group className="mb-3" controlId="email">
                                <Form.Label className="fw-semibold">Username</Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="Enter username"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    className="py-2"
                                    style={{ borderRadius: '8px' }}
                                />
                            </Form.Group>

                            <Form.Group className="mb-4" controlId="password">
                                <Form.Label className="fw-semibold">Password</Form.Label>
                                <Form.Control
                                    type="password"
                                    placeholder="Enter password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    className="py-2"
                                    style={{ borderRadius: '8px' }}
                                />
                            </Form.Group>

                            <div className="d-grid">
                                <Button
                                    variant="primary"
                                    type="submit"
                                    size="lg"
                                    disabled={loading}
                                    className="fw-bold py-2"
                                    style={{ borderRadius: '8px', transition: 'all 0.3s' }}
                                >
                                    {loading ? <Spinner animation="border" size="sm" /> : 'Sign In'}
                                </Button>
                            </div>
                        </Form>
                    </Card.Body>
                </Card>
            </Container>
        </div>
    );
};

export default Login;
