const express = require('express');
const app = express();

const PORT = 3000;
const host = '127.0.0.1';

app.use(express.json());

// Middleware for logging
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

app.get('/', (req, res) => {
    res.status(200);
    res.setHeader('Content-Type', 'text/plain');
    res.send('Hello, World!');
});

app.post('/submit', (req, res) => {
    const data = req.body;
    res.json({ 
        message: 'Data received',
        data: data
    });
});

// 404 Not Found handler
app.use((req, res) => {
    res.status(404).json({ 
        error: 'Not Found',
        message: 'The requested resource was not found'
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(`Error: ${err.message}`);
    res.status(500).json({ 
        error: 'Internal Server Error',
        message: err.message
    });
});

app.listen(PORT, host, () => {
    console.log(`Server is running at http://${host}:${PORT}`);
});


