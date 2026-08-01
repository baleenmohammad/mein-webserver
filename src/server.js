const express = require('express');
const path = require('path');
const swaggerUi = require('swagger-ui-express');
const mysql = require('mysql2/promise');

const app = express();
const PORT = process.env.PORT || 8080;

app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// MySQL Datenbank-Verbindung konfigurieren
const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'webserver_db'
};

let db;

// Datenbank initialisieren & Tabelle erstellen
async function initDB() {
    try {
        db = await mysql.createConnection(dbConfig);
        console.log('✅ Erfolgreich mit der MySQL-Datenbank verbunden!');
        
        await db.query(`
            CREATE TABLE IF NOT EXISTS nachrichten (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                text TEXT NOT NULL,
                zeit TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);
        console.log('✅ Tabelle "nachrichten" ist bereit.');
    } catch (err) {
        console.error('❌ Fehler bei der Datenbank-Verbindung:', err.message);
    }
}

initDB();

// Swagger Spec
const swaggerDocument = {
    openapi: '3.0.0',
    info: { title: 'Mein Webserver API mit MySQL', version: '1.0.0' },
    paths: {
        '/api/nachrichten': {
            get: { summary: 'Alle Nachrichten aus MySQL abrufen' },
            post: { summary: 'Neue Nachricht in MySQL speichern' }
        }
    }
};
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// API-Endpunkte
app.get('/api/nachrichten', async (req, res) => {
    try {
        if (!db) return res.json([]);
        const [rows] = await db.query('SELECT name, text, DATE_FORMAT(zeit, "%H:%i:%s") as zeit FROM nachrichten ORDER BY id DESC');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: 'Fehler beim Laden der Nachrichten' });
    }
});

app.post('/api/nachrichten', async (req, res) => {
    const { name, text } = req.body;
    if (!name || !text) {
        return res.status(400).json({ error: 'Name und Text sind erforderlich!' });
    }

    try {
        if (db) {
            await db.query('INSERT INTO nachrichten (name, text) VALUES (?, ?)', [name, text]);
        }
        console.log(`Neue Nachricht in MySQL gespeichert von ${name}: ${text}`);
        res.json({ success: true, message: 'Nachricht in MySQL gespeichert!' });
    } catch (err) {
        res.status(500).json({ error: 'Fehler beim Speichern in MySQL' });
    }
});

module.exports = app;

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server läuft auf http://localhost:${PORT}`);
    });
}
