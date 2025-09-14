const express = require('express');
const router = express.Router();
const initializeDatabase = require('../database/baseconnect');

router.get('/', async (req, res) => {
  try {
    const db = await initializeDatabase();
    res.send('API is working');
  } catch (err) {
    console.error("DB connection error:", err.message);
    res.status(500).send("Database connection failed");
  }
});

module.exports = router;
