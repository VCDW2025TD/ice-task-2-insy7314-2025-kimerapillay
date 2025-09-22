const fs = require('fs');
const https = require('https');
const mongoose = require('mongoose');
const app = require('./app');
require('dotenv').config();

const PORT = process.env.PORT || 5000;

// Use PFX instead of key/cert (works without OpenSSL)
const sslOptions = {
  pfx: fs.readFileSync('./ssl/localhost.pfx'),
  passphrase: 'P@ssw0rd123' // must match what you used when exporting
};

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    https.createServer(sslOptions, app).listen(PORT, () => {
      console.log(`✅ Secure server running at https://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  }
})();
