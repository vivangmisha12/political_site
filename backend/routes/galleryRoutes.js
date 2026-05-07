const express = require('express');
const router = express.Router();
const { upload } = require('../config/cloudinary');
const { uploadPhoto, getPhotos, deletePhoto } = require('../controllers/galleryController');

// Routes
router.post('/upload', upload.single('image'), uploadPhoto);
router.get('/', getPhotos);
router.delete('/:id', deletePhoto);

module.exports = router;
