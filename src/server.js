const express = require('express');
const path = require('path');
const swaggerUi = require('swagger-ui-express');

const app = express();
const PORT = 8080;

app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// Swagger / OpenAPI Dokumentations-Spezifikation
const swaggerDocument = {
    openapi: '3.0.0',
    info: {
        title: 'Mein Webserver API',
        version: '1.0.0',
        description: 'Interaktive API-Dokumentation für das Nachrichten-System'
    },
    paths: {
        '/api/nachrichten': {
            get: {
                summary: 'Alle Nachrichten abrufen',
                responses: {
                    '200': { description: 'Erfolgreiche Antwort mit Liste der Nachrichten' }
                }
            },
            post: {
                summary: 'Eine neue Nachricht erstellen',
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                type: 'object',
                                properties: {
                                    name: { type: 'string', example: 'Mohammad' },
                                    text: { type: 'string', example: 'Hallo Swagger!' }
                                },
                                required: ['name', 'text']
                            }
                        }
                    }
                },
                responses: {
                    '200': { description: 'Nachricht erfolgreich gespeichert' },
                    '400': { description: 'Fehlende Felder' }
                }
            }
        }
    }
};

// Endpunkt für die Swagger UI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Route für die Startseite
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'));
});

const nachrichten = [];

app.get('/api/nachrichten', (req, res) => {
    res.json(nachrichten);
});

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

module.exports = app;

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server läuft auf http://localhost:${PORT}`);
        console.log(`API-Dokumentation erreichbar unter http://localhost:${PORT}/api-docs`);
    });
}
