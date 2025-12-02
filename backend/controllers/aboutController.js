const asyncHandler = require('express-async-handler');
const About = require('../models/aboutModel');

// @desc    Get about page data
// @route   GET /api/about
// @access  Public
const getAbout = asyncHandler(async (req, res) => {
    const about = await About.findOne();
    if (about) {
        res.json(about);
    } else {
        // Return default structure if not found (or create one)
        const defaultAbout = await About.create({});
        res.json(defaultAbout);
    }
});

// @desc    Update about page data
// @route   PUT /api/about
// @access  Private/Admin
const updateAbout = asyncHandler(async (req, res) => {
    const { hero, story, stats, features, team, companyInfo } = req.body;

    let about = await About.findOne();

    if (about) {
        about.hero = hero || about.hero;
        about.story = story || about.story;
        about.stats = stats || about.stats;
        about.features = features || about.features;
        about.team = team || about.team;
        about.companyInfo = companyInfo || about.companyInfo;

        const updatedAbout = await about.save();
        res.json(updatedAbout);
    } else {
        const newAbout = await About.create({
            hero,
            story,
            stats,
            features,
            team,
            companyInfo
        });
        res.status(201).json(newAbout);
    }
});

module.exports = {
    getAbout,
    updateAbout,
};
