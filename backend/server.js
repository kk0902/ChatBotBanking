require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const app = express();
const PORT = process.env.PORT || 3001;
const demoKey = process.env.DEMO_API_KEY || 'demo-client-key';

app.use(cors({ origin: true, methods: ['GET', 'POST'] }));
app.use(express.json({ limit: '10kb' }));
app.use(express.static(path.join(__dirname, '../frontend')));
app.use('/api', (req, res, next) => req.get('X-Demo-Api-Key') === demoKey ? next() : res.status(401).json({ error: 'Unauthorized demo API request.' }));
app.use('/api/chat', rateLimit({ windowMs: 60 * 1000, max: 30, standardHeaders: true, legacyHeaders: false }));
app.use('/api/account', require('./routes/account'));
app.use('/api/chat', require('./routes/chat'));
app.get('*', (_req, res) => res.sendFile(path.join(__dirname, '../frontend/index.html')));
app.listen(PORT, () => console.log(`Demo Banking Assistant: http://localhost:${PORT}`));
