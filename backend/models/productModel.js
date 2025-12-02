const mongoose = require('mongoose');

const reviewSchema = mongoose.Schema({
    name: { type: String, required: true },
    rating: { type: Number, required: true },
    comment: { type: String, required: true },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User',
    },
}, {
    timestamps: true,
});

const productSchema = mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: false, // Changed to false for now as we don't have auth yet
        ref: 'User',
    },
    name: { type: String, required: true },
    image: { type: String, required: true },
    brand: { type: String, required: true },
    category: { type: String, required: true },
    description: { type: String, required: true },
    rating: { type: Number, required: true, default: 0 },
    numReviews: { type: Number, required: true, default: 0 },
    price: { type: Number, required: true, default: 0 },
    originalPrice: { type: Number, required: false, default: 0 },
    stock: { type: Number, required: true, default: 0 },
    reviews: [reviewSchema],
    isFeatured: { type: Boolean, default: false },
    isBestSeller: { type: Boolean, default: false },
    isTrending: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    sku: { type: String, required: true },
    specifications: [{
        label: { type: String, required: true },
        value: { type: String, required: true }
    }],
    thumbnails: [{ type: String }],
    finishOptions: [{
        name: { type: String, required: true },
        image: { type: String, required: true }
    }],
    discount: { type: Number, default: 0 },
    deliveryCharge: { type: Number, default: 0 },
    installationCharge: { type: Number, default: 0 },
    warranty: { type: String, default: '' }
}, {
    timestamps: true,
});

module.exports = mongoose.model('Product', productSchema);
