const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();
const connectDB = require('./config/db');
const dns = require('dns')
dns.setServers([
    '0.0.0.0','1.1.1.1','8.8.8.8'
])



connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 🔴 CRITICAL: Serve uploads folder statically for image URLs
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/photos', require('./routes/photoRoutes'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));