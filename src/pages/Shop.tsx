import { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge } from 'react-bootstrap';
import { FaStar } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import ShopFilter from '../components/ShopFilter';
import axios from 'axios';
import '../components/BestsellerSlider.css';

interface Product {
    _id: string;
    name: string;
    image: string;
    price: number;
    originalPrice?: number;
    rating: number;
    colors?: string[];
    badge?: string;
    category: string;
    isBestSeller?: boolean;
    createdAt?: string;
}

interface Category {
    _id: string;
    name: string;
}

const Shop = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);

    // Filter States
    const [selectedCategory, setSelectedCategory] = useState('');
    const [selectedPriceRange, setSelectedPriceRange] = useState('All Prices');
    const [sortOption, setSortOption] = useState('Recommended');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [productsRes, categoriesRes] = await Promise.all([
                    axios.get('http://localhost:5000/api/products'),
                    axios.get('http://localhost:5000/api/categories')
                ]);
                setProducts(productsRes.data);
                setFilteredProducts(productsRes.data);
                setCategories(categoriesRes.data);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };
        fetchData();
    }, []);

    useEffect(() => {
        let tempProducts = [...products];

        // 1. Filter by Category
        if (selectedCategory) {
            tempProducts = tempProducts.filter(p => p.category === selectedCategory);
        }

        // 2. Filter by Price Range
        if (selectedPriceRange !== 'All Prices') {
            tempProducts = tempProducts.filter(p => {
                const price = p.price;
                switch (selectedPriceRange) {
                    case 'Under 1000': return price < 1000;
                    case '1000 - 5000': return price >= 1000 && price <= 5000;
                    case '5000 - 10000': return price >= 5000 && price <= 10000;
                    case '10000 - 20000': return price >= 10000 && price <= 20000;
                    case 'Above 20000': return price > 20000;
                    default: return true;
                }
            });
        }

        // 3. Sort
        switch (sortOption) {
            case 'Price (Low to High)':
                tempProducts.sort((a, b) => a.price - b.price);
                break;
            case 'Price (High to Low)':
                tempProducts.sort((a, b) => b.price - a.price);
                break;
            case 'Latest':
                // Assuming createdAt exists, otherwise fallback to no sort or _id
                tempProducts.sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());
                break;
            case 'Recommended':
            default:
                // Default sort (e.g., by Best Seller or just original order)
                break;
        }

        setFilteredProducts(tempProducts);
    }, [products, selectedCategory, selectedPriceRange, sortOption]);

    // Helper to get full image URL
    const getImageUrl = (path: string) => {
        if (!path) return 'https://via.placeholder.com/300';
        return path.startsWith('http') ? path : `http://localhost:5000${path}`;
    };

    return (
        <div className="bg-light py-5">
            <Container>
                <div className="mb-4">
                    <h1 className="fw-bold text-uppercase">Shop</h1>
                    <p className="text-muted">Discover our premium collection.</p>
                </div>

                <Row>
                    {/* Sidebar Filter */}
                    <Col lg={3} className="mb-4 mb-lg-0">
                        <ShopFilter
                            categories={categories}
                            selectedCategory={selectedCategory}
                            onCategoryChange={setSelectedCategory}
                            selectedPriceRange={selectedPriceRange}
                            onPriceRangeChange={setSelectedPriceRange}
                            sortOption={sortOption}
                            onSortChange={setSortOption}
                        />
                    </Col>

                    {/* Product Grid */}
                    <Col lg={9}>
                        <Row className="g-4">
                            {filteredProducts.length > 0 ? (
                                filteredProducts.map((product) => (
                                    <Col key={product._id} sm={6} md={4}>
                                        <Link to={`/product/${product._id}`} className="text-decoration-none text-dark">
                                            <Card className="product-card border-0 h-100 bg-white">
                                                <div className="position-relative">
                                                    <Card.Img variant="top" src={getImageUrl(product.image)} className="product-img rounded-4" />
                                                    <div className="position-absolute top-0 start-0 p-3 d-flex flex-column gap-2">
                                                        {product.isBestSeller && (
                                                            <Badge bg="dark" className="text-uppercase px-3 py-2 rounded-pill fw-normal">Best Seller</Badge>
                                                        )}
                                                        {product.originalPrice && product.originalPrice > product.price && (
                                                            <Badge bg="success" className="text-uppercase px-3 py-2 rounded-pill fw-normal">
                                                                Save {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                                                            </Badge>
                                                        )}
                                                    </div>
                                                    <div className="position-absolute bottom-0 end-0 p-3">
                                                        <Badge bg="light" text="dark" className="d-flex align-items-center gap-1 px-2 py-1 rounded-3 shadow-sm">
                                                            <FaStar className="text-warning" /> {product.rating || 0}
                                                        </Badge>
                                                    </div>
                                                </div>
                                                <Card.Body className="px-0 pt-3">
                                                    <Card.Title className="text-uppercase fw-bold fs-6 mb-1">{product.name}</Card.Title>
                                                    <div className="d-flex align-items-center gap-2 mb-2">
                                                        <span className="text-success fw-bold">₹{product.price.toLocaleString()}</span>
                                                        {product.originalPrice && product.originalPrice > product.price && (
                                                            <span className="text-muted text-decoration-line-through small">₹{product.originalPrice.toLocaleString()}</span>
                                                        )}
                                                    </div>
                                                    {product.colors && product.colors.length > 0 && (
                                                        <div className="d-flex gap-2">
                                                            {product.colors.map((color, idx) => (
                                                                <div
                                                                    key={idx}
                                                                    className="rounded-circle border border-1"
                                                                    style={{ width: '16px', height: '16px', backgroundColor: color, cursor: 'pointer' }}
                                                                ></div>
                                                            ))}
                                                            <span className="small text-muted">+ more</span>
                                                        </div>
                                                    )}
                                                </Card.Body>
                                            </Card>
                                        </Link>
                                    </Col>
                                ))
                            ) : (
                                <Col className="text-center py-5">
                                    <h4>No products found</h4>
                                    <p className="text-muted">Try adjusting your filters.</p>
                                </Col>
                            )}
                        </Row>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default Shop;
