const express = require('express');
const app = express();

const itemsRoutes = require('./routes/items');

app.use(express.json());

// all routes start with /items
app.use('/items', itemsRoutes);

// 404 handler
app.use((req, res, next) => {
    return res.status(404).json({ error: 'Not Found' });
});

// error handler
app.use((err, req, res, next) => {
    const status = err.status || 500;
    return res.status(status).json({ error: err.message });
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});