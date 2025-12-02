const express = require('express');
const router = express.Router();
const {
    getSlides,
    addSlide,
    deleteSlide,
    updateSlideStatus,
} = require('../controllers/heroController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(getSlides).post(protect, addSlide);
router.route('/:id').delete(protect, deleteSlide);
router.route('/:id/status').put(protect, updateSlideStatus);

module.exports = router;
