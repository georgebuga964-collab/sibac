/**
 * SIBAC Automated Quality & Functionality Verification Suite
 */

const fs = require('fs');
const path = require('path');
const http = require('http');

console.log('--- STARTING SIBAC WEBSITE VALIDATION SUITE ---');

let passCount = 0;
let failCount = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`[PASS] ${message}`);
    passCount++;
  } else {
    console.error(`[FAIL] ${message}`);
    failCount++;
  }
}

// 1. Verify Core HTML Files
const requiredFiles = [
  'index.html',
  'about.html',
  'services.html',
  'equipment.html',
  'projects.html',
  'uxo-guide.html',
  'contact.html',
  '404.html',
  'admin.html',
  'package.json',
  'server.js',
  'README.md',
  'sitemap.xml',
  'robots.txt',
  '.env.example'
];

requiredFiles.forEach(file => {
  const fullPath = path.join(__dirname, file);
  assert(fs.existsSync(fullPath), `File exists: ${file}`);
});

// 2. Verify Asset Files
const assetFiles = [
  'assets/css/styles.css',
  'assets/js/main.js',
  'assets/js/admin.js',
  'assets/images/logo.svg',
  'assets/images/logo-icon.svg',
  'assets/images/depth-diagram.svg',
  'assets/images/sibac-field-operation-1.jpg',
  'assets/images/sibac-field-operation-2.jpg',
  'data/inquiries.json',
  'data/emergency_reports.json'
];

assetFiles.forEach(file => {
  const fullPath = path.join(__dirname, file);
  assert(fs.existsSync(fullPath), `Asset exists: ${file}`);
});

// 3. Inspect HTML Content & Internal Links
const htmlFiles = [
  'index.html',
  'about.html',
  'services.html',
  'equipment.html',
  'projects.html',
  'uxo-guide.html',
  'contact.html'
];

htmlFiles.forEach(file => {
  const content = fs.readFileSync(path.join(__dirname, file), 'utf8');
  assert(content.includes('<!DOCTYPE html>'), `${file} has valid HTML5 doctype`);
  assert(content.includes('<title>'), `${file} has title tag`);
  assert(content.includes('viewport'), `${file} has mobile-responsive viewport meta`);
  assert(content.includes('Solomon Islands Battle Area Clearance'), `${file} references SIBAC brand`);
  assert(content.includes('assets/css/styles.css'), `${file} links custom stylesheet`);
  assert(content.includes('assets/js/main.js'), `${file} links main JS file`);
  assert(content.includes('7798397'), `${file} displays primary hotline`);
  assert(content.includes('sibac0589@gmail.com'), `${file} displays official email`);
});

// 4. Test Server & API Endpoints
async function testServer() {
  const app = require('./server.js');
  const server = app.listen(3456);

  // Wait 200ms for server to bind
  await new Promise(r => setTimeout(r, 200));

  function request(method, pathUrl, postData) {
    return new Promise((resolve, reject) => {
      const options = {
        hostname: 'localhost',
        port: 3456,
        path: pathUrl,
        method: method,
        headers: {}
      };

      if (postData) {
        options.headers['Content-Type'] = 'application/json';
        options.headers['Content-Length'] = Buffer.byteLength(postData);
      }

      const req = http.request(options, (res) => {
        let body = '';
        res.on('data', chunk => body += chunk);
        res.on('end', () => resolve({ status: res.statusCode, body }));
      });

      req.on('error', reject);
      if (postData) req.write(postData);
      req.end();
    });
  }

  try {
    // Test Health
    const health = await request('GET', '/api/health');
    assert(health.status === 200, 'GET /api/health returns 200');
    assert(health.body.includes('online'), 'API health status is online');

    // Test Inquiries GET
    const inqGet = await request('GET', '/api/inquiries');
    assert(inqGet.status === 200, 'GET /api/inquiries returns 200');

    // Test Inquiries POST
    const newInqPayload = JSON.stringify({
      name: 'Automated Test Client',
      email: 'test@example.com',
      phone: '+677 7799999',
      service: 'Land UXO Clearance',
      location: 'Honiara Test Plot',
      message: 'Automated test inquiry for SIBAC verification suite.'
    });
    const inqPost = await request('POST', '/api/inquiries', newInqPayload);
    assert(inqPost.status === 201, 'POST /api/inquiries returns 201 Created');
    assert(inqPost.body.includes('Automated Test Client'), 'New inquiry reflected in response');

    // Test Emergency Reports GET
    const emergGet = await request('GET', '/api/emergency-reports');
    assert(emergGet.status === 200, 'GET /api/emergency-reports returns 200');

    // Test Emergency Reports POST
    const emergPayload = JSON.stringify({
      location: 'LAT -9.4288, LNG 159.9880, Test Field',
      reporter_name: 'Test Reporter',
      reporter_phone: '7788112',
      description: 'Found suspected mortar casing during test drill.',
      threat_level: 'High'
    });
    const emergPost = await request('POST', '/api/emergency-report', emergPayload);
    assert(emergPost.status === 201, 'POST /api/emergency-report returns 201 Created');
    assert(emergPost.body.includes('Test Field'), 'Emergency report reflected in response');

    // Test Static HTML route
    const indexRes = await request('GET', '/');
    assert(indexRes.status === 200, 'GET / returns 200 OK');
    assert(indexRes.body.includes('S.I.B.A.C'), 'Index HTML serves correctly');

    const aboutRes = await request('GET', '/about.html');
    assert(aboutRes.status === 200, 'GET /about.html returns 200 OK');
    assert(aboutRes.body.includes('Reinhard Alalo'), 'About page includes founder profile');

    const equipRes = await request('GET', '/equipment.html');
    assert(equipRes.status === 200, 'GET /equipment.html returns 200 OK');
    assert(equipRes.body.includes('Ebinger 740'), 'Equipment page includes Ebinger 740');

    const adminRes = await request('GET', '/admin.html');
    assert(adminRes.status === 200, 'GET /admin.html returns 200 OK');

    // Test 404 Handler
    const notFoundRes = await request('GET', '/non-existent-sector');
    assert(notFoundRes.status === 404, 'GET /non-existent-sector returns 404');
    assert(notFoundRes.body.includes('UNCLEARED SECTOR'), 'Custom 404 page returned');

    console.log(`\n--- TEST SUITE COMPLETE: ${passCount} Passed, ${failCount} Failed ---`);
    server.close(() => {
      process.exit(failCount > 0 ? 1 : 0);
    });
  } catch (err) {
    console.error('Server test error:', err);
    server.close(() => process.exit(1));
  }
}

testServer();
