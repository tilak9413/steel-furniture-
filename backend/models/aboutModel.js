const mongoose = require('mongoose');

const aboutSchema = mongoose.Schema({
    hero: {
        title: { type: String, default: 'About Still Furniture' },
        description: { type: String, default: 'Crafting comfort and style for your home since 2013.' },
        backgroundImage: { type: String, default: '' }
    },
    story: {
        title: { type: String, default: 'Our Story' },
        content: { type: String, default: 'Still Furniture began with a simple idea...' },
        image: { type: String, default: '' }
    },
    stats: [{
        number: { type: String },
        label: { type: String }
    }],
    features: [{
        title: { type: String },
        description: { type: String }
    }],
    team: [{
        name: { type: String },
        role: { type: String },
        bio: { type: String },
        image: { type: String }
    }],
    companyInfo: {
        title: { type: String, default: 'Welcome to Modern Steel Furniture' },
        description: { type: String, default: 'We "Modern Steel Furniture" Manufacturer, Wholesaler and Supplier of an extensive array of Display Rack, Storage Rack, Door Rack And MS Storage Rack, etc.' },
        details: [{
            label: { type: String },
            value: { type: String },
            icon: { type: String } // Store icon name e.g., 'FaHandshake'
        }],
        trustsealVerified: { type: Boolean, default: true }
    }
}, {
    timestamps: true,
});

module.exports = mongoose.model('About', aboutSchema);
