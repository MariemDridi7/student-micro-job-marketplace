const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);
const app = express();

// Middlewares
app.use(cors()); // Permet à Angular de communiquer avec Node.js
app.use(express.json()); // Permet de lire le JSON dans les requêtes

// Connexion à MongoDB
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/microjobs')
  .then(() => console.log('✅ Connecté à MongoDB'))
  .catch((err) => console.log('❌ Erreur MongoDB :', err));

// Import des routes
const jobRoutes = require('./routes/jobRoutes');
app.use('/api/jobs', jobRoutes);

// Route de test
app.get('/', (req, res) => {
  res.send('API Micro-Jobs fonctionne !');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
});