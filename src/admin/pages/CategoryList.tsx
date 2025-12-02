import { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Card, Button, Modal, Form, Row, Col } from 'react-bootstrap';
import { FaPlus } from 'react-icons/fa';
import DataTable, { type Column } from '../../components/common/DataTable';
import ImageUpload from '../../components/common/ImageUpload';

interface Category {
    _id: string;
    name: string;
    description: string;
    image: string;
    isActive: boolean;
}

const CategoryList = () => {
    const [categories, setCategories] = useState<Category[]>([]);
    const [showAddModal, setShowAddModal] = useState(false);

    // Form States
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [image, setImage] = useState('');
    const [linkText, setLinkText] = useState('See more');
    const [linkUrl, setLinkUrl] = useState('/shop');

    // Grid Items State (Fixed 4 items)
    const [gridItems, setGridItems] = useState([
        { label: '', image: '' },
        { label: '', image: '' },
        { label: '', image: '' },
        { label: '', image: '' }
    ]);

    const fetchCategories = async () => {
        try {
            const { data } = await axios.get('http://localhost:5000/api/categories');
            setCategories(data);
        } catch (error) {
            console.error('Error fetching categories:', error);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const handleGridItemChange = (index: number, field: 'label' | 'image', value: string) => {
        const newItems = [...gridItems];
        newItems[index] = { ...newItems[index], [field]: value };
        setGridItems(newItems);
    };

    const handleAddCategory = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');
            const config = {
                headers: {
                    Authorization: `Bearer ${userInfo.token}`,
                },
            };

            // Filter out empty grid items if needed, or send as is
            const validItems = gridItems.filter(item => item.label && item.image);

            await axios.post('http://localhost:5000/api/categories', {
                name,
                description,
                image,
                linkText,
                linkUrl,
                items: validItems
            }, config);

            setShowAddModal(false);
            // Reset Form
            setName('');
            setDescription('');
            setImage('');
            setLinkText('See more');
            setLinkUrl('/shop');
            setGridItems([
                { label: '', image: '' },
                { label: '', image: '' },
                { label: '', image: '' },
                { label: '', image: '' }
            ]);

            fetchCategories();
            alert('Category added successfully');
        } catch (error) {
            console.error('Error adding category:', error);
            alert('Error adding category');
        }
    };

    const handleDelete = async (item: Category) => {
        if (confirm(`Are you sure you want to delete ${item.name}?`)) {
            try {
                const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');
                const config = {
                    headers: {
                        Authorization: `Bearer ${userInfo.token}`,
                    },
                };
                await axios.delete(`http://localhost:5000/api/categories/${item._id}`, config);
                setCategories(categories.filter((c) => c._id !== item._id));
                alert('Category deleted successfully');
            } catch (error) {
                console.error('Error deleting category:', error);
                alert('Error deleting category');
            }
        }
    };

    const columns: Column<Category>[] = [
        {
            key: 'image',
            title: 'Image',
            render: (item) => (
                item.image ? (
                    <img
                        src={item.image.startsWith('http') ? item.image : `http://localhost:5000${item.image}`}
                        alt={item.name}
                        style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }}
                    />
                ) : (
                    <div style={{ width: '50px', height: '50px', backgroundColor: '#f0f0f0', borderRadius: '4px' }}></div>
                )
            )
        },
        { key: 'name', title: 'Name' },
        { key: 'description', title: 'Description' },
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

    return (
        <Container fluid>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="fw-bold mb-0">Categories</h2>
                <Button
                    variant="primary"
                    className="d-flex align-items-center gap-2"
                    onClick={() => setShowAddModal(true)}
                >
                    <FaPlus /> Add Category
                </Button>
            </div>

            <Card className="border-0 shadow-sm">
                <Card.Body>
                    <DataTable
                        columns={columns as any}
                        data={categories as any}
                        onDelete={handleDelete as any}
                    />
                </Card.Body>
            </Card>

            {/* Add Category Modal */}
            <Modal show={showAddModal} onHide={() => setShowAddModal(false)} size="lg">
                <Modal.Header closeButton>
                    <Modal.Title>Add New Category</Modal.Title>
                </Modal.Header>
                <Form onSubmit={handleAddCategory}>
                    <Modal.Body>
                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Category Name</Form.Label>
                                    <Form.Control
                                        type="text"
                                        placeholder="Enter category name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        required
                                    />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Description</Form.Label>
                                    <Form.Control
                                        type="text"
                                        placeholder="Enter description"
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                    />
                                </Form.Group>
                            </Col>
                        </Row>

                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Link Text</Form.Label>
                                    <Form.Control
                                        type="text"
                                        value={linkText}
                                        onChange={(e) => setLinkText(e.target.value)}
                                    />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Link URL</Form.Label>
                                    <Form.Control
                                        type="text"
                                        value={linkUrl}
                                        onChange={(e) => setLinkUrl(e.target.value)}
                                    />
                                </Form.Group>
                            </Col>
                        </Row>

                        <Form.Group className="mb-4">
                            <ImageUpload
                                label="Main Category Image (Fallback)"
                                value={image}
                                onChange={(url) => setImage(url)}
                            />
                        </Form.Group>

                        <h5 className="mb-3">Grid Items (4 Items for Widget)</h5>
                        <div className="bg-light p-3 rounded">
                            <Row>
                                {gridItems.map((item, index) => (
                                    <Col md={6} key={index} className="mb-3">
                                        <Card className="p-2">
                                            <h6 className="text-muted">Item {index + 1}</h6>
                                            <Form.Group className="mb-2">
                                                <Form.Label className="small">Label</Form.Label>
                                                <Form.Control
                                                    size="sm"
                                                    type="text"
                                                    value={item.label}
                                                    onChange={(e) => handleGridItemChange(index, 'label', e.target.value)}
                                                />
                                            </Form.Group>
                                            <Form.Group>
                                                <ImageUpload
                                                    label="Image"
                                                    value={item.image}
                                                    onChange={(url) => handleGridItemChange(index, 'image', url)}
                                                />
                                            </Form.Group>
                                        </Card>
                                    </Col>
                                ))}
                            </Row>
                        </div>

                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={() => setShowAddModal(false)}>
                            Cancel
                        </Button>
                        <Button variant="primary" type="submit">
                            Save Category
                        </Button>
                    </Modal.Footer>
                </Form>
            </Modal>
        </Container>
    );
};

export default CategoryList;
