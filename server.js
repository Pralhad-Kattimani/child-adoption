//const express = require("express");
//const mysql = require("mysql2");
//const bcrypt = require("bcrypt");
//const cors = require("cors");

//const app = express();
//app.use(express.json());
//app.use(cors());

// 1. Connect MySQL
//const db = mysql.createConnection({
  //host: "localhost",
  //user: "root",        // change if your MySQL user is different
  //password: "1234",        // your MySQL password
  //database: "adoption_db"
//});

// 2. Register API
//app.post("/register", async (req, res) => {
  //const { name, password, phone, email } = req.body;

  //try {
    //const hashedPassword = await bcrypt.hash(password, 10);

    //db.query(
      //"INSERT INTO users (name, password, phone, email) VALUES (?, ?, ?, ?)",
      //[name, hashedPassword, phone, email],
      //(err, result) => {
        //if (err) return res.status(500).json({ error: err });
        //res.json({ message: "User registered successfully" });
      //}
    //);
  //} catch (err) {
    //res.status(500).json({ error: "Server error" });
  //}
//});

// 3. Start server
//app.listen(5000, () => {
 // console.log("Backend running on http://localhost:5000");
//});//
const express = require("express");
const mysql = require("mysql2");
const bcrypt = require("bcrypt");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// 1. Connect to MySQL
const db = mysql.createConnection({
  host: "localhost",
  user: "root",       // change if different
  password: "1234",   // change to your MySQL password
  database: "adoption_db"
});

// 2. Register API
app.post("/register", async (req, res) => {
  const { name, password, phone, email } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    db.query(
      "INSERT INTO users (name, password, phone, email) VALUES (?, ?, ?, ?)",
      [name, hashedPassword, phone, email],
      (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "User registered successfully" });
      }
    );
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// 3. Login API
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query("SELECT * FROM users WHERE email = ?", [email], async (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(400).json({ error: "User not found" });

    const user = results[0];
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ error: "Invalid password" });
    }

    res.json({ message: "Login successful", user: { id: user.id, name: user.name, email: user.email } });
  });
});

// 4. Start server
app.listen(5000, () => {
  console.log("Backend running at http://localhost:5000");
});


// 5. Appointment API
app.post("/appointment", (req, res) => {
  const { fullname, email, date, childName, phone } = req.body;

  // Use the INSERT query with columns in order
  db.query(
    "INSERT INTO appointments (fullname, email, date, childName, phone) VALUES (?, ?, ?, ?, ?)",
    [fullname, email, date, childName, phone],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Appointment fixed successfully" });
    }
  );
});
