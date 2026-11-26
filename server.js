/**
 * S.I.B.A.C (Solomon Islands Battle Area Clearance)
 * Lightweight Production Node.js Backend API & Static Web Server
 */

const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Data file paths
const DATA_DIR = path.join(__dirname, 'data');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');
const EMERGENCY_FILE = path.join(DATA_DIR, 'emergency_reports.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Helpers for reading/writing JSON files
function readJSON(filePath, fallback = []) {
  try {
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, JSON.stringify(fallback, null, 2));
      return fallback;
    }
    const raw = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    console.error(`Error reading ${filePath}:`, err.message);
    return fallback;
  }
}

function writeJSON(filePath, data) {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (err) {
    console.error(`Error writing ${filePath}:`, err.message);
    return false;
  }
}

// Input sanitizer helper
function sanitizeString(str) {
  if (typeof str !== 'string') return '';
  return str.replace(/[<>]/g, '').trim();
}

// --- API ENDPOINTS ---

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    service: 'SIBAC Operational Dispatch API',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// GET /api/inquiries - List all quote and clearance inquiries
app.get('/api/inquiries', (req, res) => {
  const inquiries = readJSON(INQUIRIES_FILE);
  res.json({ success: true, count: inquiries.length, data: inquiries });
});

// POST /api/inquiries - Submit a new clearance inquiry
app.post('/api/inquiries', (req, res) => {
  const { name, email, phone, service, location, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      error: 'Name, email, and project message are required.'
    });
  }

  const newInquiry = {
    id: 'INQ-' + Date.now().toString(36).toUpperCase() + '-' + Math.floor(Math.random() * 1000),
    type: 'quote_inquiry',
    name: sanitizeString(name),
    email: sanitizeString(email),
    phone: sanitizeString(phone),
    service: sanitizeString(service) || 'General UXO Clearance',
    location: sanitizeString(location) || 'Guadalcanal Province',
    message: sanitizeString(message),
    status: 'Pending Review',
    submittedAt: new Date().toISOString()
  };

  const inquiries = readJSON(INQUIRIES_FILE);
  inquiries.unshift(newInquiry);
  writeJSON(INQUIRIES_FILE, inquiries);

  console.log(`[SIBAC DISPATCH] New Inquiry received from ${newInquiry.name} (${newInquiry.service})`);

  res.status(201).json({
    success: true,
    message: 'Inquiry received and logged with SIBAC Operations Command.',
    inquiryId: newInquiry.id,
    data: newInquiry
  });
});

// PATCH /api/inquiries/:id - Update status (e.g. Reviewed, Dispatched)
app.patch('/api/inquiries/:id', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const inquiries = readJSON(INQUIRIES_FILE);
  const index = inquiries.findIndex(i => i.id === id);

  if (index === -1) {
    return res.status(404).json({ success: false, error: 'Inquiry record not found.' });
  }

  inquiries[index].status = sanitizeString(status) || inquiries[index].status;
  inquiries[index].updatedAt = new Date().toISOString();
  writeJSON(INQUIRIES_FILE, inquiries);

  res.json({ success: true, data: inquiries[index] });
});

// GET /api/emergency-reports - List emergency UXO discovery logs
app.get('/api/emergency-reports', (req, res) => {
  const reports = readJSON(EMERGENCY_FILE);
  res.json({ success: true, count: reports.length, data: reports });
});

// POST /api/emergency-report - Rapid UXO Discovery Report
app.post('/api/emergency-report', (req, res) => {
  const { location, reporter_name, reporter_phone, description, threat_level } = req.body;

  const newReport = {
    id: 'UXO-' + Date.now().toString().slice(-6),
    type: 'emergency_report',
    location: sanitizeString(location) || 'Unspecified location',
    reporterName: sanitizeString(reporter_name) || 'Anonymous Reporter',
    reporterPhone: sanitizeString(reporter_phone) || 'Not Provided',
    description: sanitizeString(description) || 'Suspected UXO discovery',
    threatLevel: sanitizeString(threat_level) || 'High',
    status: 'Dispatched',
    reportedAt: new Date().toISOString()
  };

  const reports = readJSON(EMERGENCY_FILE);
  reports.unshift(newReport);
  writeJSON(EMERGENCY_FILE, reports);

  console.warn(`[⚠️ SIBAC EMERGENCY ALERT] Rapid UXO Discovery reported at: ${newReport.location} | Phone: ${newReport.reporterPhone}`);

  res.status(201).json({
    success: true,
    message: 'Emergency report logged. SIBAC EOD rapid response dispatched.',
    reportId: newReport.id,
    data: newReport
  });
});

// Serve Static Frontend Website Files
app.use(express.static(__dirname));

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
    console.log(`  S.I.B.A.C Operational Portal & Web Server Active`);
    console.log(`  URL: http://localhost:${PORT}`);
    console.log(`  Admin Dashboard: http://localhost:${PORT}/admin.html`);
    console.log(`=======================================================`);
  });
}

module.exports = app;
