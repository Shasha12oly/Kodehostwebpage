const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.static(path.join(__dirname)));

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/index.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/about.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'about.html'));
});

app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, 'about.html'));
});

app.get('/contact.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'contact.html'));
});

app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'contact.html'));
});

app.get('/minecraft.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'minecraft.html'));
});

app.get('/minecraft', (req, res) => {
    res.sendFile(path.join(__dirname, 'minecraft.html'));
});

app.get('/vps.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'vps.html'));
});

app.get('/vps', (req, res) => {
    res.sendFile(path.join(__dirname, 'vps.html'));
});

app.get('/tos.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'tos.html'));
});

app.get('/tos', (req, res) => {
    res.sendFile(path.join(__dirname, 'tos.html'));
});

app.get('/terms', (req, res) => {
    res.sendFile(path.join(__dirname, 'tos.html'));
});

app.get('/terms-of-service', (req, res) => {
    res.sendFile(path.join(__dirname, 'tos.html'));
});

// Serve component files
app.get('/components/:file', (req, res) => {
    res.sendFile(path.join(__dirname, 'components', req.params.file));
});

// Serve asset files (CSS, JS, Images)
app.use('/assets', express.static(path.join(__dirname, 'assets')));

// 404 handler - serve index.html for SPA-like routing
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════════════════════════╗
║                                                            ║
║          🎮 GBNodes Hosting Server is Running! 🎮         ║
║                                                            ║
║  🌐 Local:   http://localhost:${PORT}                           ║
║  🌐 Network: http://<your-ip>:${PORT}                         ║
║                                                            ║
║  Press Ctrl+C to stop the server                          ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
    `);
});

// Handle server errors
process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

process.on('uncaughtException', (error) => {
    console.error('Uncaught Exception:', error);
    process.exit(1);
});
