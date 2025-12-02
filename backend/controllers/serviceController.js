const asyncHandler = require('express-async-handler');
const Service = require('../models/serviceModel');
const fs = require('fs');
const path = require('path');

// @desc    Get all services
// @route   GET /api/services
// @access  Public
const getServices = asyncHandler(async (req, res) => {
    const services = await Service.find({ isActive: true });
    res.json(services);
});

// @desc    Get all services (Admin)
// @route   GET /api/services/admin
// @access  Private/Admin
const getAdminServices = asyncHandler(async (req, res) => {
    const services = await Service.find({});
    res.json(services);
});

// @desc    Create a service
// @route   POST /api/services
// @access  Private/Admin
const createService = asyncHandler(async (req, res) => {
    const { title, description, price } = req.body;

    if (!req.file) {
        res.status(400);
        throw new Error('Please upload a video');
    }

    const rootDir = path.resolve(__dirname, '..'); // Get backend directory
    const relativePath = path.relative(rootDir, req.file.path).replace(/\\/g, '/');
    const video = `/backend/${relativePath}`;

    const service = await Service.create({
        title,
        description,
        price,
        video
    });

    res.status(201).json(service);
});

// @desc    Delete a service
// @route   DELETE /api/services/:id
// @access  Private/Admin
const deleteService = asyncHandler(async (req, res) => {
    const service = await Service.findById(req.params.id);

    if (service) {
        // Delete video file
        if (service.video) {
            const videoPath = path.join(__dirname, '..', '..', service.video);
            if (fs.existsSync(videoPath)) {
                fs.unlinkSync(videoPath);
            }
        }

        await service.deleteOne();
        res.json({ message: 'Service removed' });
    } else {
        res.status(404);
        throw new Error('Service not found');
    }
});

module.exports = {
    getServices,
    getAdminServices,
    createService,
    deleteService
};
