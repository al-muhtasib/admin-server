const PrayerTime = require('../models/PrayerTime');
const axios = require('axios');



exports.createPrayerTime = async (req, res) => {
  const { date, fajr, dhuhr, asr, maghrib, isha } = req.body;
  try {
    const prayerTime = new PrayerTime({ date, fajr, dhuhr, asr, maghrib, isha });
    await prayerTime.save();
    res.status(201).json(prayerTime);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

