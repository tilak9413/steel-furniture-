import { useState, useEffect } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { FaPhoneAlt } from 'react-icons/fa';
import axios from 'axios';
import './Services.css';

interface Service {
    _id: string;
    title: string;
    description: string;
    price: number;
    video: string;
}

const Services = () => {
    const [services, setServices] = useState<Service[]>([]);

    useEffect(() => {
        const fetchServices = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/services');
                setServices(data);
            } catch (error) {
                console.error('Error fetching services:', error);
            }
        };

        fetchServices();
    }, []);

    return (
        <div className="services-page">
            <Container>
                <h2 className="page-title">Our Services</h2>
                <Row>
                    {services.map((service) => (
                        <Col lg={4} md={6} key={service._id}>
                            <div className="service-card">
                                <div className="service-video-container">
                                    <video
                                        controls
                                        width="100%"
                                        height="100%"
                                        src={`http://localhost:5000${service.video}`}
                                    >
                                        Your browser does not support the video tag.
                                    </video>
                                </div>
                                <div className="service-content">
                                    <h3 className="service-title">{service.title}</h3>
                                    <p className="service-description">{service.description}</p>
                                    <div className="d-flex justify-content-between align-items-center mt-3">
                                        <h4 className="text-primary mb-0">${service.price}</h4>
                                        <Button
                                            variant="success"
                                            href="tel:08046065018"
                                            className="d-flex align-items-center gap-2"
                                        >
                                            <FaPhoneAlt /> Call Now
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </Col>
                    ))}
                </Row>
            </Container>
        </div>
    );
};

export default Services;
