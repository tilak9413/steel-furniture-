const asyncHandler = require('express-async-handler');
const Product = require('../models/productModel');

// @desc    Fetch all products
// @route   GET /api/products
// @access  Public
const getProducts = asyncHandler(async (req, res) => {
    const { trending } = req.query;
    let query = {};

    if (trending === 'true') {
        query.isTrending = true;
    }

    const products = await Product.find(query);
    res.json(products);
});

// @desc    Fetch single product
// @route   GET /api/products/:id
// @access  Public
const getProductById = asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id);

    if (product) {
        res.json(product);
    } else {
        res.status(404);
        throw new Error('Product not found');
    }
});

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
const createProduct = asyncHandler(async (req, res) => {
    const {
        name, category, price, originalPrice, stock, description, image, isFeatured, isBestSeller, isTrending, isActive,
        brand, sku, specifications,
        thumbnails, finishOptions,
        discount, deliveryCharge, installationCharge, warranty
    } = req.body;

    const product = await Product.create({
        name, category, price, originalPrice, stock, description, image, isFeatured, isBestSeller, isTrending, isActive,
        brand, sku, specifications,
        thumbnails, finishOptions,
        discount, deliveryCharge, installationCharge, warranty
    });

    if (product) {
        res.status(201).json(product);
    } else {
        res.status(400);
        throw new Error('Invalid product data');
    }
});

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id);

    if (product) {
        product.name = req.body.name || product.name;
        product.category = req.body.category || product.category;
        product.price = req.body.price || product.price;
        product.originalPrice = req.body.originalPrice || product.originalPrice;
        product.stock = req.body.stock || product.stock;
        product.description = req.body.description || product.description;
        product.image = req.body.image || product.image;
        product.isFeatured = req.body.isFeatured !== undefined ? req.body.isFeatured : product.isFeatured;
        product.isBestSeller = req.body.isBestSeller !== undefined ? req.body.isBestSeller : product.isBestSeller;
        product.isTrending = req.body.isTrending !== undefined ? req.body.isTrending : product.isTrending;
        product.isActive = req.body.isActive !== undefined ? req.body.isActive : product.isActive;

        // Update new fields
        product.brand = req.body.brand || product.brand;
        product.sku = req.body.sku || product.sku;
        product.specifications = req.body.specifications || product.specifications;
        product.thumbnails = req.body.thumbnails || product.thumbnails;
        product.finishOptions = req.body.finishOptions || product.finishOptions;

        product.discount = req.body.discount !== undefined ? req.body.discount : product.discount;
        product.deliveryCharge = req.body.deliveryCharge !== undefined ? req.body.deliveryCharge : product.deliveryCharge;
        product.installationCharge = req.body.installationCharge !== undefined ? req.body.installationCharge : product.installationCharge;
        product.warranty = req.body.warranty || product.warranty;

        const updatedProduct = await product.save();
        res.json(updatedProduct);
    } else {
        res.status(404);
        throw new Error('Product not found');
    }
});

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id);

    if (product) {
        await product.deleteOne();
        res.json({ message: 'Product removed' });
    } else {
        res.status(404);
        throw new Error('Product not found');
    }
});

module.exports = {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
};
