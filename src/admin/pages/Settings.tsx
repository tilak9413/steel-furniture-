import { useState, useEffect } from 'react';
import { Container, Card, Form, Button, Row, Col, Tabs, Tab, Alert } from 'react-bootstrap';
import axios from 'axios';
import ImageUpload from '../../components/common/ImageUpload';

const Settings = () => {
    const [key, setKey] = useState('profile');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    // Profile State
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    // App Settings State
    const [siteTitle, setSiteTitle] = useState('');
    const [logo, setLogo] = useState('');
    const [adminThemeColor, setAdminThemeColor] = useState('#212529');

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');
                const config = {
                    headers: {
                        Authorization: `Bearer ${userInfo.token}`,
                    },
                };

                // Fetch Profile
                const { data: user } = await axios.get('http://localhost:5000/api/users/profile', config);
                setName(user.name);
                setEmail(user.email);

                // Fetch App Settings
                const { data: settings } = await axios.get('http://localhost:5000/api/settings');
                setSiteTitle(settings.siteTitle);
                setLogo(settings.logo);
                setAdminThemeColor(settings.adminThemeColor);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };

        fetchSettings();
    }, []);

    const handleProfileUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        try {
            const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');
            const config = {
                headers: {
                    Authorization: `Bearer ${userInfo.token}`,
                },
            };

            const { data } = await axios.put('http://localhost:5000/api/users/profile', {
                name,
                email,
                password,
            }, config);

            localStorage.setItem('userInfo', JSON.stringify(data));
            setMessage('Profile updated successfully');
            setError('');
            setPassword('');
            setConfirmPassword('');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Error updating profile');
        }
    };

    const handleSettingsUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');
            const config = {
                headers: {
                    Authorization: `Bearer ${userInfo.token}`,
                },
            };

            await axios.put('http://localhost:5000/api/settings', {
                siteTitle,
                logo,
                adminThemeColor,
            }, config);

            setMessage('Settings updated successfully. Refresh to see changes.');
            setError('');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Error updating settings');
        }
    };

    return (
        <Container fluid>
            <h2 className="fw-bold mb-4">Settings</h2>
            {message && <Alert variant="success">{message}</Alert>}
            {error && <Alert variant="danger">{error}</Alert>}

            <Card className="border-0 shadow-sm">
                <Card.Body>
                    <Tabs
                        id="settings-tabs"
                        activeKey={key}
                        onSelect={(k) => setKey(k || 'profile')}
                        className="mb-4"
                    >
                        <Tab eventKey="profile" title="Profile">
                            <Form onSubmit={handleProfileUpdate}>
                                <Row>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Name</Form.Label>
                                            <Form.Control
                                                type="text"
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                            />
                                        </Form.Group>
                                    </Col>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Username/Email</Form.Label>
                                            <Form.Control
                                                type="text"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                            />
                                        </Form.Group>
                                    </Col>
                                </Row>
                                <Row>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>New Password</Form.Label>
                                            <Form.Control
                                                type="password"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                            />
                                        </Form.Group>
                                    </Col>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Confirm Password</Form.Label>
                                            <Form.Control
                                                type="password"
                                                value={confirmPassword}
                                                onChange={(e) => setConfirmPassword(e.target.value)}
                                            />
                                        </Form.Group>
                                    </Col>
                                </Row>
                                <Button variant="primary" type="submit">
                                    Update Profile
                                </Button>
                            </Form>
                        </Tab>
                        <Tab eventKey="app" title="App Settings">
                            <Form onSubmit={handleSettingsUpdate}>
                                <Row>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Site Title</Form.Label>
                                            <Form.Control
                                                type="text"
                                                value={siteTitle}
                                                onChange={(e) => setSiteTitle(e.target.value)}
                                            />
                                        </Form.Group>
                                    </Col>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Admin Theme Color</Form.Label>
                                            <Form.Control
                                                type="color"
                                                value={adminThemeColor}
                                                onChange={(e) => setAdminThemeColor(e.target.value)}
                                                title="Choose your color"
                                                className="form-control-color w-100"
                                            />
                                        </Form.Group>
                                    </Col>
                                </Row>
                                <Form.Group className="mb-3">
                                    <ImageUpload
                                        label="Admin Logo"
                                        value={logo}
                                        onChange={(url) => setLogo(url)}
                                    />
                                </Form.Group>
                                <Button variant="primary" type="submit">
                                    Save Settings
                                </Button>
                            </Form>
                        </Tab>
                    </Tabs>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default Settings;
