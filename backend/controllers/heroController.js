const asyncHandler = require('express-async-handler');
const Hero = require('../models/heroModel');

// @desc    Get all slides
// @route   GET /api/hero
// @access  Public
const getSlides = asyncHandler(async (req, res) => {
    const slides = await Hero.find({});
    res.json(slides);
});

// @desc    Create a slide
// @route   POST /api/hero
// @access  Private/Admin
const addSlide = asyncHandler(async (req, res) => {
    const { title, description, image } = req.body;

    const slide = new Hero({
        title,
        description,
        image,
    });

    const createdSlide = await slide.save();
    res.status(201).json(createdSlide);
});

// @desc    Delete a slide
// @route   DELETE /api/hero/:id
// @access  Private/Admin
const deleteSlide = asyncHandler(async (req, res) => {
    const slide = await Hero.findById(req.params.id);

    if (slide) {
        await slide.deleteOne();
        res.json({ message: 'Slide removed' });
    } else {
        res.status(404);
        throw new Error('Slide not found');
    }
});

// @desc    Toggle slide status
// @route   PUT /api/hero/:id/status
// @access  Private/Admin
const updateSlideStatus = asyncHandler(async (req, res) => {
    const slide = await Hero.findById(req.params.id);

    if (slide) {
        slide.isActive = !slide.isActive;
        const updatedSlide = await slide.save();
        res.json(updatedSlide);
    } else {
        res.status(404);
        throw new Error('Slide not found');
    }
});

module.exports = {
    getSlides,
    addSlide,
    deleteSlide,
    updateSlideStatus,
};
