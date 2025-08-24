const express = require('express');
const router = express.Router();
const prayerTimeController = require('../controllers/prayerTimeController');


router.post('/', prayerTimeController.createPrayerTime);

module.exports = router;
