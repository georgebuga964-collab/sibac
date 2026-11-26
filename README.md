# Solomon Islands Battle Area Clearance (S.I.B.A.C)
> **Experts in Battle Area Clearance on World War 2 Munitions both on Land and Sea**  
> *IMAS / CEN EOD Level 1, 2, and 3 Certified Operators • Registered October 2017 • Lungga, Honiara, Solomon Islands*

---

## 1. Overview & Business Objectives
**Solomon Islands Battle Area Clearance (SIBAC)** is a specialized, registered EOD clearance enterprise based in Lungga, Honiara. SIBAC was established by veteran UXO clearance and technical operators trained by United States and Australian military personnel.

The organization's mission is to ensure civil, commercial, and governmental development proceeds safely in an environment completely free from the deadly threat of World War 2 unexploded ordnance (UXO), abandoned explosive ordnance (AXO), and chemical munitions.

This website serves as SIBAC's official digital presence, featuring:
- High-consequence **Battle Area Clearance (BAC)** capability demonstrations for Land and Sea
- Detailed technical breakdowns of why **specialized deep-scanning (up to 6m)** is strictly required over shallow (30cm) landmine detectors
- Complete **IMAS / CEN EOD Levels 1, 2, and 3** accreditation transparency
- An interactive **Feasibility & Clearance Budget Estimator**
- A 24/7 **Rapid Emergency UXO Reporting Portal** with browser GPS coordinate capture
- Dedicated **Operations Dispatch Dashboard (`admin.html`)** with persistent JSON storage

---

## 2. Website Architecture & Site Map

| Page | File | Purpose |
| :--- | :--- | :--- |
| **Home** | `index.html` | Brand introduction, trust stats (100% safety record, 6m depth, 12+ yrs experience), services overview, equipment callout, testimonials, emergency hotline banner. |
| **About Us** | `about.html` | Corporate history (Reg. Oct 2017), Vision & Mission, Core Values, Strategic Objectives, Certified Leadership team (Reinhard Alalo, Raymond Ake, Clifton Legumana, Moris Gard, Jonas Koloni, 30+ casual standby crew), and 12-point IMAS field standards. |
| **Services** | `services.html` | Comprehensive breakdown of Land Clearance (housing, roads, bridges, airfields, petroleum, utilities), Underwater Clearance (wharves, jetties, wrecks, dive reefs), Specialist Services (desktop surveys, GIS mapping, marine salvage, VIP IED sweeps), and the interactive Cost Estimator widget. |
| **Equipment & Tech** | `equipment.html` | Technical comparative analysis (Shallow 30cm General Purpose vs Deep 6m Specialized Detectors), depth diagram graphic, and SIBAC's owned inventory (Ebinger 740 Large-Loop, Magnex 120, Ebinger PIDD). |
| **Projects & Operations** | `projects.html` | Interactive filterable project portfolio with case studies (East Guadalcanal highway, Point Cruz harbor wharf piling, Henderson airfield corridor, fiber optic route, ecotourism reef clearance, and ship anchor salvage) with interactive modal dialogs. |
| **UXO Safety Guide** | `uxo-guide.html` | Community life-saving educational guide: "Recognize, Retreat, Report", identification profiles of common US and Japanese aerial bombs, artillery shells, knee mortars, grenades, depth charges, and chemical munitions. |
| **Contact & Dispatch** | `contact.html` | Dual-purpose portal: Commercial clearance inquiry form + 24/7 Rapid Emergency UXO Report Form with automatic GPS coordinate detection, interactive Solomon Islands operational map, direct hotline numbers, and email contacts. |
| **404 Warning** | `404.html` | Custom military-themed perimeter breach error page directing visitors safely back to the home perimeter. |
| **Operations Command** | `admin.html` | Internal dispatcher console to view, filter, update, and manage incoming commercial inquiries and urgent emergency reports. |

---

## 3. Technology Stack & Design System
- **HTML5 Semantic Architecture**: Accessible, structured documents with ARIA landmarks.
- **Tailwind CSS (via Modern CDN + Custom Sheet)**: High-performance utility styling tailored with a bespoke military & maritime color system:
  - Deep Tactical Navy (`#070F1E`, `#0B192C`, `#112239`)
  - Safety Amber / High-Vis Gold (`#F59E0B`, `#D97706`)
  - Detection & Maritime Cyan (`#0284C7`, `#38BDF8`)
  - Hazard Red (`#EF4444`, `#DC2626`)
  - Success Green (`#10B981`)
