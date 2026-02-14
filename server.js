const express = require('express');
const bodyParser = require('body-parser');
const db = require('./db');

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

app.get('/login', (req, res) => {
    res.sendFile(__dirname + '/public/login.html');
});

app.get('/register', (req, res) => {
    res.sendFile(__dirname + '/public/register.html');
});
app.get('/game', (req, res) => {
    res.sendFile(__dirname + '/public/game.html');
});

// ================= REGISTER =================
app.post('/register', (req, res) => {
    const { name, email, password } = req.body;

    const sql = "INSERT INTO user (name, email, password) VALUES (?, ?, ?)";
    db.query(sql, [name, email, password], (err, result) => {
        if (err) {
            console.log(err);
            res.send("Email sudah terdaftar!");
        } else {
            res.send("Register berhasil! <a href='login.html'>Login</a>");
        }
    });
});

// ================= LOGIN =================
app.post('/login', (req, res) => {
    const { email, password } = req.body;

    const sql = "SELECT * FROM user WHERE email = ? AND password = ?";
    db.query(sql, [email, password], (err, result) => {
        if (err) throw err;

        if (result.length > 0) {
            res.send("Login berhasil! Selamat datang " + result[0].name);
        } else {
            res.send("Email atau password salah!");
        }
    });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
