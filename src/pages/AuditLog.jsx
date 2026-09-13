/**
 * Page 10 — System Audit Log
 * System Audit & Activity Log (Immutable Security & Verification Trail)
 */

import React, { useState } from 'react';

export function AuditLog({ auditLogs, onNavigate }) {
  const [filterRole, setFilterRole] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredLogs = auditLogs.filter(log => {
    const matchesRole = filterRole === "all" || log.role.toLowerCase().includes(filterRole.toLowerCase());
    const matchesSearch = searchQuery === "" ||
      log.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.surveyNumber.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRole && matchesSearch;
  });

  return (
    <div className="space-y-5">
      {/* Page Header */}
      <div className="bg-white p-4 rounded-md border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
              System Audit & Activity Log
            </h1>
            <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded border border-emerald-300">
              Immutable Trail Active
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            “Tamper-evident administrative audit trail tracking every risk assessment, model execution, and dataset ingestion.”
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <input
            type="text"
            placeholder="Search audit trail..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="px-2.5 py-1 border border-slate-300 rounded text-xs bg-white focus:ring-1 focus:ring-blue-600 focus:outline-none"
          />

          <select
            value={filterRole}
            onChange={(e) => setFilterRole(e.target.value)}
            className="px-2.5 py-1 border border-slate-300 rounded text-xs bg-white text-slate-700"
          >
            <option value="all">All Roles</option>
            <option value="Land Acquisition">Land Acquisition Officer</option>
            <option value="Data Officer">Data Officer</option>
            <option value="District Collector">District Collector / DRO</option>
            <option value="Automated">Automated Engine</option>
          </select>
        </div>
      </div>

      {/* Audit Log Table */}
      <div className="gov-card">
        <div className="gov-card-header">
          <span className="flex items-center space-x-2 text-slate-900 font-bold">
            <svg className="w-4 h-4 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
            <span>AUDIT TRAIL RECORDS ({filteredLogs.length})</span>
          </span>
          <span className="text-[10px] text-slate-500 font-mono">SHA-256 HASH VERIFIED</span>
        </div>

        <div className="overflow-x-auto">
          <table className="gov-table">
            <thead>
              <tr>
                <th>Log ID</th>
                <th>Authorized User</th>
                <th>Role</th>
                <th>Action Performed</th>
                <th>Survey / Target</th>
                <th>Timestamp (IST)</th>
                <th>Status</th>
                <th>Terminal / Hash</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50">
                  <td className="font-mono text-slate-600 text-xs">{log.id}</td>
                  <td className="font-semibold text-slate-900">{log.user}</td>
                  <td>
                    <span className="text-[10px] font-semibold bg-slate-100 text-slate-700 px-2 py-0.5 rounded border border-slate-200">
                      {log.role}
                    </span>
                  </td>
                  <td className="font-medium text-blue-900">{log.action}</td>
                  <td className="font-mono font-bold text-slate-800">{log.surveyNumber}</td>
                  <td className="text-slate-600 font-mono text-[11px]">{log.timestamp}</td>
                  <td>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        log.status.includes("Completed") || log.status.includes("Successful") || log.status.includes("Verified")
                          ? "bg-emerald-100 text-emerald-800"
                          : log.status.includes("Dispatched")
                          ? "bg-blue-100 text-blue-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {log.status}
                    </span>
                  </td>
                  <td className="text-[10px] text-slate-500 font-mono">
                    <div>{log.hash}</div>
                    <div className="text-[9px] text-slate-400">{log.ip}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
