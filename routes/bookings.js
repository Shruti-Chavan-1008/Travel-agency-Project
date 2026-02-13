// routes/bookings.js
const express = require('express');
const router = express.Router();

module.exports = (db) => {
  // show all bookings
  router.get('/', (req, res) => {
    const sql = `
      SELECT b.id, b.pickup_point, b.payment_method, b.travel_date,
             c.name AS customer_name, c.email, c.contact_no,
             t.name AS tour_name, t.price AS tour_price
      FROM bookings b
      LEFT JOIN customers c ON b.customer_id = c.id
      LEFT JOIN tours t ON b.tour_id = t.id
      ORDER BY b.id DESC
    `;
    db.query(sql, (err, results) => {
      if (err) {
        console.error('Error fetching bookings:', err);
        return res.status(500).send('Database error');
      }
      res.render('bookings', { title: 'Bookings', bookings: results });
    });
  });

  // new booking form
  router.get('/new', (req, res) => {
    db.query('SELECT id, name FROM customers', (err1, customers) => {
      if (err1) {
        console.error('Error loading customers:', err1);
        return res.status(500).send('Database error');
      }
      db.query('SELECT id, name, price FROM tours', (err2, tours) => {
        if (err2) {
          console.error('Error loading tours:', err2);
          return res.status(500).send('Database error');
        }
        res.render('newBooking', { title: 'New Booking', customers, tours });
      });
    });
  });

  // handle new booking form submission
  router.post('/add', (req, res) => {
    try {
      const { customer_id, tour_id, pickup_point, payment_method, travel_date } = req.body;

      if (!customer_id || !tour_id || !pickup_point || !payment_method || !travel_date) {
        console.error('Missing fields:', req.body);
        return res.status(400).send('All fields are required.');
      }

      const sql = `
        INSERT INTO bookings (customer_id, tour_id, pickup_point, payment_method, travel_date)
        VALUES (?, ?, ?, ?, ?)
      `;
      db.query(sql, [customer_id, tour_id, pickup_point, payment_method, travel_date], (err, result) => {
        if (err) {
          console.error('Error saving booking:', err);
          return res.status(500).send('Database error');
        }
        console.log('✅ Booking added, ID:', result.insertId);
        res.redirect('/bookings');
      });
    } catch (error) {
      console.error('Unexpected error in POST /bookings/add:', error);
      res.status(500).send('Unexpected server error');
    }
  });

  return router;
};