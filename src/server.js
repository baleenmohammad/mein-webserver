const express = require('express');
const path = require('path');
const app = express();
const PORT = 8080;

// Erlaubt es Express, JSON-Daten vom Frontend zu lesen
app.use(express.json());

// Statische Dateien aus dem "public"-Ordner servieren
app.use(express.static(path.join(__dirname, '../public')));

// Explizite Route für die Startseite
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Ein einfacher Speicher im Arbeitsspeicher (Array für Nachrichten)
const nachrichten = [];

// 1. API-Endpunkt: Nachrichten abrufen (GET)
app.get('/api/nachrichten', (req, res) => {
    res.json(nachrichten);
});

// 2. API-Endpunkt: Neue Nachricht empfangen (POST)
app.post('/api/nachrichten', (req, res) => {
    const { name, text } = req.body;
    
    if (!name || !text) {
        return res.status(400).json({ error: 'Name und Text sind erforderlich!' });
    }

    const neueNachricht = { name, text, zeit: new Date().toLocaleTimeString() };
    nachrichten.push(neueNachricht);

    console.log(`Neue Nachricht von ${name}: ${text}`);
    res.json({ success: true, message: 'Nachricht erfolgreich gespeichert!' });
});

// WICHTIG: Das Express-App-Objekt exportieren!
module.exports = app;

// Server NUR starten, wenn die Datei direkt mit "node src/server.js" ausgeführt wird
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server läuft auf http://localhost:${PORT}`);
    });
}
