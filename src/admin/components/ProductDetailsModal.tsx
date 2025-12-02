import React, { useEffect, useState } from 'react';
import { Modal, Row, Col, Badge, Spinner, Button } from 'react-bootstrap';
import axios from 'axios';
import { FaTimes } from 'react-icons/fa';

interface ProductDetailsModalProps {
    show: boolean;
    onHide: () => void;
    productId: string | null;
}

const ProductDetailsModal: React.FC<ProductDetailsModalProps> = ({ show, onHide, productId }) => {
    const [product, setProduct] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchProduct = async () => {
            if (productId && show) {
                setLoading(true);
                try {
                    const { data } = await axios.get(`http://localhost:5000/api/products/${productId}`);
                    setProduct(data);
                } catch (error) {
                    console.error('Error fetching product details:', error);
                } finally {
                    setLoading(false);
                }
            }
        };

        fetchProduct();
    }, [productId, show]);

    if (!show) return null;

    return (
        <Modal show={show} onHide={onHide} size="xl" centered contentClassName="border-0 shadow-lg rounded-4 overflow-hidden">
            <Modal.Header className="border-0 bg-light py-3 px-4 d-flex align-items-center justify-content-between">
                <h5 className="mb-0 fw-bold text-dark">Product Details</h5>
                <Button variant="link" className="text-secondary p-0" onClick={onHide}>
                    <FaTimes size={20} />
                </Button>
            </Modal.Header>
            <Modal.Body className="p-0">
                {loading ? (
                    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '400px' }}>
                        <Spinner animation="border" variant="primary" />
                    </div>
                ) : product ? (
                    <Row className="g-0">
                        {/* Left Side: Images */}
                        <Col lg={5} className="bg-light d-flex flex-column justify-content-center align-items-center p-4 border-end">
                            <div className="w-100 mb-3 rounded-3 overflow-hidden shadow-sm bg-white" style={{ height: '350px' }}>
                                <img
                                    src={product.image.startsWith('http') ? product.image : `http://localhost:5000${product.image}`}
                                    alt={product.name}
                                    className="w-100 h-100 object-fit-contain"
                                />
                            </div>
                            {product.thumbnails && product.thumbnails.length > 0 && (
                                <div className="d-flex gap-2 overflow-auto w-100 px-1 pb-2" style={{ scrollbarWidth: 'thin' }}>
                                    {product.thumbnails.map((thumb: string, idx: number) => (
                                        <div key={idx} className="flex-shrink-0 rounded-2 overflow-hidden border" style={{ width: '70px', height: '70px' }}>
                                            <img
                                                src={thumb.startsWith('http') ? thumb : `http://localhost:5000${thumb}`}
                                                alt={`Thumbnail ${idx}`}
                                                className="w-100 h-100 object-fit-cover"
                                            />
                                        </div>
                                    ))}
                                </div>
                            )}
                        </Col>

                        {/* Right Side: Details */}
                        <Col lg={7} className="p-4 p-lg-5" style={{ maxHeight: '80vh', overflowY: 'auto' }}>
                            <div className="d-flex justify-content-between align-items-start mb-3">
                                <div>
                                    <Badge bg="secondary" className="mb-2 text-uppercase tracking-wider" style={{ fontSize: '0.7rem' }}>
                                        {product.category}
                                    </Badge>
                                    <h2 className="fw-bold text-dark mb-1">{product.name}</h2>
                                    <p className="text-muted mb-0 small">SKU: {product.sku}</p>
                                </div>
                                <Badge bg={product.isActive ? 'success' : 'danger'} pill className="px-3 py-2">
                                    {product.isActive ? 'Active' : 'Inactive'}
                                </Badge>
                            </div>

                            <div className="mb-4">
                                <h3 className="fw-bold text-primary mb-0">
                                    ${product.price}
                                    {product.originalPrice > product.price && (
                                        <span className="text-muted text-decoration-line-through ms-2 fs-6 fw-normal">
                                            ${product.originalPrice}
                                        </span>
                                    )}
                                </h3>
                                <div className="text-muted small mt-1">Stock: {product.stock} units available</div>
                            </div>

                            <div className="mb-4">
                                <h6 className="fw-bold text-uppercase text-secondary small mb-2">Description</h6>
                                <div className="text-secondary" dangerouslySetInnerHTML={{ __html: product.description }} />
                            </div>

                            {product.specifications && product.specifications.length > 0 && (
                                <div className="mb-4">
                                    <h6 className="fw-bold text-uppercase text-secondary small mb-3">Specifications</h6>
                                    <div className="bg-light rounded-3 p-3">
                                        <Row className="g-2">
                                            <Col xs={6} className="text-muted fw-medium">Brand</Col>
                                            <Col xs={6} className="text-dark">{product.brand}</Col>
                                            {product.specifications.map((spec: any, idx: number) => (
                                                <React.Fragment key={idx}>
                                                    <Col xs={6} className="text-muted fw-medium border-top pt-2 mt-2">{spec.label}</Col>
                                                    <Col xs={6} className="text-dark border-top pt-2 mt-2">{spec.value}</Col>
                                                </React.Fragment>
                                            ))}
                                        </Row>
                                    </div>
                                </div>
                            )}

                            {product.finishOptions && product.finishOptions.length > 0 && (
                                <div>
                                    <h6 className="fw-bold text-uppercase text-secondary small mb-3">Finish Options</h6>
                                    <div className="d-flex flex-wrap gap-3">
                                        {product.finishOptions.map((option: any, idx: number) => (
                                            <div key={idx} className="text-center">
                                                <div className="rounded-circle overflow-hidden border border-2 mb-2 mx-auto" style={{ width: '50px', height: '50px' }}>
                                                    <img
                                                        src={option.image.startsWith('http') ? option.image : `http://localhost:5000${option.image}`}
                                                        alt={option.name}
                                                        className="w-100 h-100 object-fit-cover"
                                                    />
                                                </div>
                                                <span className="small text-muted d-block" style={{ maxWidth: '80px', lineHeight: '1.2' }}>{option.name}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </Col>
                    </Row>
                ) : (
                    <div className="text-center py-5 text-muted">Product not found</div>
                )}
            </Modal.Body>
        </Modal>
    );
};

export default ProductDetailsModal;
