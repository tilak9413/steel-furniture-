import { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Card, Button } from 'react-bootstrap';
import { FaPlus } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import DataTable, { type Column } from '../../components/common/DataTable';

interface Service {
    id: string;
    _id: string;
    title: string;
    description: string;
    price: number;
    video: string;
    isActive: boolean;
}

const ServiceList = () => {
    const navigate = useNavigate();
    const [services, setServices] = useState<Service[]>([]);

    useEffect(() => {
        const fetchServices = async () => {
            try {
                const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');
                const config = {
                    headers: {
                        Authorization: `Bearer ${userInfo.token}`,
                    },
                };
                const { data } = await axios.get('http://localhost:5000/api/services/admin', config);
                const mappedServices = data.map((s: any) => ({
                    ...s,
                    id: s._id
                }));
                setServices(mappedServices);
            } catch (error) {
                console.error('Error fetching services:', error);
            }
        };

        fetchServices();
    }, []);

    const columns: Column<Service>[] = [
        { key: 'title', title: 'Service Title' },
        { key: 'price', title: 'Price', render: (item) => `$${item.price}` },
        {
            key: 'video',
            title: 'Video',
            render: (item) => (
                <a href={`http://localhost:5000${item.video}`} target="_blank" rel="noopener noreferrer">View Video</a>
            )
        },
        {
            key: 'isActive',
            title: 'Status',
            render: (item) => (
                <span className={`badge ${item.isActive ? 'bg-success' : 'bg-danger'}`}>
                    {item.isActive ? 'Active' : 'Inactive'}
                </span>
            )
        },
    ];

    const handleDelete = async (item: Service) => {
        if (confirm(`Are you sure you want to delete ${item.title}?`)) {
            try {
                const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');
                const config = {
                    headers: {
                        Authorization: `Bearer ${userInfo.token}`,
                    },
                };
                await axios.delete(`http://localhost:5000/api/services/${item._id}`, config);
                setServices(services.filter((s) => s._id !== item._id));
                alert('Service deleted successfully');
            } catch (error) {
                console.error('Error deleting service:', error);
                alert('Error deleting service');
            }
        }
    };

    return (
        <Container fluid>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="fw-bold mb-0">Services</h2>
                <Button
                    variant="primary"
                    className="d-flex align-items-center gap-2"
                    onClick={() => navigate('/admin/services/add')}
                >
                    <FaPlus /> Add Service
                </Button>
            </div>

            <Card className="border-0 shadow-sm">
                <Card.Body>
                    <DataTable
                        columns={columns}
                        data={services}
                        onDelete={handleDelete}
                    />
                </Card.Body>
            </Card>
        </Container>
    );
};

export default ServiceList;
