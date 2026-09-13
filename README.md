# TN-LANDGUARD — Tamil Nadu Land Acquisition Risk & Delay Prediction System
### Revenue and Disaster Management Department, Government of Tamil Nadu
**Smart India Hackathon 2026 — Production Responsive Web Application**

[![Tamil Nadu Government](https://img.shields.io/badge/Government-Tamil%20Nadu-0B2545?style=flat-square)](https://www.tn.gov.in/)
[![Production Ready](https://img.shields.io/badge/Status-Production%20Ready-emerald?style=flat-square)]()
[![Platform](https://img.shields.io/badge/Platform-Universal%20Web%20App-blue?style=flat-square)]()
[![Vercel Deployable](https://img.shields.io/badge/Deployment-Vercel%20%7C%20Netlify-black?style=flat-square)]()

---

## 🌐 One Web Application — Access from Any Device

**TN-LANDGUARD is a 100% online Responsive Web Application.**

No app installation is required. Users simply open a standard HTTPS URL in any modern browser:
- 💻 **Desktop & Laptop** (Google Chrome, Microsoft Edge, Mozilla Firefox, Safari)
- 📱 **Android Smartphones** (Chrome, Firefox, Samsung Internet)
- 🍏 **iPhones & iPads** (Mobile Safari, Chrome for iOS)
- 📟 **Tablets & Touch Devices**

Example Public URL:  
👉 **`https://tn-landguard.vercel.app`**

---

## 🚀 Live Modules & Routes

All routes support clean direct URL navigation with automatic SPA routing:

| Route | Module Description |
| :--- | :--- |
| **`/`** or **`/dashboard`** | Executive Intelligence Dashboard (KPI metrics, district stats, delay trends) |
| **`/land-survey`** | 12-Factor Land Survey Entry & 5-Step ML Ingestion Pipeline |
| **`/land-profile`** | Cadastral Dossier & Legal Status Explorer |
| **`/risk-analysis`** | 8-Factor Analytical SVG Radar Chart & Risk Scanner |
| **`/results`** | Predictive Acquisition Delay Assessment & Explainable AI (XAI) Attribution |
| **`/early-warnings`** | Priority Intervention Center & Administrative Officer Dispatch |
| **`/historical-data`** | Historical Land Acquisition Repository & Drag-and-Drop Batch CSV Uploader |
| **`/map`** | Interactive Tamil Nadu GIS Cadastral Risk Overlay |
| **`/reports`** | Statutory Government Intelligence Dossier & PDF / Excel Exporter |
| **`/audit-log`** | Immutable SHA-256 Tamper-Evident Administrative Activity Trail |
| **`/settings`** | Role-Based Access Control (RBAC), Model Hyperparameters & Cloud API Config |

---

## ☁️ Deploying to Vercel (Step-by-Step Guide)

### Method 1: Deploy via GitHub (Recommended — 2 Minutes)

1. **Push your code to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "feat: TN-LANDGUARD production responsive web application"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/tn-landguard.git
   git push -u origin main
   ```

2. **Connect to Vercel**:
   - Go to [vercel.com](https://vercel.com) and log in.
   - Click **"Add New Project"** → Select **"Import Git Repository"**.
   - Choose your `tn-landguard` repository.

3. **Configure Project**:
   - **Framework Preset**: *Other* / *Static Site*
   - **Root Directory**: `./`
   - **Build Command**: `node build.js` (or leave empty; static files are pre-configured)
   - **Output Directory**: `.` (Root)

4. **Click "Deploy"**:
   - Vercel will instantly generate a public HTTPS URL (e.g. `https://tn-landguard.vercel.app`).
   - The same URL opens seamlessly on desktop, laptop, iPhone, Android, and tablets!

---

### Method 2: Deploy via Vercel CLI

```bash
# 1. Install Vercel CLI globally
npm i -g vercel

# 2. Deploy from the project root
vercel

# 3. For final production deployment
vercel --prod
```

---

## 🛠️ Local Development & Build

### Requirements
- **Python 3.8+** (for development server)
- **Node.js** (for running the standalone bundler)

### Commands

| Command | Action |
| :--- | :--- |
| `npm run build` or `python build.py` | Compiles JSX and generates production bundle `app.bundle.js` and `dist/` |
| `npm run dev` or `python server.py 8080` | Starts local development server on `http://localhost:8080` |
| `python test_system.py` | Executes automated cross-browser test suite |

---

## 🔐 Demo Credentials

To access the **Historical Data Ingestion** module:
- **Username**: `admin` (or `officer_chennai`)
- **Password**: `admin123` (or `gov123`)

---

## 🏛️ Government Design System

The visual design is aligned with official Government of Tamil Nadu administrative digital standards:
- **Primary Navy Blue**: `#0B2545` / `#07172B`
- **Government Action Blue**: `#1D4ED8`
- **State Emblem Gold**: `#C28B14` / `#FBBF24`
- **Alert Maroon / Red**: `#991B1B`
- **High-Contrast Government Typography**: Inter, Noto Sans, Noto Sans Tamil (தமிழ்நாடு அரசு)

---

## 🧠 Machine Learning Engine & Explainable AI (XAI)

- **Algorithm**: Multi-Factor Random Forest Classifier & Regressor (8 Risk Dimensions)
- **Factors Analyzed**: Compensation Disputes, Ownership Complexity, Legal Writs (Section 3G), Land Record Discrepancies, Public Resistance, Environmental Clearance, Infrastructure Conflicts, Corridor Historical Delays.
- **Explainable AI (XAI)**: SHAP / Feature Weight Attribution identifying exact root bottlenecks per survey number.
- **Autonomous Architecture**: Built-in client-side ML engine ensures 100% functionality on cloud static hosts without requiring external server infrastructure.

---

*Smart India Hackathon 2026 — Revenue and Disaster Management Department, Government of Tamil Nadu.*
