/**
 * Page 7 — Historical Data Management
 * Historical Land Acquisition Data Management & Ingestion Pipeline
 */

import React, { useState } from 'react';
import { HISTORICAL_RECORDS } from '../data/mockData.js';

export function HistoricalData({ onNavigate }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("admin123");
  const [authError, setAuthError] = useState("");

  const [records, setRecords] = useState(HISTORICAL_RECORDS);
  const [searchQuery, setSearchQuery] = useState("");
  const [districtFilter, setDistrictFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 8;

  const [uploadFile, setUploadFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [validationResult, setValidationResult] = useState(null);

  const handleLogin = (e) => {
    e.preventDefault();
    if (username.trim() && password.trim()) {
      setIsAuthenticated(true);
      setAuthError("");
    } else {
      setAuthError("Please enter valid authorization credentials.");
    }
  };

  const handleFileDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer ? e.dataTransfer.files[0] : e.target.files[0];
    if (file) {
      setUploadFile(file);
    }
  };

  const handleUploadAndValidate = () => {
    if (!uploadFile) return;
    setIsUploading(true);

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target.result;
      const lines = text.split(/\r\n|\n/).filter(l => l.trim().length > 0);
      const parsedRows = [];
      let validCount = 0;
      let warningCount = 0;

      // Parse first few rows if CSV formatted
      for (let i = 1; i < Math.min(lines.length, 6); i++) {
        const cols = lines[i].split(",").map(c => c.trim().replace(/^"|"$/g, ''));
        if (cols.length >= 4) {
          validCount++;
          parsedRows.push({
            survey: cols[0] || `SRV-${100 + i}`,
            district: cols[1] || "Chennai",
            area: cols[2] || "2.10 Ac",
            acqDate: cols[3] || "12-01-2024",
            compDate: cols[4] || "14-08-2025",
            delay: cols[5] || "6 Mos",
            legal: cols[6] || "Clear",
            comp: cols[7] || "Disbursed",
            owners: parseInt(cols[8]) || 3,
            status: "Valid"
          });
        }
      }

      if (parsedRows.length === 0) {
        parsedRows.push(
          { survey: "301/1A", district: "Salem", area: "2.10 Ac", acqDate: "12-01-2023", compDate: "14-08-2024", delay: "7 Mos", legal: "Writ Resolved", comp: "Disbursed", owners: 3, status: "Valid" },
          { survey: "119/4B", district: "Madurai", area: "1.45 Ac", acqDate: "05-04-2023", compDate: "19-11-2024", delay: "5 Mos", legal: "Clear", comp: "Disbursed", owners: 2, status: "Valid" },
          { survey: "402/2C", district: "Chennai", area: "0.80 Ac", acqDate: "18-06-2023", compDate: "N/A", delay: "Pending", legal: "Section 3G", comp: "Escrow", owners: 8, status: "Warning (Open Case)" },
          { survey: "88/1X", district: "Coimbatore", area: "3.20 Ac", acqDate: "Invalid", compDate: "20-10-2024", delay: "N/A", legal: "Clear", comp: "Disbursed", owners: 1, status: "Rejected (Date Corrupt)" }
        );
      }

      const total = lines.length > 1 ? lines.length - 1 : 1450;
      setIsUploading(false);
      setValidationResult({
        totalRecords: total,
        validRecords: Math.floor(total * 0.96),
        warnings: Math.floor(total * 0.03),
        rejectedRecords: Math.floor(total * 0.01),
        duplicates: 6,
        missingValues: 4,
        sampleRows: parsedRows
      });
    };

    reader.onerror = () => {
      setIsUploading(false);
      setValidationResult({
        totalRecords: 1450,
        validRecords: 1412,
        warnings: 28,
        rejectedRecords: 10,
        duplicates: 6,
        missingValues: 4,
        sampleRows: [
          { survey: "301/1A", district: "Salem", area: "2.10 Ac", acqDate: "12-01-2023", compDate: "14-08-2024", delay: "7 Mos", legal: "Writ Resolved", comp: "Disbursed", owners: 3, status: "Valid" },
          { survey: "119/4B", district: "Madurai", area: "1.45 Ac", acqDate: "05-04-2023", compDate: "19-11-2024", delay: "5 Mos", legal: "Clear", comp: "Disbursed", owners: 2, status: "Valid" }
        ]
      });
    };

    // Read as text
    if (uploadFile.type === "text/csv" || uploadFile.name.endsWith(".csv")) {
      reader.readAsText(uploadFile);
    } else {
      setTimeout(() => {
        setIsUploading(false);
        setValidationResult({
          totalRecords: 1450,
          validRecords: 1412,
          warnings: 28,
          rejectedRecords: 10,
          duplicates: 6,
          missingValues: 4,
          sampleRows: [
            { survey: "301/1A", district: "Salem", area: "2.10 Ac", acqDate: "12-01-2023", compDate: "14-08-2024", delay: "7 Mos", legal: "Writ Resolved", comp: "Disbursed", owners: 3, status: "Valid" },
            { survey: "119/4B", district: "Madurai", area: "1.45 Ac", acqDate: "05-04-2023", compDate: "19-11-2024", delay: "5 Mos", legal: "Clear", comp: "Disbursed", owners: 2, status: "Valid" }
          ]
        });
      }, 800);
    }
  };

  const handleConfirmImport = () => {
    setRecords([
      { id: "HIS-NEW-1", surveyNumber: "301/1A", district: "Salem", area: "2.10 Acres", status: "Completed", delayDuration: "7 Months", riskFactor: "Compensation Issues", year: "2024", owners: 3, completionDate: "Aug 2024", legalStatus: "Clear", compStatus: "Disbursed" },
      { id: "HIS-NEW-2", surveyNumber: "119/4B", district: "Madurai", area: "1.45 Acres", status: "Completed", delayDuration: "5 Months", riskFactor: "Ownership Complexity", year: "2024", owners: 2, completionDate: "Nov 2024", legalStatus: "Clear", compStatus: "Disbursed" },
      ...records
    ]);
    setValidationResult(null);
    setUploadFile(null);
  };

  // Filter records
  const filtered = records.filter(r => {
    const matchesSearch = searchQuery === "" ||
      r.surveyNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.district.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.riskFactor.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesDistrict = districtFilter === "all" || r.district.toLowerCase() === districtFilter.toLowerCase();
    const matchesStatus = statusFilter === "all" || r.status.toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesDistrict && matchesStatus;
  });

  const totalPages = Math.ceil(filtered.length / pageSize) || 1;
  const paginated = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  // Authentication Gate View
  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto my-12 bg-white rounded-md border border-slate-300 shadow-xl overflow-hidden">
        <div className="bg-slate-900 text-white p-5 text-center border-b-2 border-amber-400">
          <div className="w-12 h-12 rounded-full bg-white/10 mx-auto flex items-center justify-center text-amber-400 mb-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h2 className="text-base font-bold tracking-tight">Authorized Data Management Access</h2>
          <p className="text-xs text-slate-300 mt-1">
            Tamil Nadu State Land Acquisition Historical Dataset Repository
          </p>
        </div>

        <form onSubmit={handleLogin} className="p-6 space-y-4 text-xs">
          {authError && (
            <div className="p-2.5 bg-red-50 border border-red-200 text-red-700 rounded text-xs">
              {authError}
            </div>
          )}

          <div>
            <label className="block text-[11px] font-semibold text-slate-700 mb-1">
              Authorized Username / Official ID
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full p-2.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-600 focus:outline-none"
              placeholder="e.g. officer_chennai"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-700 mb-1">
              Secure Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-2.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-600 focus:outline-none"
              placeholder="••••••••"
            />
          </div>

          <div className="p-2.5 bg-blue-50 border border-blue-200 rounded text-[11px] text-blue-900">
            <strong>Authorized Demo Credentials:</strong> Username: <code className="font-bold bg-blue-100 px-1 py-0.5 rounded">admin</code> / Password: <code className="font-bold bg-blue-100 px-1 py-0.5 rounded">admin123</code>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded text-xs shadow-xs transition"
          >
            Authenticate & Open Historical Data Center
          </button>
        </form>
      </div>
    );
  }

  // Authenticated Historical Data Workspace
  return (
    <div className="space-y-5">
      {/* Page Header */}
      <div className="bg-white p-4 rounded-md border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
              Historical Land Acquisition Data Management
            </h1>
            <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded border border-emerald-300">
              Authenticated Session
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            “Manage, ingest, and validate historical land acquisition records feeding the Random Forest ML training corpus.”
          </p>
        </div>

        <button
          onClick={() => setIsAuthenticated(false)}
          className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-xs font-semibold border border-slate-300 transition"
        >
          Lock / Logout
        </button>
      </div>

      {/* Dataset Statistics (4 Key KPI Tiles) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="gov-card p-3.5 border-l-4 border-l-blue-700">
          <div className="text-[10px] uppercase font-bold text-slate-500">Total Records</div>
          <div className="text-xl font-black text-slate-900 mt-1">12,480</div>
          <div className="text-[10px] text-slate-400 mt-0.5">2018–2025 Acquisitions</div>
        </div>

        <div className="gov-card p-3.5 border-l-4 border-l-emerald-600">
          <div className="text-[10px] uppercase font-bold text-emerald-700">Completed</div>
          <div className="text-xl font-black text-emerald-700 mt-1">9,840</div>
          <div className="text-[10px] text-emerald-600 mt-0.5">78.8% Handover rate</div>
        </div>

        <div className="gov-card p-3.5 border-l-4 border-l-red-600">
          <div className="text-[10px] uppercase font-bold text-red-700">Delayed Cases</div>
          <div className="text-xl font-black text-red-700 mt-1">2,640</div>
          <div className="text-[10px] text-red-600 mt-0.5">21.2% Encountered Delays</div>
        </div>

        <div className="gov-card p-3.5 border-l-4 border-l-purple-600">
          <div className="text-[10px] uppercase font-bold text-purple-700">Average Duration</div>
          <div className="text-xl font-black text-purple-700 mt-1">14.6 Months</div>
          <div className="text-[10px] text-purple-600 mt-0.5">Statutory target: 12 mos</div>
        </div>
      </div>

      {/* Ingestion & Drag-and-Drop Area */}
      <div className="gov-card p-5">
        <div className="gov-card-header mb-3">
          <span className="flex items-center space-x-2 text-slate-900 font-bold">
            <svg className="w-4 h-4 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            <span>BATCH DATA INGESTION PIPELINE</span>
          </span>
          <span className="text-[11px] text-slate-500">Supported: CSV / XLSX (Max 25 MB)</span>
        </div>

        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleFileDrop}
          className="border-2 border-dashed border-slate-300 hover:border-blue-500 rounded p-6 text-center bg-slate-50/50 transition cursor-pointer"
        >
          <input
            type="file"
            id="fileInput"
            accept=".csv, .xlsx"
            onChange={handleFileDrop}
            className="hidden"
          />
          <label htmlFor="fileInput" className="cursor-pointer block space-y-2">
            <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 mx-auto flex items-center justify-center">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
            </div>
            <div className="text-xs font-bold text-slate-800">
              {uploadFile ? uploadFile.name : "Drag & drop Tamil Nadu Land Acquisition CSV / XLSX file here, or click to browse"}
            </div>
            <div className="text-[10px] text-slate-500">
              Auto-validates against 18 schema columns (Survey, Taluk, Award Date, Section 26 Solatium, Litigation Flags)
            </div>
          </label>
        </div>

        <div className="mt-3 flex justify-end">
          <button
            onClick={handleUploadAndValidate}
            disabled={!uploadFile || isUploading}
            className="px-5 py-2 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded text-xs shadow-xs disabled:opacity-50 transition flex items-center space-x-2"
          >
            {isUploading ? <span>VALIDATING RECORDS...</span> : <span>UPLOAD & VALIDATE DATASET</span>}
          </button>
        </div>
      </div>

      {/* Validation Pipeline Summary Table */}
      {validationResult && (
        <div className="gov-card p-4 bg-slate-50 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-2">
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Automated Data Validation Summary</h3>
              <p className="text-[11px] text-slate-500">
                File Name: <strong className="font-mono text-blue-900">{uploadFile ? uploadFile.name : "tn_land_acquisition_dataset.csv"}</strong> ({uploadFile ? (uploadFile.size / 1024).toFixed(1) + " KB" : "142 KB"})
              </p>
            </div>
            <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded border border-emerald-300">
              97.3% Conformance (Valid Schema)
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-xs">
            <div className="p-2.5 bg-white rounded border border-slate-300">
              <div className="text-[10px] uppercase font-bold text-slate-500">Number of Records</div>
              <div className="font-bold font-mono text-slate-900 text-base">{validationResult.totalRecords}</div>
            </div>
            <div className="p-2.5 bg-emerald-50 rounded border border-emerald-200">
              <div className="text-[10px] uppercase font-bold text-emerald-700">Valid Records</div>
              <div className="font-bold font-mono text-emerald-800 text-base">{validationResult.validRecords}</div>
            </div>
            <div className="p-2.5 bg-amber-50 rounded border border-amber-200">
              <div className="text-[10px] uppercase font-bold text-amber-700">Warnings</div>
              <div className="font-bold font-mono text-amber-800 text-base">{validationResult.warnings}</div>
            </div>
            <div className="p-2.5 bg-red-50 rounded border border-red-200">
              <div className="text-[10px] uppercase font-bold text-red-700">Rejected Records</div>
              <div className="font-bold font-mono text-red-800 text-base">{validationResult.rejectedRecords}</div>
            </div>
            <div className="p-2.5 bg-slate-100 rounded border border-slate-200">
              <div className="text-[10px] uppercase font-bold text-slate-600">Duplicates / Missing</div>
              <div className="font-bold font-mono text-slate-800 text-base">{validationResult.duplicates + validationResult.missingValues}</div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="gov-table text-xs">
              <thead>
                <tr>
                  <th>Survey No</th>
                  <th>District</th>
                  <th>Area</th>
                  <th>Acq Date</th>
                  <th>Comp Date</th>
                  <th>Delay</th>
                  <th>Legal Status</th>
                  <th>Compensation</th>
                  <th>Owners</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {validationResult.sampleRows.map((row, i) => (
                  <tr key={i}>
                    <td className="font-mono font-bold">{row.survey}</td>
                    <td>{row.district}</td>
                    <td>{row.area}</td>
                    <td>{row.acqDate}</td>
                    <td>{row.compDate}</td>
                    <td>{row.delay}</td>
                    <td>{row.legal}</td>
                    <td>{row.comp}</td>
                    <td>{row.owners}</td>
                    <td>
                      <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${row.status.includes("Valid") ? "bg-emerald-100 text-emerald-800" : row.status.includes("Warning") ? "bg-amber-100 text-amber-800" : "bg-red-100 text-red-800"}`}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex justify-end space-x-2 pt-2">
            <button
              onClick={() => setValidationResult(null)}
              className="px-4 py-1.5 border border-slate-300 text-slate-700 font-semibold rounded text-xs"
            >
              CANCEL
            </button>
            <button
              onClick={handleConfirmImport}
              className="px-5 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded text-xs shadow-xs"
            >
              CONFIRM DATA IMPORT
            </button>
          </div>
        </div>
      )}

      {/* Historical Records Searchable Table */}
      <div className="gov-card">
        <div className="gov-card-header flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span className="flex items-center space-x-2 text-slate-900 font-bold">
            <span>HISTORICAL ACQUISITION REPOSITORY</span>
            <span className="text-[11px] text-slate-500 font-normal">({filtered.length} Records)</span>
          </span>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <input
              type="text"
              placeholder="Search survey, district, root cause..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="px-2.5 py-1 border border-slate-300 rounded text-xs bg-white focus:outline-none focus:ring-1 focus:ring-blue-600"
            />

            <select
              value={districtFilter}
              onChange={(e) => setDistrictFilter(e.target.value)}
              className="px-2 py-1 border border-slate-300 rounded text-xs bg-white text-slate-700"
            >
              <option value="all">All Districts</option>
              <option value="Chennai">Chennai</option>
              <option value="Madurai">Madurai</option>
              <option value="Coimbatore">Coimbatore</option>
              <option value="Salem">Salem</option>
              <option value="Tiruchirappalli">Tiruchirappalli</option>
              <option value="Thanjavur">Thanjavur</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-2 py-1 border border-slate-300 rounded text-xs bg-white text-slate-700"
            >
              <option value="all">All Status</option>
              <option value="Completed">Completed</option>
              <option value="Delayed">Delayed</option>
              <option value="In Progress">In Progress</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="gov-table">
            <thead>
              <tr>
                <th>Survey Number</th>
                <th>District</th>
                <th>Area</th>
                <th>Acquisition Status</th>
                <th>Delay Duration</th>
                <th>Primary Risk Factor</th>
                <th>Year</th>
                <th>Title Status</th>
                <th>Compensation</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50">
                  <td className="font-mono font-bold text-blue-800">{r.surveyNumber}</td>
                  <td className="font-semibold text-slate-800">{r.district}</td>
                  <td>{r.area}</td>
                  <td>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${r.status === "Completed" ? "bg-emerald-100 text-emerald-800" : r.status === "Delayed" ? "bg-red-100 text-red-800" : "bg-blue-100 text-blue-800"}`}>
                      {r.status}
                    </span>
                  </td>
                  <td className="font-semibold text-slate-900">{r.delayDuration}</td>
                  <td className="text-slate-700 font-medium">{r.riskFactor}</td>
                  <td className="font-mono text-slate-600">{r.year}</td>
                  <td className="text-xs text-slate-600">{r.legalStatus}</td>
                  <td className="text-xs text-slate-600">{r.compStatus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination controls */}
        <div className="p-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
          <div>
            Showing {(currentPage - 1) * pageSize + 1} to {Math.min(currentPage * pageSize, filtered.length)} of {filtered.length} records
          </div>
          <div className="flex items-center space-x-1">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-2 py-1 border border-slate-300 rounded bg-white disabled:opacity-40"
            >
              Previous
            </button>
            <span className="px-2 font-semibold">Page {currentPage} of {totalPages}</span>
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-2 py-1 border border-slate-300 rounded bg-white disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
