const express = require('express');
const router = express.Router();
const { registerUser, loginUser } = require('../controllers/userController');

// This MUST be router.post
router.post('/register', registerUser);
router.post('/login', loginUser);

module.exports = router;