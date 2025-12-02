import { useState, useEffect } from 'react';
import { Table, Button, Badge, Container, Card } from 'react-bootstrap';
import axios from 'axios';
import { FaCheck, FaTimes, FaPhone } from 'react-icons/fa';

const QuoteList = () => {
    const [quotes, setQuotes] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchQuotes = async () => {
        try {
            const token = localStorage.getItem('adminToken');
            const config = {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            };
            const { data } = await axios.get('http://localhost:5000/api/quotes', config);
            setQuotes(data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching quotes:', error);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchQuotes();
    }, []);

    const updateStatus = async (id: string, status: string) => {
        try {
            const token = localStorage.getItem('adminToken');
            const config = {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            };
            await axios.put(`http://localhost:5000/api/quotes/${id}`, { status }, config);
            fetchQuotes();
        } catch (error) {
            console.error('Error updating status:', error);
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <Container fluid className="p-4">
            <h2 className="mb-4">Quote Requests</h2>
            <Card className="shadow-sm">
                <Card.Body className="p-0">
                    <Table responsive hover className="mb-0">
                        <thead className="bg-light">
                            <tr>
                                <th>Date</th>
                                <th>Product</th>
                                <th>Mobile</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {quotes.map((quote: any) => (
                                <tr key={quote._id}>
                                    <td>{new Date(quote.createdAt).toLocaleDateString()}</td>
                                    <td>
                                        <div className="d-flex align-items-center">
                                            {quote.productImage && (
                                                <img
                                                    src={quote.productImage}
                                                    alt={quote.productName}
                                                    style={{ width: '40px', height: '40px', objectFit: 'cover', marginRight: '10px' }}
                                                    className="rounded"
                                                />
                                            )}
                                            <span>{quote.productName}</span>
                                        </div>
                                    </td>
                                    <td>
                                        <a href={`tel:${quote.mobile}`} className="text-decoration-none">
                                            <FaPhone className="me-2" />
                                            {quote.mobile}
                                        </a>
                                    </td>
                                    <td>
                                        <Badge bg={
                                            quote.status === 'Pending' ? 'warning' :
                                                quote.status === 'Contacted' ? 'info' :
                                                    quote.status === 'Converted' ? 'success' : 'danger'
                                        }>
                                            {quote.status}
                                        </Badge>
                                    </td>
                                    <td>
                                        <Button
                                            variant="outline-success"
                                            size="sm"
                                            className="me-2"
                                            onClick={() => updateStatus(quote._id, 'Contacted')}
                                            disabled={quote.status !== 'Pending'}
                                        >
                                            <FaCheck /> Mark Contacted
                                        </Button>
                                        <Button
                                            variant="outline-danger"
                                            size="sm"
                                            onClick={() => updateStatus(quote._id, 'Rejected')}
                                            disabled={quote.status === 'Rejected'}
                                        >
                                            <FaTimes /> Reject
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default QuoteList;
