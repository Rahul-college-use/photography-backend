const Photo = require('../models/Photo');

// 🎲 Helper function to generate 4-character Unique Alphanumeric Code (e.g., 9X2K)
const generateUniqueCode = () => {
  return Math.random().toString(36).substring(2, 6).toUpperCase();
};

// @desc    Get all portfolio photos
// @route   GET /api/photos
exports.getPhotos = async (req, res) => {
  try {
    const photos = await Photo.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: photos.length, data: photos });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};

// @desc    Upload new photo to portfolio
// @route   POST /api/photos/upload
exports.uploadPhoto = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Please upload an image file' });
    }

    const { title, category, location, description } = req.body;

    // 🔴 1. Base URL config (.env check karega, varna request headers se banayega)
    const baseUrl = process.env.BASE_URL || `${req.protocol}://${req.get('host')}`;
    const imageUrl = `${baseUrl}/uploads/${req.file.filename}`;

    // 🔴 2. Auto-Branded Unique Title Fallback (Agar Title empty aaye)
    const autoTitle = `Sonu Photography & Videography #${generateUniqueCode()}`;

    // 🔴 3. Auto Description Fallback (No Local File Name used)
    const locName = location || 'Patna, Bihar';
    const autoDescription = `Exclusive photography shoot captured in ${locName} by Sonu Photography & Videography.`;

    const photo = await Photo.create({
      title: title || autoTitle,
      category: category || 'wedding',
      location: locName,
      description: description || autoDescription,
      imageUrl: imageUrl,
      publicId: req.file.filename
    });

    res.status(201).json({
      success: true,
      message: 'Photo uploaded successfully',
      data: photo
    });
  } catch (error) {
    console.error('SERVER ERROR:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server Error during upload', 
      error: error.message 
    });
  }
};