import multer from 'multer';
import sharp from 'sharp';
import { v4 as uuidv4 } from 'uuid';
import path from 'path';
import fs from 'fs';

// Ensure uploads directory exists
const uploadsDir = './uploads';
const imagesDir = './uploads/images';
const thumbnailsDir = './uploads/thumbnails';

[uploadsDir, imagesDir, thumbnailsDir].forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, imagesDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = `${uuidv4()}-${Date.now()}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  }
});

// File filter for images only
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Only image files are allowed!'), false);
  }
};

// Configure multer
export const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  }
});

// Process and resize images
export const processImage = async (filePath, options = {}) => {
  const {
    width = 800,
    height = 600,
    quality = 80,
    format = 'jpeg'
  } = options;

  const filename = path.basename(filePath, path.extname(filePath));
  const thumbnailPath = path.join(thumbnailsDir, `${filename}-thumb.${format}`);

  try {
    // Create thumbnail
    await sharp(filePath)
      .resize(width, height, { fit: 'inside', withoutEnlargement: true })
      .jpeg({ quality })
      .toFile(thumbnailPath);

    // Get image metadata
    const metadata = await sharp(filePath).metadata();

    return {
      original: filePath,
      thumbnail: thumbnailPath,
      metadata: {
        width: metadata.width,
        height: metadata.height,
        format: metadata.format,
        size: fs.statSync(filePath).size
      }
    };
  } catch (error) {
    console.error('Error processing image:', error);
    throw error;
  }
};

// Delete image files
export const deleteImage = async (filePath) => {
  try {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
    
    // Also delete thumbnail if it exists
    const filename = path.basename(filePath, path.extname(filePath));
    const thumbnailPath = path.join(thumbnailsDir, `${filename}-thumb.jpeg`);
    
    if (fs.existsSync(thumbnailPath)) {
      fs.unlinkSync(thumbnailPath);
    }
    
    return true;
  } catch (error) {
    console.error('Error deleting image:', error);
    return false;
  }
};

// Get image URL
export const getImageUrl = (filePath) => {
  if (!filePath) return null;
  const filename = path.basename(filePath);
  return `/uploads/images/${filename}`;
};

// Get thumbnail URL
export const getThumbnailUrl = (filePath) => {
  if (!filePath) return null;
  const filename = path.basename(filePath, path.extname(filePath));
  return `/uploads/thumbnails/${filename}-thumb.jpeg`;
};
