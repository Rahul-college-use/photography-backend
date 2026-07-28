const express = require('express');
const router = express.Router();
const upload = require('../middleware/uploadMiddleware');
const { getPhotos, uploadPhoto } = require('../controllers/photoController');

// GET all photos
router.get('/', getPhotos);

// POST photo (Uploads via Multer to Cloudinary then saves metadata in MongoDB)
router.post('/upload', upload.single('image'), uploadPhoto);

module.exports = router;