import { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Card, Button, Row, Col } from 'react-bootstrap';
import { FaPlus } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import DataTable, { type Column } from '../../components/common/DataTable';
import CustomInput from '../../components/common/CustomInput';
import CustomSelect from '../../components/common/CustomSelect';
import ProductDetailsModal from '../components/ProductDetailsModal';

interface Product {
    id: string;
    name: string;
    category: string;
    price: number;
    stock: number;
    status: string;
}

const ProductList = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('');

    const [products, setProducts] = useState<Product[]>([]);


    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/products');
                // Map backend data to frontend interface if needed, or update interface
                // Assuming backend returns array of objects compatible or we map them
                const mappedProducts = data.map((p: any) => ({
                    id: p._id,
                    name: p.name,
                    category: p.category,
                    price: p.price,
                    stock: p.stock,
                    status: p.isActive ? 'Active' : 'Inactive'
                }));
                setProducts(mappedProducts);
            } catch (error) {
                console.error('Error fetching products:', error);
            }
        };

        fetchProducts();
    }, []);

    const columns: Column<Product>[] = [
        { key: 'id', title: 'ID' },
        { key: 'name', title: 'Product Name' },
        { key: 'category', title: 'Category' },
        { key: 'price', title: 'Price ($)', render: (item) => `$${item.price}` },
        { key: 'stock', title: 'Stock' },
        {
            key: 'status',
            title: 'Status',
            render: (item) => (
                <span className={`badge ${item.status === 'Active' ? 'bg-success' : 'bg-danger'}`}>
                    {item.status}
                </span>
            )
        },
    ];

    const handleEdit = (item: Product) => {
        navigate(`/admin/products/edit/${item.id}`);
    };

    const handleDelete = async (item: Product) => {
        if (confirm(`Are you sure you want to delete ${item.name}?`)) {
            try {
                await axios.delete(`http://localhost:5000/api/products/${item.id}`);
                setProducts(products.filter((p) => p.id !== item.id));
                alert('Product deleted successfully');
            } catch (error) {
                console.error('Error deleting product:', error);
                alert('Error deleting product');
            }
        }
    };

    const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
    const [showDetailsModal, setShowDetailsModal] = useState(false);

    const handleRowClick = (item: Product) => {
        setSelectedProductId(item.id);
        setShowDetailsModal(true);
    };

    return (
        <Container fluid>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="fw-bold mb-0">Products</h2>
                <Button
                    variant="primary"
                    className="d-flex align-items-center gap-2"
                    onClick={() => navigate('/admin/products/add')}
                >
                    <FaPlus /> Add Product
                </Button>
            </div>

            <Card className="border-0 shadow-sm">
                <Card.Body>
                    <Row className="mb-3 g-3">
                        <Col md={4}>
                            <CustomInput
                                placeholder="Search products..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="mb-0"
                            />
                        </Col>
                        <Col md={3}>
                            <CustomSelect
                                options={[
                                    { value: 'Living Room', label: 'Living Room' },
                                    { value: 'Bedroom', label: 'Bedroom' },
                                    { value: 'Dining', label: 'Dining' },
                                ]}
                                placeholder="Filter by Category"
                                value={categoryFilter}
                                onChange={(e) => setCategoryFilter(e.target.value)}
                                className="mb-0"
                            />
                        </Col>
                    </Row>

                    <DataTable
                        columns={columns}
                        data={products}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                        onRowClick={handleRowClick}
                    />
                </Card.Body>
            </Card>

            <ProductDetailsModal
                show={showDetailsModal}
                onHide={() => setShowDetailsModal(false)}
                productId={selectedProductId}
            />
        </Container>
    );
};

export default ProductList;
