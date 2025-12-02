const Quote = require('../models/quoteModel');
const asyncHandler = require('express-async-handler');

// @desc    Create a new quote
// @route   POST /api/quotes
// @access  Public
const createQuote = asyncHandler(async (req, res) => {
    const { mobile, productId, productName, productImage } = req.body;

    if (!mobile) {
        res.status(400);
        throw new Error('Please provide mobile number');
    }

    const quote = await Quote.create({
        mobile,
        product: productId || null,
        productName: productName || 'General Inquiry',
        productImage: productImage || null,
        user: req.user ? req.user._id : null
    });

    res.status(201).json(quote);
});

// @desc    Get all quotes
// @route   GET /api/quotes
// @access  Private/Admin
const getQuotes = asyncHandler(async (req, res) => {
    const quotes = await Quote.find({}).populate('user', 'name email').sort({ createdAt: -1 });
    res.json(quotes);
});

// @desc    Update quote status
// @route   PUT /api/quotes/:id
// @access  Private/Admin
const updateQuoteStatus = asyncHandler(async (req, res) => {
    const quote = await Quote.findById(req.params.id);

    if (quote) {
        quote.status = req.body.status || quote.status;
        const updatedQuote = await quote.save();
        res.json(updatedQuote);
    } else {
        res.status(404);
        throw new Error('Quote not found');
    }
});

module.exports = {
    createQuote,
    getQuotes,
    updateQuoteStatus
};
