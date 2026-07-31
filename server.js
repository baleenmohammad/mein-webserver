const express = require('express');
const app = express();
const PORT = 8080;

// Erlaubt es Express, JSON-Daten vom Frontend zu lesen
app.use(express.json());
// Serviert statische Dateien (wie index.html) aus dem aktuellen Ordner
app.use(express.static('.'));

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

app.listen(PORT, () => {
    console.log(`Server läuft auf http://localhost:${PORT}`);
});
