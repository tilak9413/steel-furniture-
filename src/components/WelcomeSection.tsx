import { useState, useEffect } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { FaHandshake, FaUsers, FaBuilding, FaBalanceScale, FaMoneyBillWave, FaFileInvoice, FaCheckCircle } from 'react-icons/fa';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const WelcomeSection = () => {
    const navigate = useNavigate();
    const [companyInfo, setCompanyInfo] = useState({
        title: 'Welcome to Modern Steel Furniture',
        description: 'We "Modern Steel Furniture" Manufacturer, Wholesaler and Supplier of an extensive array of Display Rack, Storage Rack, Door Rack And MS Storage Rack, etc.',
        natureOfBusiness: 'Trader - Retailer',
        employeeCount: 'Upto 10 People',
        gstRegistrationDate: '28-03-2019',
        legalStatus: 'Proprietorship',
        annualTurnover: '0 - 40 L',
        gstNo: '23AKNPL5881D1Z1',
        trustsealVerified: true
    });

    useEffect(() => {
        const fetchAbout = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/about');
                if (data.companyInfo) {
                    setCompanyInfo(data.companyInfo);
                }
            } catch (error) {
                console.error('Error fetching company info:', error);
            }
        };
        fetchAbout();
    }, []);

    const infoItems = [
        { icon: FaHandshake, label: 'Nature of Business', value: companyInfo.natureOfBusiness },
        { icon: FaUsers, label: 'Total Number of Employees', value: companyInfo.employeeCount },
        { icon: FaBuilding, label: 'GST Registration Date', value: companyInfo.gstRegistrationDate },
        { icon: FaBalanceScale, label: 'Legal Status of Firm', value: companyInfo.legalStatus },
        { icon: FaMoneyBillWave, label: 'Annual Turnover', value: companyInfo.annualTurnover },
        { icon: FaFileInvoice, label: 'GST No.', value: companyInfo.gstNo },
    ];

    return (
        <div className="py-5 bg-white">
            <Container>
                <Row className="align-items-center">
                    <Col lg={6} className="mb-4 mb-lg-0">
                        <h6 className="text-uppercase text-muted mb-2">WELCOME TO</h6>
                        <h2 className="fw-bold mb-3" style={{ color: '#2c3e50' }}>{companyInfo.title}</h2>
                        <p className="text-muted mb-4" style={{ lineHeight: '1.8' }}>
                            {companyInfo.description}
                        </p>
                        <Button variant="link" className="text-decoration-none p-0 mb-4 fw-bold text-dark">
                            Read More...
                        </Button>

                        <h6 className="text-uppercase text-muted mb-3">GET IN TOUCH WITH US FOR BEST DEALS</h6>
                        <Button
                            variant="dark"
                            className="px-4 py-2"
                            style={{ backgroundColor: '#005f5f', borderColor: '#005f5f' }}
                            onClick={() => navigate('/contact')}
                        >
                            Contact Us
                        </Button>
                    </Col>
                    <Col lg={6}>
                        <Row>
                            {infoItems.map((item, index) => (
                                <Col md={6} key={index} className="mb-4">
                                    <div className="d-flex align-items-start">
                                        <div className="me-3 text-center" style={{ width: '40px' }}>
                                            <item.icon size={28} style={{ color: '#005f5f' }} />
                                        </div>
                                        <div>
                                            <h6 className="fw-bold mb-1" style={{ fontSize: '0.9rem' }}>{item.label}</h6>
                                            <small className="text-muted">{item.value}</small>
                                        </div>
                                    </div>
                                </Col>
                            ))}
                            {companyInfo.trustsealVerified && (
                                <Col md={6} className="mb-4">
                                    <div className="d-flex align-items-center">
                                        {/* Placeholder for Trustseal logo if needed, or just text/icon */}
                                        <div className="me-3 text-center" style={{ width: '40px' }}>
                                            <FaCheckCircle size={28} className="text-warning" />
                                        </div>
                                        <div>
                                            <h6 className="fw-bold mb-0">Trustseal Verified</h6>
                                        </div>
                                    </div>
                                </Col>
                            )}
                        </Row>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default WelcomeSection;
