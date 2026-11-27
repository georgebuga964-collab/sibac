/**
 * S.I.B.A.C (Solomon Islands Battle Area Clearance)
 * Lightweight Production Node.js Backend API & Static Web Server
 */

const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Keep the health check for deployment monitoring.

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    service: 'SIBAC Website',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// Serve Static Frontend Website Files
app.use(express.static(path.join(__dirname, 'public')));

// Custom 404 handler for HTML requests
app.use((req, res) => {
  if (req.accepts('html')) {
    res.status(404).sendFile(path.join(__dirname, '404.html'));
    return;
  }
  res.status(404).json({ error: 'Endpoint not found' });
});

// Export app for Vercel Serverless Function & Start Server when executed directly
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`=======================================================`);
    console.log(`  S.I.B.A.C Website Server Active`);
    console.log(`  URL: http://localhost:${PORT}`);
    console.log(`=======================================================`);
  });
}

module.exports = app;
