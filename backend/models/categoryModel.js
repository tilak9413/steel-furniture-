const mongoose = require('mongoose');

const categorySchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
    },
    description: {
        type: String,
        required: false,
    },
    image: {
        type: String,
        required: false,
    },
    linkText: {
        type: String,
        required: false,
        default: 'See more'
    },
    linkUrl: {
        type: String,
        required: false,
        default: '/shop'
    },
    items: [{
        label: String,
        image: String
    }],
    isActive: {
        type: Boolean,
        default: true,
    }
}, {
    timestamps: true,
});

module.exports = mongoose.model('Category', categorySchema);
