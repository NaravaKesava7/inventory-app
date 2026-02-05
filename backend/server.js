require('dotenv').config(); 

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// 2. These come AFTER dotenv
const userRoutes = require('./routes/userRoutes');
const assetRoutes = require('./routes/assetRoutes');

const app = express();

// Middlewares: These help the server understand data
app.use(express.json()); // Lets the server read JSON from Postman/Frontend
app.use(cors());         // Lets the Frontend talk to the Backend
app.use('/api/users', userRoutes);

// Link your routes
// Now, all asset-related URLs will start with /api/assets
app.use('/api/assets', assetRoutes);

// A simple test route to see if the server is alive
app.get('/', (req, res) => {
    res.send("The Inventory Server is officially running!");
});

// Connect to the "File Cabinet" (MongoDB)
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("✅ MongoDB Connected Successfully"))
    .catch((err) => console.log("❌ MongoDB Connection Error:", err));

// Start the "Engine"
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server is listening on http://localhost:${PORT}`);
});