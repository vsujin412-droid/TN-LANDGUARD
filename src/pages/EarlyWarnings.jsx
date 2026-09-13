/**
 * Page 6 — Early Warning Center
 * Early Warning & Priority Intervention Center
 */

import React, { useState } from 'react';

export function EarlyWarnings({ warnings, onSelectCase, onNavigate, onUpdateWarningStatus }) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedCaseForAction, setSelectedCaseForAction] = useState(null);
  const [assignOfficerName, setAssignOfficerName] = useState("K. Ramanathan (Special Tahsildar LA)");
  const [successToast, setSuccessToast] = useState(null);

  const filteredWarnings = activeFilter === "all"
    ? warnings
    : activeFilter === "critical"
    ? warnings.filter(w => w.priority === "CRITICAL" && w.status !== "Resolved")
    : activeFilter === "high"
    ? warnings.filter(w => w.priority === "HIGH" && w.status !== "Resolved")
    : activeFilter === "resolved"
    ? warnings.filter(w => w.status === "Resolved")
    : warnings;

  const handleAssignSubmit = (e) => {
    e.preventDefault();
    if (selectedCaseForAction) {
      onUpdateWarningStatus(selectedCaseForAction.id, "Assigned", assignOfficerName);
      setSuccessToast(`Officer successfully assigned to Survey ${selectedCaseForAction.surveyNumber}.`);
      setSelectedCaseForAction(null);
      setTimeout(() => setSuccessToast(null), 3500);
    }
  };

  const handleMarkResolved = (warningId, surveyNo) => {
    onUpdateWarningStatus(warningId, "Resolved", "Resolved by LPC Committee");
    setSuccessToast(`Survey ${surveyNo} marked as RESOLVED & schedule protected.`);
    setTimeout(() => setSuccessToast(null), 3500);
  };

  return (
    <div className="space-y-5">
      {/* Toast notification */}
      {successToast && (
        <div className="fixed top-20 right-6 z-50 bg-emerald-700 text-white px-4 py-2.5 rounded shadow-lg border border-emerald-500 text-xs font-semibold flex items-center space-x-2 animate-slide-in">
          <span>✓</span>
          <span>{successToast}</span>
        </div>
      )}

      {/* Page Header */}
      <div className="bg-white p-4 rounded-md border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
              Early Warning & Priority Intervention Center
            </h1>
            <span className="bg-red-100 text-red-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase border border-red-300 animate-pulse">
              Active Intervention
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            “Proactive administrative directives to mitigate acquisition delays before statutory notification deadlines.”
          </p>
        </div>

        {/* Filter Navigation Tabs */}
        <div className="flex items-center space-x-1 bg-slate-100 p-1 rounded border border-slate-200 text-xs">
          <button
            onClick={() => setActiveFilter("all")}
            className={`px-3 py-1 rounded text-xs font-semibold transition ${
              activeFilter === "all" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            All Warnings ({warnings.length})
          </button>
          <button
            onClick={() => setActiveFilter("critical")}
            className={`px-3 py-1 rounded text-xs font-semibold transition ${
              activeFilter === "critical" ? "bg-red-600 text-white shadow-xs" : "text-red-700 hover:bg-red-50"
            }`}
          >
            Critical
          </button>
          <button
            onClick={() => setActiveFilter("high")}
            className={`px-3 py-1 rounded text-xs font-semibold transition ${
              activeFilter === "high" ? "bg-amber-600 text-white shadow-xs" : "text-amber-700 hover:bg-amber-50"
            }`}
          >
            High Risk
          </button>
          <button
            onClick={() => setActiveFilter("resolved")}
            className={`px-3 py-1 rounded text-xs font-semibold transition ${
              activeFilter === "resolved" ? "bg-emerald-600 text-white shadow-xs" : "text-emerald-700 hover:bg-emerald-50"
            }`}
          >
            Resolved
          </button>
        </div>
      </div>

      {/* Priority Warning Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredWarnings.map((warning) => {
          const isCritical = warning.priority === "CRITICAL";
          const isResolved = warning.status === "Resolved";

          return (
            <div
              key={warning.id}
              className={`gov-card p-4 border-l-6 flex flex-col justify-between space-y-3 ${
                isResolved
                  ? "border-l-emerald-600 bg-emerald-50/20"
                  : isCritical
                  ? "border-l-red-600 bg-red-50/20"
                  : "border-l-amber-500 bg-amber-50/20"
              }`}
            >
              {/* Header Info */}
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center space-x-2">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                        isResolved
                          ? "bg-emerald-600 text-white"
                          : isCritical
                          ? "bg-red-600 text-white animate-pulse"
                          : "bg-amber-500 text-white"
                      }`}
                    >
                      {warning.priority}
                    </span>
                    <span className="font-mono font-bold text-sm text-slate-900">
                      Survey {warning.surveyNumber}
                    </span>
                    <span className="text-[11px] text-slate-500">
                      ({warning.district}, {warning.taluk} Taluk)
                    </span>
                  </div>
                  <div className="text-xs font-medium text-slate-700 mt-1">
                    Project: <strong>{warning.projectName}</strong> • {warning.area}
                  </div>
                </div>

                {/* Score badge */}
                <div className="text-right">
                  <div className="text-xs font-black font-mono text-red-700">
                    Score {warning.riskScore} <span className="text-[10px] text-slate-400">/ 100</span>
                  </div>
                  <div className="text-[10px] font-bold text-slate-500">Delay: {warning.predictedDelay}</div>
                </div>
              </div>

              {/* Primary Cause & Recommended Preventive Directives */}
              <div className="p-3 bg-white rounded border border-slate-200 text-xs space-y-2">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">Primary Vulnerability Cause:</span>
                  <p className="text-slate-800 font-semibold">{warning.primaryCause}</p>
                </div>

                <div className="pt-2 border-t border-slate-100">
                  <span className="text-[10px] uppercase font-bold text-blue-900 block flex items-center space-x-1">
                    <svg className="w-3.5 h-3.5 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Recommended Administrative Action:</span>
                  </span>
                  <p className="text-slate-700 text-xs mt-0.5 leading-relaxed font-medium bg-blue-50/50 p-2 rounded border border-blue-100">
                    “{warning.recommendedAction}”
                  </p>
                </div>
              </div>

              {/* Status & Action Buttons Bar */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
                <div className="text-[11px] text-slate-600">
                  Status: <strong className={isResolved ? "text-emerald-700" : "text-amber-800"}>{warning.status}</strong>
                  {warning.assignedOfficer && warning.assignedOfficer !== "Unassigned" && (
                    <span className="text-slate-500 ml-1">({warning.assignedOfficer})</span>
                  )}
                </div>

                <div className="flex items-center space-x-2 w-full sm:w-auto justify-end">
                  <button
                    onClick={() => {
                      onSelectCase(warning.surveyNumber);
                      onNavigate("land-profile");
                    }}
                    className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold rounded text-[11px] border border-slate-300 transition"
                  >
                    VIEW CASE
                  </button>

                  {!isResolved && (
                    <>
                      <button
                        onClick={() => setSelectedCaseForAction(warning)}
                        className="px-2.5 py-1 bg-blue-700 hover:bg-blue-800 text-white font-semibold rounded text-[11px] transition"
                      >
                        ASSIGN OFFICER
                      </button>

                      <button
                        onClick={() => handleMarkResolved(warning.id, warning.surveyNumber)}
                        className="px-2.5 py-1 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded text-[11px] transition"
                      >
                        MARK RESOLVED
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recommended Government Preventive Action SOP Matrix */}
      <div className="gov-card">
        <div className="gov-card-header bg-slate-100">
          <span className="flex items-center space-x-2 text-slate-900 font-bold">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-700"></span>
            <span>STANDARD GOVERNMENT PREVENTIVE INTERVENTION PROTOCOLS (SOP)</span>
          </span>
          <span className="text-[11px] text-slate-500 font-mono">TN-LA-DIRECTIVE-2026</span>
        </div>

        <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
          <div className="p-3 bg-slate-50 border rounded space-y-1">
            <strong className="text-blue-900 block font-bold">Ownership Complexity</strong>
            <p className="text-slate-600 text-[11px]">
              “Verify ownership records and initiate early stakeholder identification.”
            </p>
          </div>

          <div className="p-3 bg-slate-50 border rounded space-y-1">
            <strong className="text-blue-900 block font-bold">Legal Dispute</strong>
            <p className="text-slate-600 text-[11px]">
              “Conduct legal verification and review pending cases.”
            </p>
          </div>

          <div className="p-3 bg-slate-50 border rounded space-y-1">
            <strong className="text-blue-900 block font-bold">Compensation Risk</strong>
            <p className="text-slate-600 text-[11px]">
              “Review compensation assessment and identify unresolved claims.”
            </p>
          </div>

          <div className="p-3 bg-slate-50 border rounded space-y-1">
            <strong className="text-blue-900 block font-bold">Land Record Issue</strong>
            <p className="text-slate-600 text-[11px]">
              “Verify revenue records and resolve discrepancies before acquisition.”
            </p>
          </div>

          <div className="p-3 bg-slate-50 border rounded space-y-1">
            <strong className="text-blue-900 block font-bold">Public Resistance</strong>
            <p className="text-slate-600 text-[11px]">
              “Conduct preliminary stakeholder consultation.”
            </p>
          </div>

          <div className="p-3 bg-slate-50 border rounded space-y-1">
            <strong className="text-blue-900 block font-bold">Environmental Risk</strong>
            <p className="text-slate-600 text-[11px]">
              “Conduct environmental clearance assessment.”
            </p>
          </div>
        </div>
      </div>

      {/* Assign Officer Modal */}
      {selectedCaseForAction && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded max-w-md w-full p-5 shadow-2xl border border-slate-300 space-y-4 text-xs">
            <div className="flex items-center justify-between border-b pb-2">
              <h3 className="font-bold text-slate-900 text-sm">
                Assign Special Acquisition Officer
              </h3>
              <button
                onClick={() => setSelectedCaseForAction(null)}
                className="text-slate-400 hover:text-slate-800"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3">
              <div className="p-2 bg-slate-50 rounded border text-slate-700">
                <div>Survey: <strong>{selectedCaseForAction.surveyNumber}</strong> ({selectedCaseForAction.district})</div>
                <div>Risk: <strong className="text-red-700">{selectedCaseForAction.priority}</strong> (Delay: {selectedCaseForAction.predictedDelay})</div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Designated Officer:
                </label>
                <select
                  value={assignOfficerName}
                  onChange={(e) => setAssignOfficerName(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded text-xs bg-white font-medium focus:ring-1 focus:ring-blue-600"
                >
                  <option value="K. Ramanathan (Special Tahsildar LA)">K. Ramanathan (Special Tahsildar LA - Ambattur)</option>
                  <option value="P. Soundararajan (District Revenue Officer)">P. Soundararajan (District Revenue Officer)</option>
                  <option value="A. Meenakshi Sundaram (Special DRO)">A. Meenakshi Sundaram (Special DRO - Highways)</option>
                  <option value="R. Vignesh (Zonal Deputy Tahsildar)">R. Vignesh (Zonal Deputy Tahsildar)</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Priority Directive Mandate:
                </label>
                <textarea
                  defaultValue={selectedCaseForAction.recommendedAction}
                  rows="3"
                  className="w-full p-2 border border-slate-300 rounded text-xs text-slate-800 focus:ring-1 focus:ring-blue-600"
                ></textarea>
              </div>
            </div>

            <div className="flex justify-end space-x-2 pt-2 border-t">
              <button
                type="button"
                onClick={() => setSelectedCaseForAction(null)}
                className="px-3 py-1.5 border border-slate-300 rounded text-slate-700 font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleAssignSubmit}
                className="px-4 py-1.5 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded"
              >
                Confirm Dispatch
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
