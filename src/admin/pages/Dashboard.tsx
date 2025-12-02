import { Container, Row, Col, Card } from 'react-bootstrap';
import { FaBox, FaShoppingCart, FaUsers, FaDollarSign } from 'react-icons/fa';

const Dashboard = () => {
    const stats = [
        { title: 'Total Products', value: '120', icon: <FaBox size={24} />, color: 'primary', bg: 'bg-primary' },
        { title: 'Total Orders', value: '54', icon: <FaShoppingCart size={24} />, color: 'success', bg: 'bg-success' },
        { title: 'Total Users', value: '890', icon: <FaUsers size={24} />, color: 'info', bg: 'bg-info' },
        { title: 'Total Revenue', value: '$12,450', icon: <FaDollarSign size={24} />, color: 'warning', bg: 'bg-warning' },
    ];

    return (
        <Container fluid>
            <h2 className="mb-4 fw-bold">Dashboard</h2>

            <Row className="g-4 mb-5">
                {stats.map((stat, idx) => (
                    <Col key={idx} md={6} lg={3}>
                        <Card className="border-0 shadow-sm h-100">
                            <Card.Body className="d-flex align-items-center">
                                <div className={`rounded-circle p-3 text-white me-3 ${stat.bg} bg-opacity-75`}>
                                    {stat.icon}
                                </div>
                                <div>
                                    <h6 className="text-muted mb-1">{stat.title}</h6>
                                    <h3 className="fw-bold mb-0">{stat.value}</h3>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>

            <Row>
                <Col lg={8}>
                    <Card className="border-0 shadow-sm mb-4">
                        <Card.Header className="bg-white py-3">
                            <h5 className="mb-0 fw-bold">Recent Orders</h5>
                        </Card.Header>
                        <Card.Body>
                            <p className="text-muted text-center py-5">Chart or Table placeholder</p>
                        </Card.Body>
                    </Card>
                </Col>
                <Col lg={4}>
                    <Card className="border-0 shadow-sm mb-4">
                        <Card.Header className="bg-white py-3">
                            <h5 className="mb-0 fw-bold">Top Products</h5>
                        </Card.Header>
                        <Card.Body>
                            <p className="text-muted text-center py-5">List placeholder</p>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default Dashboard;
