import { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Card, Button, Modal, Form, Row, Col, Badge } from 'react-bootstrap';
import { FaPlus, FaStar } from 'react-icons/fa';
import DataTable, { type Column } from '../../components/common/DataTable';
import ImageUpload from '../../components/common/ImageUpload';
import { useNavigate } from 'react-router-dom';

interface Product {
    _id: string;
    name: string;
    category: string;
    price: number;
    stock: number;
    image: string;
    isBestSeller: boolean;
    isActive: boolean;
    brand: string;
    description: string;
    sku: string;
}

const BestSellerList = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<{ _id: string, name: string }[]>([]);
    const [showAddModal, setShowAddModal] = useState(false);
    const navigate = useNavigate();

    // Form States
    const [name, setName] = useState('');
    const [category, setCategory] = useState('');
    const [price, setPrice] = useState('');
    const [stock, setStock] = useState('');
    const [image, setImage] = useState('');
    const [brand, setBrand] = useState('');
    const [description, setDescription] = useState('');

    const fetchProducts = async () => {
        try {
            const { data } = await axios.get('http://localhost:5000/api/products');
            // Filter only Best Seller products for this view
            const bestSellers = data.filter((p: Product) => p.isBestSeller);
            setProducts(bestSellers);
        } catch (error) {
            console.error('Error fetching products:', error);
        }
    };

    const fetchCategories = async () => {
        try {
            const { data } = await axios.get('http://localhost:5000/api/categories');
            setCategories(data);
        } catch (error) {
            console.error('Error fetching categories:', error);
        }
    };

    useEffect(() => {
        fetchProducts();
        fetchCategories();
    }, []);

    const handleAddProduct = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');
            const config = {
                headers: {
                    Authorization: `Bearer ${userInfo.token}`,
                },
            };

            // Auto-generate SKU
            const generatedSku = `SKU-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

            await axios.post('http://localhost:5000/api/products', {
                name,
                category,
                price: Number(price),
                stock: Number(stock),
                image,
                brand,
                description,
                sku: generatedSku,
                isBestSeller: true, // Automatically set as Best Seller
                isActive: true
            }, config);

            setShowAddModal(false);
            // Reset Form
            setName('');
            setCategory('');
            setPrice('');
            setStock('');
            setImage('');
            setBrand('');
            setDescription('');

            fetchProducts();
            alert('Best Seller Product added successfully');
        } catch (error) {
            console.error('Error adding product:', error);
            alert('Error adding product');
        }
    };

    const handleDelete = async (item: Product) => {
        if (confirm(`Are you sure you want to delete ${item.name}?`)) {
            try {
                const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');
                const config = {
                    headers: {
                        Authorization: `Bearer ${userInfo.token}`,
                    },
                };
                await axios.delete(`http://localhost:5000/api/products/${item._id}`, config);
                setProducts(products.filter((p) => p._id !== item._id));
                alert('Product deleted successfully');
            } catch (error) {
                console.error('Error deleting product:', error);
                alert('Error deleting product');
            }
        }
    };

    const handleRowDoubleClick = (item: Product) => {
        navigate(`/admin/products/edit/${item._id}`);
    };

    const columns: Column<Product>[] = [
        {
            key: 'image',
            title: 'Image',
            render: (item) => (
                <img
                    src={item.image.startsWith('http') ? item.image : `http://localhost:5000${item.image}`}
                    alt={item.name}
                    style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }}
                />
            )
        },
        { key: 'name', title: 'Name' },
        { key: 'category', title: 'Category' },
        {
            key: 'price',
            title: 'Price',
            render: (item) => `₹${item.price}`
        },
        { key: 'stock', title: 'Stock' },
        {
            key: 'isBestSeller',
            title: 'Tag',
            render: () => <Badge bg="warning" text="dark"><FaStar /> Best Seller</Badge>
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

    return (
        <Container fluid>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="fw-bold mb-0">Best Seller Products</h2>
                <Button
                    variant="primary"
                    className="d-flex align-items-center gap-2"
                    onClick={() => setShowAddModal(true)}
                >
                    <FaPlus /> Add Best Seller
                </Button>
            </div>

            <Card className="border-0 shadow-sm">
                <Card.Body>
                    <DataTable
                        columns={columns as any}
                        data={products as any}
                        onDelete={handleDelete as any}
                        onRowClick={handleRowDoubleClick as any}
                    />
                    <small className="text-muted mt-2 d-block">* Double click a row to edit details</small>
                </Card.Body>
            </Card>

            {/* Add Product Modal */}
            <Modal show={showAddModal} onHide={() => setShowAddModal(false)} size="lg">
                <Modal.Header closeButton>
                    <Modal.Title>Add Best Seller Product</Modal.Title>
                </Modal.Header>
                <Form onSubmit={handleAddProduct}>
                    <Modal.Body>
                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Product Name</Form.Label>
                                    <Form.Control
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        required
                                    />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Category</Form.Label>
                                    <Form.Select
                                        value={category}
                                        onChange={(e) => setCategory(e.target.value)}
                                        required
                                    >
                                        <option value="">Select Category</option>
                                        {categories.map((cat) => (
                                            <option key={cat._id} value={cat.name}>
                                                {cat.name}
                                            </option>
                                        ))}
                                    </Form.Select>
                                </Form.Group>
                            </Col>
                        </Row>

                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Price</Form.Label>
                                    <Form.Control
                                        type="number"
                                        value={price}
                                        onChange={(e) => setPrice(e.target.value)}
                                        required
                                    />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Stock</Form.Label>
                                    <Form.Control
                                        type="number"
                                        value={stock}
                                        onChange={(e) => setStock(e.target.value)}
                                        required
                                    />
                                </Form.Group>
                            </Col>
                        </Row>

                        <Form.Group className="mb-3">
                            <Form.Label>Brand</Form.Label>
                            <Form.Control
                                type="text"
                                value={brand}
                                onChange={(e) => setBrand(e.target.value)}
                                required
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Description</Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={3}
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                required
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <ImageUpload
                                label="Product Image"
                                value={image}
                                onChange={(url) => setImage(url)}
                            />
                        </Form.Group>

                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={() => setShowAddModal(false)}>
                            Cancel
                        </Button>
                        <Button variant="primary" type="submit">
                            Save Product
                        </Button>
                    </Modal.Footer>
                </Form>
            </Modal>
        </Container>
    );
};

export default BestSellerList;