- **Vanilla JavaScript (`assets/js/main.js`, `assets/js/admin.js`)**: Clean, lightweight code providing mobile menus, interactive project modals, portfolio filtering, live stats counter animations, GPS coordinate detection, cost estimation algorithms, and toast notifications. Zero heavy framework lock-in.
- **Backend API (`server.js`)**: Fast Node.js / Express server handling form input sanitization, RESTful CRUD endpoints (`/api/inquiries`, `/api/emergency-report`), and file-based JSON persistence (`data/inquiries.json`, `data/emergency_reports.json`).
- **Resilience**: Client forms automatically fallback to browser `localStorage` if running in an offline static file environment (`file://` or static CDN).
- **SEO & Performance**: Open Graph metadata, Schema.org JSON-LD structured data for local emergency and engineering services, `sitemap.xml`, and `robots.txt`.

---

## 4. Installation & Local Development

### Option A: Running with Node.js & Express (Recommended for Full Backend API)
1. Verify Node.js (v18+) is installed:
   ```bash
   node -v
   ```
2. Install dependencies:
   ```bash
   npm install
   # or on Windows PowerShell if execution policies apply:
   cmd.exe /c "npm install"
   ```
3. Start the operational server:
   ```bash
   npm start
   # or
   node server.js
   ```
4. Open your browser:
   - **Public Website:** `http://localhost:3000`
   - **Operations Command Portal:** `http://localhost:3000/admin.html`
   - **API Health Check:** `http://localhost:3000/api/health`

### Option B: Running as a Pure Static Website
Because all HTML, CSS, SVG graphics, and client-side JavaScript are fully bundled and self-contained, you can also:
- Double-click `index.html` to open directly in any web browser.
- Or use any static file server:
  ```bash
  npx serve .
  # or
  python -m http.server 8080
  ```

---

## 5. Deployment Options

### Vercel / Netlify / Cloudflare Pages (Instant Zero-Config)
1. Push this directory to your GitHub or GitLab repository.
2. Link the repository to Vercel, Netlify, or Cloudflare Pages.
3. Build Settings:
   - **Build Command:** *(Leave empty)*
   - **Output Directory:** `.` (root directory)
4. Deploy! All HTML pages, assets, and styles will render with 100/100 Lighthouse performance.

### Production Linux / VPS (Ubuntu, Debian, Nginx)
To run the Node.js API with PM2 behind Nginx:
```bash
# 1. Install PM2
npm install -g pm2

# 2. Start SIBAC API daemon
pm2 start server.js --name "sibac-portal"
pm2 save
pm2 startup
```
**Sample Nginx Configuration (`/etc/nginx/sites-available/sibac`):**
```nginx
server {
    listen 80;
    server_name sibac.com.sb www.sibac.com.sb;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

## 6. How to Update Website Content

- **Updating Contact Information:**
  Edit the header and footer in `index.html`, `about.html`, `services.html`, `equipment.html`, `projects.html`, `uxo-guide.html`, and `contact.html`.
- **Adding or Updating Projects:**
  Open `projects.html` and duplicate an `<article class="project-card ...">` block. Update the data attributes (`data-title`, `data-location`, `data-equipment`, `data-munitions`, `data-outcome`) to automatically feed both the card and the interactive modal dialog.
- **Updating Leadership & Team Members:**
  Open `about.html` and edit the cards under `#team`.
- **Adding New Equipment:**
  Open `equipment.html` and update the cards in the inventory section.
- **Adding Inquiries via Code:**
  Edit `data/inquiries.json` or submit directly through the contact forms.

---

## 7. Official Contact Details
- **Company Name:** Solomon Islands Battle Area Clearance (S.I.B.A.C)
- **Headquarters:** Lungga, Honiara, Guadalcanal Province, Solomon Islands
- **24/7 EOD Hotlines:** `(+677) 7798397` / `7417013` / `7604674`
- **Official Emails:** `sibac0589@gmail.com` / `reinalalo@gmail.com`
- **Managing Director:** Reinhard Alalo (IMAS EOD Level 3)
- **Operations Manager:** Raymond Ake (IMAS EOD Level 3)
- **Information Manager (GIS):** Clifton Legumana (BA Geospatial)
