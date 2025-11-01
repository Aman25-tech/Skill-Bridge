const express = require('express');
const path = require('path');
const authRoutes = require('./routes/auth');

const app = express();

// Configure view engine and middleware
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Routes
app.use('/auth', authRoutes);

// Root route
app.get('/', (req, res) => {
    res.redirect('/auth/login');
});

// Error handling
app.use((req, res) => {
    res.status(404).send('Page not found');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
