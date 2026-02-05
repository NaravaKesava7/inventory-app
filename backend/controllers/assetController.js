const Asset = require('../models/Asset');
const Activity = require('../models/Activity');
// Action to create a NEW Asset
const createAsset = async (req, res) => {
    try {
        const newAsset = new Asset(req.body);
        const savedAsset = await newAsset.save();
        res.status(201).json(savedAsset);
    } catch (error) {
        res.status(500).json({ message: "Error saving asset", error });
    }
};

// Action to get ALL Assets
const getAssets = async (req, res) => {
    try {
        const assets = await Asset.find();
        res.status(200).json(assets);
    } catch (error) {
        res.status(500).json({ message: "Error fetching assets", error });
    }
};



const updateAsset = async (req, res) => {
    try {
        const oldAsset = await Asset.findById(req.params.id);
        const updatedAsset = await Asset.findByIdAndUpdate(
            req.params.id, 
            { $set: req.body }, 
            { new: true }
        );

        // Define the activity message
        let logAction = `Status changed to ${req.body.status}`;
        if (req.body.assignedTo) logAction = `Assigned to ${req.body.assignedTo}`;
        if (req.body.status === 'Available' && oldAsset.status === 'Assigned') {
            logAction = `Returned by ${oldAsset.assignedTo || 'User'}`;
        }

        // Save to History
        await Activity.create({
            assetId: updatedAsset._id,
            action: logAction,
            performedBy: req.user.name || "Admin" 
        });

        res.json(updatedAsset);
    } catch (error) {
        res.status(500).json({ message: "Update failed" });
    }
};

// GET HISTORY FOR ONE ASSET
const getAssetHistory = async (req, res) => {
    try {
        const history = await Activity.find({ assetId: req.params.id }).sort({ timestamp: -1 });
        res.json(history);
    } catch (error) {
        res.status(500).json({ message: "Could not fetch history" });
    }
};
const deleteAsset = async (req, res) => {
    try {
        const asset = await Asset.findById(req.params.id);
        if (!asset) {
            return res.status(404).json({ message: "Asset not found" });
        }
        await Asset.findByIdAndDelete(req.params.id);
        res.json({ message: "Asset removed successfully" });
    } catch (error) {
        res.status(500).json({ message: "Server Error: Could not delete" });
    }
};
module.exports = { createAsset, getAssets, deleteAsset, updateAsset, getAssetHistory };