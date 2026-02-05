const express = require('express');
const router = express.Router();
// Import all functions in ONE single line
const { 
    getAssets, 
    createAsset, 
    deleteAsset, 
    updateAsset, 
    getAssetHistory 
} = require('../controllers/assetController');

const { protect, adminOnly } = require('../middleware/authMiddleware');

// Define Routes
router.get('/', protect, getAssets);
router.post('/', protect, adminOnly, createAsset);
router.delete('/:id', protect, adminOnly, deleteAsset);
router.put('/:id', protect, adminOnly, updateAsset);

// History Route
router.get('/history/:id', protect, getAssetHistory);

module.exports = router;