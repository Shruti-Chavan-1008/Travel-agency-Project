const express = require('express');
const router = express.Router();

module.exports = (db) => {

  // Show all customers
  router.get('/', (req, res) => {
    db.query('SELECT * FROM customers', (err, results) => {
      if (err) {
        console.error('Error fetching customers:', err);
        return res.status(500).send('Database error');
      }
      res.render('customers', { title: 'Customers', customers: results });
    });
  });

  // ✅ Delete a customer by ID
  router.post('/delete', (req, res) => {
    const customerId = req.body.id;
    db.query('DELETE FROM customers WHERE id = ?', [customerId], (err) => {
      if (err) {
        console.error('Error deleting customer:', err);
        return res.status(500).send('Database error');
      }
      res.redirect('/customers');
    });
  });

  return router;
};