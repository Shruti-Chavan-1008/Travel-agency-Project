const mysql = require("mysql2/promise");

const db = mysql.createPool({
  host: "localhost",
  user: "root", // change if your MySQL username is different
  password: "", // change if your MySQL has a password
  database: "travel" // change to your actual DB name
});

module.exports = db;