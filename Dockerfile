# 1. Basis-Image: Leichtgewichtiges Node.js auf Alpine Linux
FROM node:20-alpine

# 2. Arbeitsverzeichnis im Container festlegen
WORKDIR /app

# 3. Package-Dateien kopieren
COPY package*.json ./

# 4. Abhängigkeiten installieren
RUN npm install --production

# 5. Restlichen Quellcode kopieren
COPY . .

# 6. Port 8080 nach außen freigeben
EXPOSE 8080

# 7. Befehl zum Starten des Servers
CMD ["npm", "start"]
