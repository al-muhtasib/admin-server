const express = require('express');
const router = express.Router();
const sermonController = require('../controllers/sermonController');


router.post('/', sermonController.createSermon);

module.exports = router;
