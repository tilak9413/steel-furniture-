import { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Card, Button, Row, Col, Modal, Form } from 'react-bootstrap';
import { FaPlus, FaTrash } from 'react-icons/fa';
import DataTable, { type Column } from '../../components/common/DataTable';
import ImageUpload from '../../components/common/ImageUpload';

interface HeroSlide {
    _id: string;
    title: string;
    description: string;
    image: string;
    isActive: boolean;
}

const HeroSliderList = () => {
    const [slides, setSlides] = useState<HeroSlide[]>([]);
    const [showAddModal, setShowAddModal] = useState(false);
    const [newSlide, setNewSlide] = useState({ title: '', description: '', image: '' });

    const fetchSlides = async () => {
        try {
            const { data } = await axios.get('http://localhost:5000/api/hero');
            setSlides(data);
        } catch (error) {
            console.error('Error fetching slides:', error);
        }
    };

    useEffect(() => {
        fetchSlides();
    }, []);

    const handleAddSlide = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');
            const config = {
                headers: {
                    Authorization: `Bearer ${userInfo.token}`,
                },
            };
            await axios.post('http://localhost:5000/api/hero', newSlide, config);
            setShowAddModal(false);
            setNewSlide({ title: '', description: '', image: '' });
            fetchSlides();
            alert('Slide added successfully');
        } catch (error) {
            console.error('Error adding slide:', error);
            alert('Error adding slide');
        }
    };

    const handleDelete = async (item: HeroSlide) => {
        if (confirm(`Are you sure you want to delete this slide?`)) {
            try {
                const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');
                const config = {
                    headers: {
                        Authorization: `Bearer ${userInfo.token}`,
                    },
                };
                await axios.delete(`http://localhost:5000/api/hero/${item._id}`, config);
                setSlides(slides.filter((s) => s._id !== item._id));
                alert('Slide deleted successfully');
            } catch (error) {
                console.error('Error deleting slide:', error);
                alert('Error deleting slide');
            }
        }
    };

    const handleToggleStatus = async (item: HeroSlide) => {
        try {
            const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');
            const config = {
                headers: {
                    Authorization: `Bearer ${userInfo.token}`,
                },
            };
            await axios.put(`http://localhost:5000/api/hero/${item._id}/status`, {}, config);
            fetchSlides();
        } catch (error) {
            console.error('Error updating status:', error);
        }
    };

    const columns: Column<HeroSlide>[] = [
        {
            key: 'image',
            title: 'Image',
            render: (item) => (
                <img src={`http://localhost:5000${item.image}`} alt={item.title} style={{ width: '100px', height: '60px', objectFit: 'cover' }} />
            )
        },
        { key: 'title', title: 'Title' },
        { key: 'description', title: 'Description' },
        {
            key: 'isActive',
            title: 'Status',
            render: (item) => (
                <Form.Check
                    type="switch"
                    checked={item.isActive}
                    onChange={() => handleToggleStatus(item)}
                />
            )
        },
    ];

    return (
        <Container fluid>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="fw-bold mb-0">Hero Slider</h2>
                <Button
                    variant="primary"
                    className="d-flex align-items-center gap-2"
                    onClick={() => setShowAddModal(true)}
                >
                    <FaPlus /> Add Slide
                </Button>
            </div>

            <Card className="border-0 shadow-sm">
                <Card.Body>
                    <DataTable
                        columns={columns as any}
                        data={slides as any}
                        onDelete={handleDelete as any}
                    />
                </Card.Body>
            </Card>

            {/* Add Slide Modal */}
            <Modal show={showAddModal} onHide={() => setShowAddModal(false)} size="lg">
                <Modal.Header closeButton>
                    <Modal.Title>Add New Slide</Modal.Title>
                </Modal.Header>
                <Form onSubmit={handleAddSlide}>
                    <Modal.Body>
                        <Form.Group className="mb-3">
                            <Form.Label>Title</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="Enter title"
                                value={newSlide.title}
                                onChange={(e) => setNewSlide({ ...newSlide, title: e.target.value })}
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Description</Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={3}
                                placeholder="Enter description"
                                value={newSlide.description}
                                onChange={(e) => setNewSlide({ ...newSlide, description: e.target.value })}
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <ImageUpload
                                label="Slide Image"
                                value={newSlide.image}
                                onChange={(url) => setNewSlide({ ...newSlide, image: url })}
                            />
                        </Form.Group>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={() => setShowAddModal(false)}>
                            Cancel
                        </Button>
                        <Button variant="primary" type="submit" disabled={!newSlide.image}>
                            Save Slide
                        </Button>
                    </Modal.Footer>
                </Form>
            </Modal>
        </Container>
    );
};

export default HeroSliderList;
