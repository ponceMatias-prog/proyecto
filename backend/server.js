// server.js
const express = require("express");
const db = require("./db");
const app = express();

app.use(express.json());

// Endpoint de prueba
app.get("/", (req, res) => {
  res.send("Servidor funcionando ✅");
});

// Listar todos los gastos (vacío al inicio)
app.get("/gastos", (req, res) => {
  db.all("SELECT * FROM gastos", [], (err, rows) => {
    if (err) return res.status(500).send(err.message);
    res.send(rows);
  });
});

app.listen(3001, () => console.log("Servidor en http://localhost:3001"));
