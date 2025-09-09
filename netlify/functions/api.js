const { builder } = require('@netlify/functions');
const express = require('express');
const serverless = require('serverless-http');

const app = express();

// Example route
app.get('/hello', (req, res) => {
  res.json({ message: 'Hello from Netlify Functions!' });
});

// Export the handler
exports.handler = builder(serverless(app));
