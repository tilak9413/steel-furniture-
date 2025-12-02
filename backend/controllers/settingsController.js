const asyncHandler = require('express-async-handler');
const Settings = require('../models/settingsModel');

// @desc    Get settings
// @route   GET /api/settings
// @access  Public
const getSettings = asyncHandler(async (req, res) => {
    const settings = await Settings.findOne();
    if (settings) {
        res.json(settings);
    } else {
        // Return default settings if none exist
        res.json({
            siteTitle: 'Still Furniture',
            logo: '',
            adminThemeColor: '#212529',
        });
    }
});

// @desc    Update settings
// @route   PUT /api/settings
// @access  Private/Admin
const updateSettings = asyncHandler(async (req, res) => {
    const { siteTitle, logo, adminThemeColor } = req.body;

    let settings = await Settings.findOne();

    if (settings) {
        settings.siteTitle = siteTitle || settings.siteTitle;
        settings.logo = logo || settings.logo;
        settings.adminThemeColor = adminThemeColor || settings.adminThemeColor;

        const updatedSettings = await settings.save();
        res.json(updatedSettings);
    } else {
        const newSettings = await Settings.create({
            siteTitle,
            logo,
            adminThemeColor,
        });
        res.status(201).json(newSettings);
    }
});

module.exports = {
    getSettings,
    updateSettings,
};
