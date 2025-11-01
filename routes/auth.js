const express = require('express');
const router = express.Router();

// GET route for login page
router.get('/login', (req, res) => {
    res.render('user/login');
});

// POST route for handling login
router.post('/login', (req, res) => {
    const { email, password } = req.body;
    // Test login logic
    if (email && password) {
        res.send('Login successful');
    } else {
        res.render('user/login', { error: 'Invalid credentials' });
    }
});

module.exports = router;