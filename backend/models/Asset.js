const mongoose = require('mongoose'); // THIS WAS MISSING

const assetSchema = new mongoose.Schema({
    name: { type: String, required: true },
    category: { type: String, required: true },
    serialNumber: { type: String, required: true, unique: true },
    status: { 
        type: String, 
        default: "Available",
        enum: ["Available", "Under Repair", "Assigned"] 
    },
    assignedTo: { 
        type: String, 
        default: null
    },
}, { timestamps: true });

module.exports = mongoose.model('Asset', assetSchema);