const express = require('express');
const cors = require('cors');
const pool = require('./db');
require('dotenv').config();

const app = express();

app.use(express.json());
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
}));

// Kleiner Test-Endpunkt, um im Browser zu prüfen, ob das Backend läuft
app.get('/', (req, res) => {
    res.send('Backend läuft!');
});

// POST-Endpunkt zum Speichern in PostgreSQL
app.post('/api/items', async (req, res) => {
    try {
        const { title } = req.body;

        if (!title) {
            return res.status(400).json({ error: 'Das Feld "title" fehlt.' });
        }

        const result = await pool.query(
            'INSERT INTO items (title) VALUES ($1) RETURNING *',
            [title]
        );

        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error('Fehler beim Speichern:', err);
        res.status(500).json({ error: 'Datenbankfehler' });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server läuft auf Port ${PORT}`);
});