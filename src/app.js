const express = require('express');
const cors = require('cors');
const routes = require('./routes');

const app = express();

// Middlewares
app.use(cors({
  origin: "https://sdrs.xtown.in",
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/v1', routes);

// Base route
app.get('/', (req, res) => {
  res.send('Minimal Backend API is running...');
});

module.exports = app;
