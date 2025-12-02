import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Image, Button } from 'react-bootstrap';
import { FaAward, FaTruck, FaHeadset, FaUsers } from 'react-icons/fa';
import axios from 'axios';

const AboutUs = () => {
    const [aboutData, setAboutData] = useState<any>(null);

    useEffect(() => {
        const fetchAbout = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/about');
                setAboutData(data);
            } catch (error) {
                console.error('Error fetching about data:', error);
            }
        };
        fetchAbout();
    }, []);

    if (!aboutData) return <div>Loading...</div>;

    const { hero, story, stats, features, team } = aboutData;

    // Helper to get full image URL
    const getImageUrl = (path: string) => {
        if (!path) return '';
        return path.startsWith('http') ? path : `http://localhost:5000${path}`;
    };

    return (
        <div>
            {/* Hero Section */}
            <div className="bg-dark text-white py-5 mb-5" style={{
                backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${getImageUrl(hero.backgroundImage) || 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80'})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            }}>
                <Container className="py-5 text-center">
                    <h1 className="display-3 fw-bold mb-3">{hero.title}</h1>
                    <p className="lead mb-4 mx-auto" style={{ maxWidth: '700px' }}>
                        {hero.description}
                    </p>
                </Container>
            </div>

            <Container className="mb-5">
                {/* Our Story Section */}
                <Row className="align-items-center mb-5 g-5">
                    <Col lg={6}>
                        <Image
                            src={getImageUrl(story.image) || "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80"}
                            alt="Our Story"
                            fluid
                            rounded
                            className="shadow-lg"
                        />
                    </Col>
                    <Col lg={6}>
                        <h2 className="fw-bold mb-4">{story.title}</h2>
                        <p className="text-muted mb-4" style={{ whiteSpace: 'pre-line' }}>
                            {story.content}
                        </p>
                        <Button variant="outline-dark" size="lg">Read More</Button>
                    </Col>
                </Row>

                {/* Stats Section */}
                {stats && stats.length > 0 && (
                    <Row className="mb-5 g-4 text-center">
                        {stats.map((stat: any, index: number) => (
                            <Col key={index} md={3} sm={6}>
                                <Card className="h-100 border-0 shadow-sm py-4 hover-card">
                                    <Card.Body>
                                        <FaAward size={30} className="text-primary mb-2" />
                                        <h2 className="fw-bold display-5 my-2">{stat.number}</h2>
                                        <p className="text-muted mb-0">{stat.label}</p>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                )}

                {/* Why Choose Us */}
                {features && features.length > 0 && (
                    <div className="bg-light p-5 rounded-4 mb-5">
                        <div className="text-center mb-5">
                            <h2 className="fw-bold">Why Choose Us?</h2>
                            <p className="text-muted">We go the extra mile to ensure you love your furniture.</p>
                        </div>
                        <Row className="g-4">
                            {features.map((feature: any, index: number) => (
                                <Col key={index} md={4}>
                                    <div className="text-center p-3">
                                        <div className="bg-white p-3 rounded-circle d-inline-block shadow-sm mb-3 text-primary">
                                            <FaAward size={24} />
                                        </div>
                                        <h4 className="fw-bold mb-3">{feature.title}</h4>
                                        <p className="text-muted">{feature.description}</p>
                                    </div>
                                </Col>
                            ))}
                        </Row>
                    </div>
                )}

                {/* Team Section */}
                {team && team.length > 0 && (
                    <div className="text-center mb-5">
                        <h2 className="fw-bold mb-3">Meet Our Team</h2>
                        <p className="text-muted mb-5">The passionate people behind Still Furniture.</p>
                        <Row className="g-4">
                            {team.map((member: any, index: number) => (
                                <Col key={index} lg={3} md={6}>
                                    <Card className="h-100 border-0 shadow-sm overflow-hidden team-card">
                                        <div className="overflow-hidden">
                                            <Card.Img
                                                variant="top"
                                                src={getImageUrl(member.image) || "https://via.placeholder.com/300"}
                                                className="team-img"
                                                style={{ height: '300px', objectFit: 'cover', transition: 'transform 0.3s ease' }}
                                            />
                                        </div>
                                        <Card.Body className="text-center p-4">
                                            <h5 className="fw-bold mb-1">{member.name}</h5>
                                            <p className="text-primary small mb-3">{member.role}</p>
                                            <p className="text-muted small mb-0">{member.bio}</p>
                                        </Card.Body>
                                    </Card>
                                </Col>
                            ))}
                        </Row>
                    </div>
                )}
            </Container>

            <style>
                {`
                    .hover-card {
                        transition: transform 0.3s ease, box-shadow 0.3s ease;
                    }
                    .hover-card:hover {
                        transform: translateY(-5px);
                        box-shadow: 0 .5rem 1rem rgba(0,0,0,.15)!important;
                    }
                    .team-card:hover .team-img {
                        transform: scale(1.05);
                    }
                `}
            </style>
        </div>
    );
};

export default AboutUs;
