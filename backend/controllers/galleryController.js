const Gallery = require('../models/Gallery');

// @desc    Upload new photo
// @route   POST /api/gallery/upload
exports.uploadPhoto = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No image uploaded' });
        }

        const { title, category } = req.body;

        const newPhoto = new Gallery({
            title,
            category,
            imageUrl: req.file.path,
            publicId: req.file.filename
        });

        await newPhoto.save();
        res.status(201).json({ message: 'Photo uploaded successfully', photo: newPhoto });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// @desc    Get all photos (Newest First)
// @route   GET /api/gallery
exports.getPhotos = async (req, res) => {
    try {
        const photos = await Gallery.find().sort({ createdAt: -1 });
        res.status(200).json(photos);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// @desc    Delete photo
// @route   DELETE /api/gallery/:id
exports.deletePhoto = async (req, res) => {
    try {
        const photo = await Gallery.findById(req.params.id);
        if (!photo) {
            return res.status(404).json({ message: 'Photo not found' });
        }

        // Logic to delete from Cloudinary should go here if needed
        // await cloudinary.uploader.destroy(photo.publicId);

        await photo.deleteOne();
        res.status(200).json({ message: 'Photo deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};
