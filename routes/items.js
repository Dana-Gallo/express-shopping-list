const express = require('express');
const router = new express.Router();

const items = require('../fakeDb');

// GET /items
router.get('/', (req, res) => {
    return res.json(items);
});

// POST /items
router.post('/', (req, res, next) => {
    try {
        const { name, price } = req.body;

        if (!name || price === undefined) {
            throw { status: 400, message: 'Name and price required' };
        }

        const newItem = { name, price };
        items.push(newItem);

        return res.status(201).json({ added: newItem });
    } catch (err) {
        return next(err);
    }
});

// GET /items/:name
router.get('/:name', (req, res, next) => {
    try {
        const found = items.find(i => i.name === req.params.name);

        if (!found) {
            throw { status: 404, message: 'Item not found' };
        }

        return res.json(found);
    } catch (err) {
        return next(err);
    }
});

// PATCH /items/:name
router.patch('/:name', (req, res, next) => {
    try {
        const found = items.find(i => i.name === req.params.name);

        if (!found) {
            throw { status: 404, message: 'Item not found' };
        }

        const { name, price } = req.body;

        if (name !== undefined) found.name = name;
        if (price !== undefined) found.price = price;

        return res.json({ updated: found });
    } catch (err) {
        return next(err);
    }
});

// DELETE /items/:name
router.delete('/:name', (req, res, next) => {
    try {
        const idx = items.findIndex(i => i.name === req.params.name);

        if (idx === -1) {
            throw { status: 404, message: 'Item not found' };
        }

        items.splice(idx, 1);

        return res.json({ message: 'Deleted' });
    } catch (err) {
        return next(err);
    }
});

module.exports = router;