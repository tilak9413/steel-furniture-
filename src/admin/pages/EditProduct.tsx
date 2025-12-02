import { useEffect, useState } from 'react';
import { Container, Card, Button, Row, Col, Form, Spinner } from 'react-bootstrap';
import { useFormik, FormikProvider, FieldArray } from 'formik';
import * as Yup from 'yup';
import CustomInput from '../../components/common/CustomInput';
import CustomSelect from '../../components/common/CustomSelect';
import CustomCheckbox from '../../components/common/CustomCheckbox';
import TextEditor from '../../components/common/TextEditor';
import ImageUpload from '../../components/common/ImageUpload';
import { useNavigate, useParams } from 'react-router-dom';
import { FaTrash, FaPlus } from 'react-icons/fa';
import axios from 'axios';

const EditProduct = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [loading, setLoading] = useState(true);
    const [categories, setCategories] = useState<{ value: string; label: string }[]>([]);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/categories');
                const categoryOptions = data.map((cat: any) => ({
                    value: cat.name,
                    label: cat.name
                }));
                setCategories(categoryOptions);
            } catch (error) {
                console.error('Error fetching categories:', error);
            }
        };
        fetchCategories();
    }, []);

    const validationSchema = Yup.object({
        name: Yup.string().required('Product name is required'),
        category: Yup.string().required('Category is required'),
        price: Yup.number().required('Offer Rate is required').positive('Offer Rate must be positive'),
        originalPrice: Yup.number().positive('Real Rate must be positive'),
        stock: Yup.number().required('Stock is required').integer('Stock must be an integer').min(0, 'Stock cannot be negative'),
        description: Yup.string(),
        isFeatured: Yup.boolean(),
        isBestSeller: Yup.boolean(),
        isTrending: Yup.boolean(),
        isActive: Yup.boolean(),
        // Specifications
        brand: Yup.string().required('Brand is required'),
        sku: Yup.string().required('SKU is required'),
        specifications: Yup.array().of(
            Yup.object().shape({
                label: Yup.string().required('Label is required'),
                value: Yup.string().required('Value is required'),
            })
        ),
        // Media
        image: Yup.string().required('Main image is required'),
        thumbnails: Yup.array().of(Yup.string()),
        finishOptions: Yup.array().of(
            Yup.object().shape({
                name: Yup.string().required('Name is required'),
                image: Yup.string().required('Image is required'),
            })
        ),
        // Additional
        discount: Yup.number().min(0, 'Discount cannot be negative'),
        deliveryCharge: Yup.number().min(0, 'Delivery charge cannot be negative'),
        installationCharge: Yup.number().min(0, 'Installation charge cannot be negative'),
        warranty: Yup.string(),
    });

    const formik = useFormik({
        initialValues: {
            name: '',
            category: '',
            price: '',
            originalPrice: '',
            stock: '',
            description: '',
            isFeatured: false,
            isBestSeller: false,
            isTrending: false,
            isActive: true,
            brand: '',
            sku: '',
            specifications: [{ label: '', value: '' }],
            image: '',
            thumbnails: [],
            finishOptions: [{ name: '', image: '' }],
            discount: 0,
            deliveryCharge: 0,
            installationCharge: 0,
            warranty: '',
        },
        validationSchema,
        onSubmit: async (values, { setSubmitting }) => {
            try {
                const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');
                const config = {
                    headers: {
                        Authorization: `Bearer ${userInfo.token}`,
                    },
                };
                console.log('Form Data:', values);
                await axios.put(`http://localhost:5000/api/products/${id}`, values, config);
                alert('Product updated successfully!');
                navigate('/admin/products');
            } catch (error) {
                console.error('Error updating product:', error);
                alert('Error updating product');
            } finally {
                setSubmitting(false);
            }
        },
    });

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const { data } = await axios.get(`http://localhost:5000/api/products/${id}`);
                formik.setValues({
                    name: data.name || '',
                    category: data.category || '',
                    price: data.price || '',
                    originalPrice: data.originalPrice || '',
                    stock: data.stock || '',
                    description: data.description || '',
                    isFeatured: data.isFeatured || false,
                    isBestSeller: data.isBestSeller || false,
                    isTrending: data.isTrending || false,
                    isActive: data.isActive || true,
                    brand: data.brand || '',
                    sku: data.sku || '',
                    specifications: data.specifications || [{ label: '', value: '' }],
                    image: data.image || '',
                    thumbnails: data.thumbnails || [],
                    finishOptions: data.finishOptions || [{ name: '', image: '' }],
                    discount: data.discount || 0,
                    deliveryCharge: data.deliveryCharge || 0,
                    installationCharge: data.installationCharge || 0,
                    warranty: data.warranty || '',
                });
                setLoading(false);
            } catch (error) {
                console.error('Error fetching product:', error);
                alert('Error fetching product details');
                navigate('/admin/products');
            }
        };

        if (id) {
            fetchProduct();
        }
    }, [id, navigate]);

    if (loading) {
        return (
            <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
                <Spinner animation="border" variant="primary" />
            </Container>
        );
    }

    return (
        <Container fluid>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="fw-bold mb-0">Edit Product</h2>
                <Button variant="outline-secondary" onClick={() => navigate('/admin/products')}>
                    Back to List
                </Button>
            </div>

            <FormikProvider value={formik}>
                <Form onSubmit={formik.handleSubmit}>
                    <Row>
                        <Col lg={8}>
                            {/* General Info */}
                            <Card className="border-0 shadow-sm mb-4">
                                <Card.Body>
                                    <h5 className="mb-4 fw-bold">General Information</h5>
                                    <CustomInput
                                        label="Product Name"
                                        name="name"
                                        placeholder="Enter product name"
                                        value={formik.values.name}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        error={formik.touched.name && formik.errors.name ? formik.errors.name : undefined}
                                    />
                                    <TextEditor
                                        label="Description"
                                        name="description"
                                        placeholder="Enter product description..."
                                        value={formik.values.description}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        error={formik.touched.description && formik.errors.description ? formik.errors.description : undefined}
                                    />
                                </Card.Body>
                            </Card>

                            {/* Media Section */}
                            <Card className="border-0 shadow-sm mb-4">
                                <Card.Body>
                                    <h5 className="mb-4 fw-bold">Media</h5>

                                    <ImageUpload
                                        label="Main Image"
                                        value={formik.values.image}
                                        onChange={(url) => formik.setFieldValue('image', url)}
                                    />
                                    {formik.touched.image && formik.errors.image && (
                                        <div className="text-danger small mt-1">{formik.errors.image}</div>
                                    )}

                                    <Form.Label className="mt-3">Thumbnails</Form.Label>
                                    <FieldArray
                                        name="thumbnails"
                                        render={arrayHelpers => (
                                            <div>
                                                <div className="d-flex flex-wrap gap-2 mb-3">
                                                    {formik.values.thumbnails.map((thumbnail, index) => (
                                                        <div key={index} className="position-relative">
                                                            <img src={`http://localhost:5000${thumbnail}`} alt={`Thumbnail ${index}`} style={{ height: '80px', width: '80px', objectFit: 'cover' }} className="rounded border" />
                                                            <Button
                                                                variant="danger"
                                                                size="sm"
                                                                className="position-absolute top-0 end-0 p-0 d-flex align-items-center justify-content-center"
                                                                style={{ width: '20px', height: '20px', transform: 'translate(50%, -50%)', borderRadius: '50%' }}
                                                                onClick={() => arrayHelpers.remove(index)}
                                                            >
                                                                <span style={{ fontSize: '12px', lineHeight: 1 }}>&times;</span>
                                                            </Button>
                                                        </div>
                                                    ))}
                                                </div>

                                                <ImageUpload
                                                    label="Add Thumbnail"
                                                    value=""
                                                    placeholder="Upload to add thumbnail"
                                                    onChange={(url) => {
                                                        if (url) arrayHelpers.push(url);
                                                    }}
                                                />
                                            </div>
                                        )}
                                    />
                                </Card.Body>
                            </Card>

                            {/* Specifications */}
                            <Card className="border-0 shadow-sm mb-4">
                                <Card.Body>
                                    <h5 className="mb-4 fw-bold">Product Specifications</h5>
                                    <Row>
                                        <Col md={6}>
                                            <CustomInput
                                                label="Brand"
                                                name="brand"
                                                placeholder="e.g. Urbanwood"
                                                value={formik.values.brand}
                                                onChange={formik.handleChange}
                                                onBlur={formik.handleBlur}
                                                error={formik.touched.brand && formik.errors.brand ? formik.errors.brand : undefined}
                                            />
                                        </Col>
                                        <Col md={6}>
                                            <CustomInput
                                                label="SKU"
                                                name="sku"
                                                placeholder="e.g. UWBSW030HF1191"
                                                value={formik.values.sku}
                                                onChange={formik.handleChange}
                                                onBlur={formik.handleBlur}
                                                error={formik.touched.sku && formik.errors.sku ? formik.errors.sku : undefined}
                                            />
                                        </Col>
                                    </Row>

                                    <hr className="my-4" />
                                    <h6 className="fw-bold mb-3">Additional Specifications</h6>

                                    <FieldArray
                                        name="specifications"
                                        render={arrayHelpers => (
                                            <div>
                                                {formik.values.specifications.map((spec, index) => (
                                                    <Row key={index} className="mb-2 align-items-center">
                                                        <Col md={5}>
                                                            <Form.Control
                                                                placeholder="Label (e.g. Material)"
                                                                name={`specifications.${index}.label`}
                                                                value={spec.label}
                                                                onChange={formik.handleChange}
                                                                onBlur={formik.handleBlur}
                                                            />
                                                        </Col>
                                                        <Col md={5}>
                                                            <Form.Control
                                                                placeholder="Value (e.g. Wood)"
                                                                name={`specifications.${index}.value`}
                                                                value={spec.value}
                                                                onChange={formik.handleChange}
                                                                onBlur={formik.handleBlur}
                                                            />
                                                        </Col>
                                                        <Col md={2}>
                                                            <Button
                                                                variant="outline-danger"
                                                                size="sm"
                                                                onClick={() => arrayHelpers.remove(index)}
                                                                disabled={formik.values.specifications.length === 1}
                                                            >
                                                                <FaTrash />
                                                            </Button>
                                                        </Col>
                                                    </Row>
                                                ))}
                                                <Button variant="outline-primary" size="sm" className="mt-2" onClick={() => arrayHelpers.push({ label: '', value: '' })}>
                                                    <FaPlus className="me-1" /> Add Specification
                                                </Button>
                                            </div>
                                        )}
                                    />
                                </Card.Body>
                            </Card>

                            {/* Pricing & Stock */}
                            <Card className="border-0 shadow-sm mb-4">
                                <Card.Body>
                                    <h5 className="mb-4 fw-bold">Pricing & Stock</h5>
                                    <Row>
                                        <Col md={4}>
                                            <CustomInput
                                                label="Real Rate (Original Price)"
                                                name="originalPrice"
                                                type="number"
                                                placeholder="0.00"
                                                value={formik.values.originalPrice}
                                                onChange={formik.handleChange}
                                                onBlur={formik.handleBlur}
                                                error={formik.touched.originalPrice && formik.errors.originalPrice ? formik.errors.originalPrice : undefined}
                                            />
                                        </Col>
                                        <Col md={4}>
                                            <CustomInput
                                                label="Offer Rate (Sale Price)"
                                                name="price"
                                                type="number"
                                                placeholder="0.00"
                                                value={formik.values.price}
                                                onChange={formik.handleChange}
                                                onBlur={formik.handleBlur}
                                                error={formik.touched.price && formik.errors.price ? formik.errors.price : undefined}
                                            />
                                        </Col>
                                        <Col md={4}>
                                            <CustomInput
                                                label="Stock Quantity"
                                                name="stock"
                                                type="number"
                                                placeholder="0"
                                                value={formik.values.stock}
                                                onChange={formik.handleChange}
                                                onBlur={formik.handleBlur}
                                                error={formik.touched.stock && formik.errors.stock ? formik.errors.stock : undefined}
                                            />
                                        </Col>
                                    </Row>
                                </Card.Body>
                            </Card>

                            {/* Additional Charges & Warranty */}
                            <Card className="border-0 shadow-sm mb-4">
                                <Card.Body>
                                    <h5 className="mb-4 fw-bold">Additional Charges & Warranty</h5>
                                    <Row>
                                        <Col md={6}>
                                            <CustomInput
                                                label="Discount (%)"
                                                name="discount"
                                                type="number"
                                                placeholder="0"
                                                value={formik.values.discount}
                                                onChange={formik.handleChange}
                                                onBlur={formik.handleBlur}
                                                error={formik.touched.discount && formik.errors.discount ? formik.errors.discount : undefined}
                                            />
                                        </Col>
                                        <Col md={6}>
                                            <CustomInput
                                                label="Warranty"
                                                name="warranty"
                                                placeholder="e.g. 1 Year Warranty"
                                                value={formik.values.warranty}
                                                onChange={formik.handleChange}
                                                onBlur={formik.handleBlur}
                                                error={formik.touched.warranty && formik.errors.warranty ? formik.errors.warranty : undefined}
                                            />
                                        </Col>
                                    </Row>
                                    <Row className="mt-3">
                                        <Col md={6}>
                                            <CustomInput
                                                label="Delivery Charge"
                                                name="deliveryCharge"
                                                type="number"
                                                placeholder="0.00"
                                                value={formik.values.deliveryCharge}
                                                onChange={formik.handleChange}
                                                onBlur={formik.handleBlur}
                                                error={formik.touched.deliveryCharge && formik.errors.deliveryCharge ? formik.errors.deliveryCharge : undefined}
                                            />
                                        </Col>
                                        <Col md={6}>
                                            <CustomInput
                                                label="Installation Charge"
                                                name="installationCharge"
                                                type="number"
                                                placeholder="0.00"
                                                value={formik.values.installationCharge}
                                                onChange={formik.handleChange}
                                                onBlur={formik.handleBlur}
                                                error={formik.touched.installationCharge && formik.errors.installationCharge ? formik.errors.installationCharge : undefined}
                                            />
                                        </Col>
                                    </Row>
                                </Card.Body>
                            </Card>
                        </Col>

                        <Col lg={4}>
                            {/* Organization */}
                            <Card className="border-0 shadow-sm mb-4">
                                <Card.Body>
                                    <h5 className="mb-4 fw-bold">Organization</h5>
                                    <CustomSelect
                                        label="Category"
                                        name="category"
                                        options={categories}
                                        value={formik.values.category}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        error={formik.touched.category && formik.errors.category ? formik.errors.category : undefined}
                                    />

                                    <hr className="my-4" />

                                    <CustomCheckbox
                                        label="Featured Product"
                                        name="isFeatured"
                                        checked={formik.values.isFeatured}
                                        onChange={formik.handleChange}
                                    />
                                    <CustomCheckbox
                                        label="Best Seller"
                                        name="isBestSeller"
                                        checked={formik.values.isBestSeller}
                                        onChange={formik.handleChange}
                                    />
                                    <CustomCheckbox
                                        label="Trending Product"
                                        name="isTrending"
                                        checked={formik.values.isTrending}
                                        onChange={formik.handleChange}
                                    />
                                    <CustomCheckbox
                                        label="Active Status"
                                        name="isActive"
                                        checked={formik.values.isActive}
                                        onChange={formik.handleChange}
                                    />
                                </Card.Body>
                            </Card>

                            {/* Finish Options */}
                            <Card className="border-0 shadow-sm mb-4">
                                <Card.Body>
                                    <h5 className="mb-4 fw-bold">Finish Options</h5>
                                    <FieldArray
                                        name="finishOptions"
                                        render={arrayHelpers => (
                                            <div>
                                                {formik.values.finishOptions.map((option, index) => (
                                                    <div key={index} className="mb-3 p-3 bg-light rounded">
                                                        <div className="d-flex justify-content-between align-items-center mb-2">
                                                            <h6 className="mb-0">Option {index + 1}</h6>
                                                            <Button
                                                                variant="link"
                                                                className="text-danger p-0"
                                                                onClick={() => arrayHelpers.remove(index)}
                                                                disabled={formik.values.finishOptions.length === 1}
                                                            >
                                                                <FaTrash size={14} />
                                                            </Button>
                                                        </div>
                                                        <CustomInput
                                                            label="Name"
                                                            name={`finishOptions.${index}.name`}
                                                            placeholder="e.g. Teak"
                                                            value={option.name}
                                                            onChange={formik.handleChange}
                                                            onBlur={formik.handleBlur}
                                                            className="mb-2"
                                                        />

                                                        <ImageUpload
                                                            label="Image"
                                                            value={option.image}
                                                            onChange={(url) => formik.setFieldValue(`finishOptions.${index}.image`, url)}
                                                        />
                                                    </div>
                                                ))}
                                                <Button variant="outline-primary" size="sm" className="w-100" onClick={() => arrayHelpers.push({ name: '', image: '' })}>
                                                    <FaPlus className="me-1" /> Add Finish Option
                                                </Button>
                                            </div>
                                        )}
                                    />
                                </Card.Body>
                            </Card>

                            <div className="d-grid gap-2">
                                <Button variant="primary" size="lg" type="submit" disabled={formik.isSubmitting}>
                                    {formik.isSubmitting ? <Spinner animation="border" size="sm" /> : 'Update Product'}
                                </Button>
                                <Button variant="outline-secondary" size="lg" onClick={() => navigate('/admin/products')}>
                                    Cancel
                                </Button>
                            </div>
                        </Col>
                    </Row>
                </Form>
            </FormikProvider>
        </Container>
    );
};

export default EditProduct;
