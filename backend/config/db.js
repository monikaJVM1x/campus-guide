const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root@monika",   // ⭐ put your mysql password
  database: "campus_guide"
});

db.connect((err) => {
  if (err) {
    console.log("DB connection failed..", err);
  } else {
    console.log("MySQL Connected..");
  }
});

module.exports = db;
