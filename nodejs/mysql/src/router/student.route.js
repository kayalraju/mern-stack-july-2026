const express = require('express');
const router = express.Router();

router.get('/', async (req, res) => {
    try {
        return "<h1>Students</h1>"
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch students' });
    }
});


module.exports = router;