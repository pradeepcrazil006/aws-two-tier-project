const express = require("express");
const mysql = require("mysql2");

const app = express();

const db = mysql.createConnection({
  host: "localhost",
  user: "nodeuser",
  password: "node123",
  database: "twotierdb"
});

db.connect((err) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log("Database Connected!");
});

app.get("/", (req, res) => {
  db.query("SELECT * FROM users", (err, result) => {
    if (err) {
      return res.send(err);
    }
    res.json(result);
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});

