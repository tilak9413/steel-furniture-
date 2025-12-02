const mongoose = require('mongoose');

const quoteSchema = mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: false
    },
    mobile: {
        type: String,
        required: true
    },
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: false
    },
    productName: {
        type: String,
        required: false
    },
    productImage: {
        type: String,
        required: false
    },
    status: {
        type: String,
        enum: ['Pending', 'Contacted', 'Converted', 'Rejected'],
        default: 'Pending'
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Quote', quoteSchema);
