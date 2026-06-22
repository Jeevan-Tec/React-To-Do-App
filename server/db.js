const mysql = require("mysql2");
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root123",
  database: "todolist",
});
db.connect((err) => {
  if (err) {
    console.log("Connection Failed");
  } else {
    console.log("Connected Successfully");
  }
  
});

module.exports = db;
