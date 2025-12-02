import { useState, useEffect } from 'react';
import { Container, Card, Form, Button, Row, Col, Tabs, Tab, Alert } from 'react-bootstrap';
import axios from 'axios';
import ImageUpload from '../../components/common/ImageUpload';
import { FaTrash, FaPlus } from 'react-icons/fa';

const AboutSettings = () => {
    const [key, setKey] = useState('hero');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    // State
    const [hero, setHero] = useState({ title: '', description: '', backgroundImage: '' });
    const [story, setStory] = useState({ title: '', content: '', image: '' });
    const [stats, setStats] = useState<{ number: string; label: string }[]>([]);
    const [features, setFeatures] = useState<{ title: string; description: string }[]>([]);
    const [companyInfo, setCompanyInfo] = useState({
        title: '',
        description: '',
        details: [] as { label: string; value: string; icon: string }[],
        trustsealVerified: false
    });

    useEffect(() => {
        const fetchAbout = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/about');
                setHero(data.hero || { title: '', description: '', backgroundImage: '' });
                setStory(data.story || { title: '', content: '', image: '' });
                setStats(data.stats || []);
                setFeatures(data.features || []);
                setTeam(data.team || []);

                // Handle legacy or new structure
                let details = data.companyInfo?.details || [];
                if (details.length === 0 && data.companyInfo?.natureOfBusiness) {
                    // Migrate old data if exists and details is empty
                    details = [
                        { label: 'Nature of Business', value: data.companyInfo.natureOfBusiness, icon: 'FaHandshake' },
                        { label: 'Total Number of Employees', value: data.companyInfo.employeeCount, icon: 'FaUsers' },
                        { label: 'GST Registration Date', value: data.companyInfo.gstRegistrationDate, icon: 'FaBuilding' },
                        { label: 'Legal Status of Firm', value: data.companyInfo.legalStatus, icon: 'FaBalanceScale' },
                        { label: 'Annual Turnover', value: data.companyInfo.annualTurnover, icon: 'FaMoneyBillWave' },
                        { label: 'GST No.', value: data.companyInfo.gstNo, icon: 'FaFileInvoice' },
                    ];
                }

                setCompanyInfo({
                    title: data.companyInfo?.title || '',
                    description: data.companyInfo?.description || '',
                    details: details,
                    trustsealVerified: data.companyInfo?.trustsealVerified || false
                });
            } catch (error) {
                console.error('Error fetching about data:', error);
            }
        };
        fetchAbout();
    }, []);

    const updateDetail = (index: number, field: string, value: string) => {
        const newDetails = [...companyInfo.details];
        (newDetails[index] as any)[field] = value;
        setCompanyInfo({ ...companyInfo, details: newDetails });
    };

    const addDetail = () => {
        setCompanyInfo({
            ...companyInfo,
            details: [...companyInfo.details, { label: '', value: '', icon: 'FaHandshake' }]
        });
    };

    const removeDetail = (index: number) => {
        const newDetails = companyInfo.details.filter((_, i) => i !== index);
        setCompanyInfo({ ...companyInfo, details: newDetails });
    };

    const iconOptions = [
        { value: 'FaHandshake', label: 'Handshake (Business)' },
        { value: 'FaUsers', label: 'Users (Employees)' },
        { value: 'FaBuilding', label: 'Building (Registration)' },
        { value: 'FaBalanceScale', label: 'Scale (Legal)' },
        { value: 'FaMoneyBillWave', label: 'Money (Turnover)' },
        { value: 'FaFileInvoice', label: 'Invoice (GST)' },
        { value: 'FaCheckCircle', label: 'Check Circle' },
        { value: 'FaGlobe', label: 'Globe' },
        { value: 'FaPhone', label: 'Phone' },
        { value: 'FaEnvelope', label: 'Email' },
    ];

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');
            const config = {
                headers: {
                    Authorization: `Bearer ${userInfo.token}`,
                },
            };

            await axios.put('http://localhost:5000/api/about', {
                hero,
                story,
                stats,
                features,
                team,
                companyInfo
            }, config);

            setMessage('About page updated successfully');
            setError('');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Error updating about page');
        }
    };

    // ... (helper functions for other arrays remain same)

    return (
        <Container fluid>
            {/* ... (Header and Alerts remain same) */}
            <h2 className="fw-bold mb-4">About Page Settings</h2>
            {message && <Alert variant="success">{message}</Alert>}
            {error && <Alert variant="danger">{error}</Alert>}

            <Form onSubmit={handleSubmit}>
                <Card className="border-0 shadow-sm mb-4">
                    <Card.Body>
                        <Tabs
                            id="about-tabs"
                            activeKey={key}
                            onSelect={(k) => setKey(k || 'hero')}
                            className="mb-4"
                        >
                            {/* ... (Hero, Stats, Team tabs remain same) */}
                            <Tab eventKey="hero" title="Hero & Story">
                                {/* ... content ... */}
                                <h5 className="mb-3">Hero Section</h5>
                                <Row className="mb-4">
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Title</Form.Label>
                                            <Form.Control
                                                type="text"
                                                value={hero.title}
                                                onChange={(e) => setHero({ ...hero, title: e.target.value })}
                                            />
                                        </Form.Group>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Description</Form.Label>
                                            <Form.Control
                                                as="textarea"
                                                rows={3}
                                                value={hero.description}
                                                onChange={(e) => setHero({ ...hero, description: e.target.value })}
                                            />
                                        </Form.Group>
                                    </Col>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <ImageUpload
                                                label="Background Image"
                                                value={hero.backgroundImage}
                                                onChange={(url) => setHero({ ...hero, backgroundImage: url })}
                                            />
                                        </Form.Group>
                                    </Col>
                                </Row>

                                <hr />

                                <h5 className="mb-3">Our Story</h5>
                                <Row>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Title</Form.Label>
                                            <Form.Control
                                                type="text"
                                                value={story.title}
                                                onChange={(e) => setStory({ ...story, title: e.target.value })}
                                            />
                                        </Form.Group>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Content</Form.Label>
                                            <Form.Control
                                                as="textarea"
                                                rows={5}
                                                value={story.content}
                                                onChange={(e) => setStory({ ...story, content: e.target.value })}
                                            />
                                        </Form.Group>
                                    </Col>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <ImageUpload
                                                label="Story Image"
                                                value={story.image}
                                                onChange={(url) => setStory({ ...story, image: url })}
                                            />
                                        </Form.Group>
                                    </Col>
                                </Row>
                            </Tab>

                            <Tab eventKey="stats" title="Stats & Features">
                                {/* ... (Stats content) ... */}
                                <h5 className="mb-3">Statistics</h5>
                                {stats.map((stat, index) => (
                                    <Row key={index} className="mb-2 align-items-center">
                                        <Col md={4}>
                                            <Form.Control
                                                placeholder="Number (e.g. 10+)"
                                                value={stat.number}
                                                onChange={(e) => updateStat(index, 'number', e.target.value)}
                                            />
                                        </Col>
                                        <Col md={6}>
                                            <Form.Control
                                                placeholder="Label (e.g. Years Experience)"
                                                value={stat.label}
                                                onChange={(e) => updateStat(index, 'label', e.target.value)}
                                            />
                                        </Col>
                                        <Col md={2}>
                                            <Button variant="danger" size="sm" onClick={() => removeStat(index)}>
                                                <FaTrash />
                                            </Button>
                                        </Col>
                                    </Row>
                                ))}
                                <Button variant="outline-primary" size="sm" className="mb-4" onClick={addStat}>
                                    <FaPlus /> Add Stat
                                </Button>

                                <hr />

                                <h5 className="mb-3">Features</h5>
                                {features.map((feature, index) => (
                                    <div key={index} className="mb-3 border p-3 rounded">
                                        <div className="d-flex justify-content-end mb-2">
                                            <Button variant="danger" size="sm" onClick={() => removeFeature(index)}>
                                                <FaTrash />
                                            </Button>
                                        </div>
                                        <Form.Group className="mb-2">
                                            <Form.Control
                                                placeholder="Title"
                                                value={feature.title}
                                                onChange={(e) => updateFeature(index, 'title', e.target.value)}
                                            />
                                        </Form.Group>
                                        <Form.Group>
                                            <Form.Control
                                                as="textarea"
                                                placeholder="Description"
                                                value={feature.description}
                                                onChange={(e) => updateFeature(index, 'description', e.target.value)}
                                            />
                                        </Form.Group>
                                    </div>
                                ))}
                                <Button variant="outline-primary" size="sm" onClick={addFeature}>
                                    <FaPlus /> Add Feature
                                </Button>
                            </Tab>

                            <Tab eventKey="team" title="Team">
                                {/* ... (Team content) ... */}
                                <h5 className="mb-3">Team Members</h5>
                                {team.map((member, index) => (
                                    <div key={index} className="mb-4 border p-3 rounded bg-light">
                                        <div className="d-flex justify-content-end mb-2">
                                            <Button variant="danger" size="sm" onClick={() => removeTeam(index)}>
                                                <FaTrash />
                                            </Button>
                                        </div>
                                        <Row>
                                            <Col md={8}>
                                                <Row className="mb-2">
                                                    <Col>
                                                        <Form.Control
                                                            placeholder="Name"
                                                            value={member.name}
                                                            onChange={(e) => updateTeam(index, 'name', e.target.value)}
                                                        />
                                                    </Col>
                                                    <Col>
                                                        <Form.Control
                                                            placeholder="Role"
                                                            value={member.role}
                                                            onChange={(e) => updateTeam(index, 'role', e.target.value)}
                                                        />
                                                    </Col>
                                                </Row>
                                                <Form.Group>
                                                    <Form.Control
                                                        as="textarea"
                                                        placeholder="Bio"
                                                        value={member.bio}
                                                        onChange={(e) => updateTeam(index, 'bio', e.target.value)}
                                                    />
                                                </Form.Group>
                                            </Col>
                                            <Col md={4}>
                                                <ImageUpload
                                                    label="Photo"
                                                    value={member.image}
                                                    onChange={(url) => updateTeam(index, 'image', url)}
                                                />
                                            </Col>
                                        </Row>
                                    </div>
                                ))}
                                <Button variant="outline-primary" size="sm" onClick={addTeam}>
                                    <FaPlus /> Add Team Member
                                </Button>
                            </Tab>

                            <Tab eventKey="company" title="Company Profile">
                                <h5 className="mb-3">Welcome Section & Company Info</h5>
                                <Row className="mb-4">
                                    <Col md={12}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Title</Form.Label>
                                            <Form.Control
                                                type="text"
                                                value={companyInfo.title}
                                                onChange={(e) => setCompanyInfo({ ...companyInfo, title: e.target.value })}
                                            />
                                        </Form.Group>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Description</Form.Label>
                                            <Form.Control
                                                as="textarea"
                                                rows={3}
                                                value={companyInfo.description}
                                                onChange={(e) => setCompanyInfo({ ...companyInfo, description: e.target.value })}
                                            />
                                        </Form.Group>
                                        <Form.Group className="mb-3">
                                            <Form.Check
                                                type="checkbox"
                                                label="Trustseal Verified"
                                                checked={companyInfo.trustsealVerified}
                                                onChange={(e) => setCompanyInfo({ ...companyInfo, trustsealVerified: e.target.checked })}
                                            />
                                        </Form.Group>
                                    </Col>
                                </Row>

                                <h5 className="mb-3">Company Details (Dynamic List)</h5>
                                {companyInfo.details.map((detail, index) => (
                                    <Row key={index} className="mb-2 align-items-center">
                                        <Col md={3}>
                                            <Form.Select
                                                value={detail.icon}
                                                onChange={(e) => updateDetail(index, 'icon', e.target.value)}
                                            >
                                                {iconOptions.map(opt => (
                                                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                                                ))}
                                            </Form.Select>
                                        </Col>
                                        <Col md={4}>
                                            <Form.Control
                                                placeholder="Label (e.g. GST No.)"
                                                value={detail.label}
                                                onChange={(e) => updateDetail(index, 'label', e.target.value)}
                                            />
                                        </Col>
                                        <Col md={4}>
                                            <Form.Control
                                                placeholder="Value (e.g. 12345)"
                                                value={detail.value}
                                                onChange={(e) => updateDetail(index, 'value', e.target.value)}
                                            />
                                        </Col>
                                        <Col md={1}>
                                            <Button variant="danger" size="sm" onClick={() => removeDetail(index)}>
                                                <FaTrash />
                                            </Button>
                                        </Col>
                                    </Row>
                                ))}
                                <Button variant="outline-primary" size="sm" onClick={addDetail}>
                                    <FaPlus /> Add Detail
                                </Button>
                            </Tab>
                        </Tabs>
                    </Card.Body>
                    <Card.Footer className="bg-white border-0 text-end py-3">
                        <Button variant="primary" size="lg" type="submit">
                            Save Changes
                        </Button>
                    </Card.Footer>
                </Card>
            </Form>
        </Container>
    );
};

export default AboutSettings;
