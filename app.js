// app.js
const express = require('express');
const mysql = require('mysql2');
const path = require('path');
const bodyParser = require('body-parser');

const app = express();
const PORT = 8080;

// Middleware + view engine
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

// MySQL connection - change password/port if needed
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',      // <-- put your MySQL password if you have one
  database: 'travel',
  port: 3306         // change to 3307 if your MySQL uses that
});

db.connect(err => {
  if (err) {
    console.error('❌ MySQL connection failed:', err.message);
  } else {
    console.log('✅ Connected to MySQL');
  }
});

// pass db into routes: each route is exported as (db) => router
const toursRoutes = require('./routes/tours')(db);
const customersRoutes = require('./routes/customers')(db);
const bookingsRoutes = require('./routes/bookings')(db);

app.use('/tours', toursRoutes);
app.use('/customers', customersRoutes);
app.use('/bookings', bookingsRoutes);

// home
app.get('/', (req, res) => {
  res.render('index', { title: 'Travel Agency' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});