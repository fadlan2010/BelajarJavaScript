var db = require("./db");

const sql =
    `INSERT Into User(name,email,password) 
VALUES ('John','john@example.com','password123')`;



db.query(sql, function (err, result) {
    if (err) throw err;
    console.log("Data inserted");
});