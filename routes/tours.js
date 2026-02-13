// routes/tours.js
const express = require('express');
const router = express.Router();

module.exports = (db) => {
  router.get('/', (req, res) => {
    db.query('SELECT * FROM tours', (err, results) => {
      if (err) {
        console.error('Error fetching tours:', err);
        return res.status(500).send('Database error');
      }
      res.render('tours', { title: 'Tours', tours: results });
    });
  });

  return router;
};