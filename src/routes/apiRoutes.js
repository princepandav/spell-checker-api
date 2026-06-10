const express = require('express');
const router = express.Router();
const spellCheckController = require('../controllers/spellCheckController');

router.post('/check', spellCheckController.checkText);

router.get('/health', (req, res) => {
    res.status(200).json({ 
        status: 'active', 
        message: 'Spell Checker Engine is running.' 
    });
});

module.exports = router;