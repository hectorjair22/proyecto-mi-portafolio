require("dotenv").config();
const express = require("express");
const mysql = require("mysql");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Configurar conexión a MySQL
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "syspro_db"
});

// Conectar a la base de datos
db.connect(err => {
    if (err) {
        console.error("Error al conectar a la base de datos:", err);
        return;
    }
    console.log("Conectado a la base de datos MySQL");
});

/* CRUD PARA MENSAJES DE CONTACTO */

// 1 Crear un mensaje de contacto (POST)
app.post("/contacto", (req, res) => {
    const { nombre, email, mensaje } = req.body;
    if (!nombre || !email || !mensaje) {
        return res.status(400).json({ error: "Todos los campos son obligatorios" });
    }
    const sql = "INSERT INTO contacto (nombre, email, mensaje) VALUES (?, ?, ?)";
    db.query(sql, [nombre, email, mensaje], (err, result) => {
        if (err) return res.status(500).json({ error: "Error interno del servidor" });
        res.status(200).json({ message: "Mensaje enviado con éxito" });
    });
});

// 2 Obtener todos los mensajes (GET)
app.get("/contacto", (req, res) => {
    const sql = "SELECT * FROM contacto ORDER BY id DESC";
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: "Error interno del servidor" });
        res.json(results);
    });
});

// 3 Obtener un mensaje por ID (GET)
app.get("/contacto/:id", (req, res) => {
    const { id } = req.params;
    const sql = "SELECT * FROM contacto WHERE id = ?";
    db.query(sql, [id], (err, result) => {
        if (err) return res.status(500).json({ error: "Error interno del servidor" });
        res.json(result[0]);
    });
});

// 4 Actualizar un mensaje (PUT)
app.put("/contacto/:id", (req, res) => {
    const { id } = req.params;
    const { nombre, email, mensaje } = req.body;
    if (!nombre || !email || !mensaje) {
        return res.status(400).json({ error: "Todos los campos son obligatorios" });
    }
    const sql = "UPDATE contacto SET nombre = ?, email = ?, mensaje = ? WHERE id = ?";
    db.query(sql, [nombre, email, mensaje, id], (err, result) => {
        if (err) return res.status(500).json({ error: "Error interno del servidor" });
        res.json({ message: "Mensaje actualizado con éxito" });
    });
});

// 5 Eliminar un mensaje (DELETE)
app.delete("/contacto/:id", (req, res) => {
    const { id } = req.params;
    const sql = "DELETE FROM contacto WHERE id = ?";
    db.query(sql, [id], (err, result) => {
        if (err) return res.status(500).json({ error: "Error interno del servidor" });
        res.json({ message: "Mensaje eliminado con éxito" });
    });
});

// Servidor en puerto 5000
app.listen(5000, () => {
    console.log("Servidor backend corriendo en http://localhost:5000");
});