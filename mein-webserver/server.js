const express = require('express');
const app = express();
const PORT = 8080;

app.get('/', (req, res) => {
    res.send('<h1>Hallo aus dem Nix-Webserver! 🚀</h1><p>Das funktioniert fantastisch.</p>');
});

app.listen(PORT, () => {
    console.log(`Server läuft auf http://localhost:${PORT}`);
});
