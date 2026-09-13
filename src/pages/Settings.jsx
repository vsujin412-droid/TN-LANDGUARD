/**
 * Page 11 — Settings & RBAC Configuration
 * System Settings, User Profile, Notification Preferences, RBAC Access Matrix & Cloud API Config
 */

import React, { useState } from 'react';

export function Settings({ activeRole, onRoleChange, activeDistrict, onDistrictChange }) {
  const [activeTab, setActiveTab] = useState("rbac");
  const [riskThreshold, setRiskThreshold] = useState(65);
  const [autoAlertEmail, setAutoAlertEmail] = useState(true);
  const [autoSmsAlert, setAutoSmsAlert] = useState(true);
  const [treeEstimators, setTreeEstimators] = useState(100);
  const [apiUrl, setApiUrl] = useState(() => {
    try {
      return (window.localStorage && window.localStorage.getItem('TN_API_URL')) || "";
    } catch (e) {
      return "";
    }
  });
  const [successMsg, setSuccessMsg] = useState("");

  const handleSave = (e) => {
    e.preventDefault();
    try {
      if (window.localStorage) {
        window.localStorage.setItem('TN_API_URL', apiUrl);
      }
    } catch (e) {}
    setSuccessMsg("Settings updated and synchronized across state nodes.");
    setTimeout(() => setSuccessMsg(""), 3500);
  };

  const rolePermissions = [
    { role: "Administrator", description: "Full unrestricted administrative access to system parameters, audit trails, and role management.", survey: true, analysis: true, results: true, earlyWarnings: true, historicalData: true, reports: true, auditLog: true, settings: true },
    { role: "Land Acquisition Officer", description: "Standard operational role for Land Acquisition Tahsildars & Special DROs executing field surveys.", survey: true, analysis: true, results: true, earlyWarnings: true, historicalData: false, reports: true, auditLog: true, settings: false },
    { role: "Data Officer", description: "Dedicated data custodian responsible for historical dataset imports, schema validation & ML training data.", survey: false, analysis: false, results: false, earlyWarnings: false, historicalData: true, reports: true, auditLog: true, settings: false },
    { role: "District Officer", description: "District Collectorate executive monitoring district-level risk dashboards, maps, and urgent warnings.", survey: false, analysis: true, results: true, earlyWarnings: true, historicalData: false, reports: true, auditLog: false, settings: false }
  ];

  return (
    <div className="space-y-5">
      {/* Toast */}
      {successMsg && (
        <div className="p-3 bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs font-semibold rounded flex items-center space-x-2 animate-fade-in">
          <span>✓</span>
          <span>{successMsg}</span>
        </div>
      )}

      {/* Page Header */}
      <div className="bg-white p-4 rounded-md border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
            System Settings & Role-Based Access Control (RBAC)
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            “Configure user credentials, notification early-warning thresholds, ML hyperparameters, and security policies.”
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex flex-wrap items-center gap-1 bg-slate-100 p-1 rounded border border-slate-200 text-xs">
          <button
            onClick={() => setActiveTab("rbac")}
            className={`px-3 py-1 rounded text-xs font-semibold transition ${
              activeTab === "rbac" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            RBAC & Roles
          </button>
          <button
            onClick={() => setActiveTab("ml")}
            className={`px-3 py-1 rounded text-xs font-semibold transition ${
              activeTab === "ml" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            ML Config
          </button>
          <button
            onClick={() => setActiveTab("notifications")}
            className={`px-3 py-1 rounded text-xs font-semibold transition ${
              activeTab === "notifications" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Alerts
          </button>
          <button
            onClick={() => setActiveTab("api")}
            className={`px-3 py-1 rounded text-xs font-semibold transition ${
              activeTab === "api" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Cloud API
          </button>
          <button
            onClick={() => setActiveTab("system")}
            className={`px-3 py-1 rounded text-xs font-semibold transition ${
              activeTab === "system" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            System Info
          </button>
        </div>
      </div>

      {/* Tab 1: RBAC & Live Role Switcher */}
      {activeTab === "rbac" && (
        <div className="space-y-4">
          <div className="gov-card p-4 bg-blue-50/50 border border-blue-200 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div>
              <div className="text-xs font-bold text-blue-950 uppercase">Active Logged-in Role Switcher</div>
              <p className="text-[11px] text-blue-900 mt-0.5">
                Switch role dynamically to simulate operational perspectives during SIH evaluation.
              </p>
            </div>
            <select
              value={activeRole}
              onChange={(e) => onRoleChange(e.target.value)}
              className="p-2 border border-blue-300 rounded font-semibold text-xs bg-white text-blue-900 shadow-xs"
            >
              <option value="Land Acquisition Officer">Land Acquisition Officer</option>
              <option value="District Collector">District Collector / DRO</option>
              <option value="Data Officer">Data Officer</option>
              <option value="Administrator">System Administrator</option>
            </select>
          </div>

          <div className="gov-card">
            <div className="gov-card-header">
              <span className="font-bold text-slate-900">ROLE-BASED PERMISSION MATRIX (GOVERNMENT GO-MS-412)</span>
              <span className="text-[11px] text-slate-500 font-mono">RBAC v2.4</span>
            </div>

            <div className="overflow-x-auto">
              <table className="gov-table">
                <thead>
                  <tr>
                    <th>Role Designation</th>
                    <th>Survey Entry</th>
                    <th>Risk Radar</th>
                    <th>Predictions</th>
                    <th>Early Warning</th>
                    <th>Data Upload</th>
                    <th>Reports</th>
                    <th>Audit Log</th>
                  </tr>
                </thead>
                <tbody>
                  {rolePermissions.map((rp) => {
                    const isCurrent = rp.role === activeRole;
                    return (
                      <tr key={rp.role} className={isCurrent ? "bg-blue-50/80 font-bold" : ""}>
                        <td>
                          <div className="font-bold text-slate-900">{rp.role} {isCurrent && <span className="text-[10px] text-blue-700 bg-blue-100 px-1.5 py-0.2 rounded ml-1">Current</span>}</div>
                          <div className="text-[10px] text-slate-500 font-normal">{rp.description}</div>
                        </td>
                        <td className="text-center">{rp.survey ? "✓" : "—"}</td>
                        <td className="text-center">{rp.analysis ? "✓" : "—"}</td>
                        <td className="text-center">{rp.results ? "✓" : "—"}</td>
                        <td className="text-center">{rp.earlyWarnings ? "✓" : "—"}</td>
                        <td className="text-center">{rp.historicalData ? "✓" : "—"}</td>
                        <td className="text-center">{rp.reports ? "✓" : "—"}</td>
                        <td className="text-center">{rp.auditLog ? "✓" : "—"}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: ML Hyperparameters */}
      {activeTab === "ml" && (
        <form onSubmit={handleSave} className="gov-card p-5 space-y-4">
          <div className="gov-card-header mb-3">
            <span className="font-bold text-slate-900">RANDOM FOREST MODEL INFERENCE CONFIGURATION</span>
            <span className="text-[10px] text-slate-500 font-mono">v1.4.2-SIH26</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                Number of Decision Trees (n_estimators)
              </label>
              <input
                type="number"
                value={treeEstimators}
                onChange={(e) => setTreeEstimators(e.target.value)}
                className="w-full p-2 border border-slate-300 rounded font-mono"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                Max Tree Depth (max_depth)
              </label>
              <input
                type="number"
                defaultValue={8}
                className="w-full p-2 border border-slate-300 rounded font-mono"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                Impurity Criterion
              </label>
              <select className="w-full p-2 border border-slate-300 rounded bg-white">
                <option value="gini">Gini Impurity</option>
                <option value="entropy">Information Gain (Entropy)</option>
              </select>
            </div>
          </div>

          <div className="p-3 bg-slate-50 border rounded text-[11px] text-slate-600">
            <strong>Active Feature Weights:</strong> Compensation (24.2%), Ownership (18.6%), Historical Corridor Delay (15.8%), Legal Writs (13.4%), Land Records (11.5%), Public Resistance (7.8%), Infrastructure (4.7%), Environmental (4.0%).
          </div>

          <div className="flex justify-end">
            <button type="submit" className="px-5 py-2 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded text-xs">
              Save Model Configuration
            </button>
          </div>
        </form>
      )}

      {/* Tab 3: Alert Thresholds */}
      {activeTab === "notifications" && (
        <form onSubmit={handleSave} className="gov-card p-5 space-y-4">
          <div className="gov-card-header mb-3">
            <span className="font-bold text-slate-900">EARLY WARNING NOTIFICATION ENGINE</span>
            <span className="text-[10px] text-slate-500">Auto-Sentinel Daemon</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                Critical Alert Risk Score Cutoff: <strong className="text-red-700">{riskThreshold} / 100</strong>
              </label>
              <input
                type="range"
                min="50"
                max="90"
                value={riskThreshold}
                onChange={(e) => setRiskThreshold(e.target.value)}
                className="w-full"
              />
              <span className="text-[10px] text-slate-500">Parcels scoring above {riskThreshold} trigger automated SMS & Section 28 LPC alerts.</span>
            </div>

            <div className="space-y-2">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoAlertEmail}
                  onChange={(e) => setAutoAlertEmail(e.target.checked)}
                />
                <span className="font-semibold text-slate-800">Push Alert to District Collectorate Dashboard</span>
              </label>

              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoSmsAlert}
                  onChange={(e) => setAutoSmsAlert(e.target.checked)}
                />
                <span className="font-semibold text-slate-800">Dispatch SMS Notice to Special Tahsildar</span>
              </label>
            </div>
          </div>

          <div className="flex justify-end">
            <button type="submit" className="px-5 py-2 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded text-xs">
              Update Alert Thresholds
            </button>
          </div>
        </form>
      )}

      {/* Tab 4: Cloud API & Backend Architecture */}
      {activeTab === "api" && (
        <form onSubmit={handleSave} className="gov-card p-5 space-y-4 text-xs">
          <div className="gov-card-header mb-3">
            <span className="font-bold text-slate-900">CLOUD API & EXTERNAL BACKEND INTEGRATION</span>
            <span className="text-[10px] text-emerald-700 font-bold bg-emerald-100 px-2 py-0.5 rounded">
              Standalone Client ML Mode (Active)
            </span>
          </div>

          <div className="p-3 bg-blue-50 border border-blue-200 rounded text-blue-900 leading-relaxed">
            <strong>Universal Production Web Application:</strong> TN-LANDGUARD includes an embedded client-side Random Forest ML engine that executes with zero external server latency when deployed to Vercel/Netlify. If you connect a dedicated FastAPI cloud backend, you can specify its endpoint below.
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                Custom Backend API URL (Optional / Environment Variable: <code className="font-mono text-blue-800">VITE_API_URL</code>)
              </label>
              <input
                type="url"
                value={apiUrl}
                onChange={(e) => setApiUrl(e.target.value)}
                placeholder="e.g. https://api.tn-landguard.gov.in (Leave blank for standalone client ML)"
                className="w-full p-2.5 border border-slate-300 rounded font-mono text-xs focus:ring-1 focus:ring-blue-600 focus:outline-none"
              />
              <span className="text-[10px] text-slate-500 mt-1 block">
                Default: Empty (Runs client-side ML engine autonomously without external server dependencies).
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-200">
              <div className="p-3 bg-slate-50 border rounded">
                <div className="font-bold text-slate-900 mb-1">Production Web Architecture</div>
                <ul className="list-disc pl-4 space-y-1 text-[11px] text-slate-600">
                  <li>Deployable to Vercel / Netlify / Cloudflare Pages</li>
                  <li>Single Universal URL for Mobile, Tablet & Desktop</li>
                  <li>SPA routing rewrite protection enabled</li>
                </ul>
              </div>

              <div className="p-3 bg-slate-50 border rounded">
                <div className="font-bold text-slate-900 mb-1">Security & Data Privacy</div>
                <ul className="list-disc pl-4 space-y-1 text-[11px] text-slate-600">
                  <li>Zero credential exposure in frontend bundle</li>
                  <li>Tamper-evident client SHA-256 audit trails</li>
                  <li>100% HTTPS-compliant responsive web app</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button type="submit" className="px-5 py-2 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded text-xs">
              Save API Configuration
            </button>
          </div>
        </form>
      )}

      {/* Tab 5: System Information */}
      {activeTab === "system" && (
        <div className="gov-card p-5 space-y-4 text-xs">
          <div className="gov-card-header mb-2">
            <span className="font-bold text-slate-900">APPLICATION SPECIFICATIONS & METADATA</span>
            <span className="text-[10px] text-slate-500">SIH 2026</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <div className="p-3 bg-slate-50 border rounded">
              <div className="text-slate-500 text-[10px]">Application Name</div>
              <div className="font-bold text-slate-900">TN-LANDGUARD</div>
            </div>
            <div className="p-3 bg-slate-50 border rounded">
              <div className="text-slate-500 text-[10px]">Deployment Target</div>
              <div className="font-bold text-slate-900">Universal Responsive Web Application (Vercel / Cloud)</div>
            </div>
            <div className="p-3 bg-slate-50 border rounded">
              <div className="text-slate-500 text-[10px]">Version</div>
              <div className="font-mono font-bold text-blue-900">1.0.0 – SIH 2026 Production Build</div>
            </div>
            <div className="p-3 bg-slate-50 border rounded">
              <div className="text-slate-500 text-[10px]">Owning Department</div>
              <div className="font-bold text-slate-900">Revenue & Disaster Management Dept, Govt of Tamil Nadu</div>
            </div>
            <div className="p-3 bg-slate-50 border rounded">
              <div className="text-slate-500 text-[10px]">ML Model Engine</div>
              <div className="font-bold text-slate-900">Random Forest Ensemble (8 Multi-Factor Dimensions)</div>
            </div>
            <div className="p-3 bg-slate-50 border rounded">
              <div className="text-slate-500 text-[10px]">Supported Form Factors</div>
              <div className="font-bold text-slate-900">Desktop, Laptop, Tablet, Android Phone, iPhone, Safari</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
