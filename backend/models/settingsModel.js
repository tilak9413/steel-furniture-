const mongoose = require('mongoose');

const settingsSchema = mongoose.Schema({
    siteTitle: {
        type: String,
        default: 'Still Furniture',
    },
    logo: {
        type: String,
        default: '',
    },
    adminThemeColor: {
        type: String,
        default: '#212529', // Default dark color
    },
}, {
    timestamps: true,
});

module.exports = mongoose.model('Settings', settingsSchema);
