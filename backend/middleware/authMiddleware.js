const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ message: "No token" });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // This contains the id and the ROLE
        next();
    } catch (err) {
        res.status(401).json({ message: "Invalid token" });
    }
};

// NEW: Add this function to check for Admin role
const adminOnly = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        next(); // User is admin, let them through
    } else {
        res.status(403).json({ message: "Access denied: Admins only" });
    }
};

module.exports = { protect, adminOnly };