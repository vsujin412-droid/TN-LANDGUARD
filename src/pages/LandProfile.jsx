/**
 * Page 3 — Land Profile
 * Comprehensive Land Profile Explorer
 */

import React, { useState } from 'react';
import { DETAILED_LAND_PROFILES } from '../data/mockData.js';

export function LandProfile({ selectedSurvey, onSelectSurvey, onNavigate }) {
  const profile = DETAILED_LAND_PROFILES[selectedSurvey] || DETAILED_LAND_PROFILES["123/4A"];
  const [activeTab, setActiveTab] = useState("all");

  return (
    <div className="space-y-5">
      {/* Page Header */}
      <div className="bg-white p-4 rounded-md border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded bg-blue-700 text-white font-mono font-bold flex items-center justify-center text-sm shadow-xs">
            {profile.surveyNumber}
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                Cadastral Land Profile & Ownership Dossier
              </h1>
              <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                G.O. Notified
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Location: <strong>{profile.location}</strong> • Area: <strong>{profile.area}</strong>
            </p>
          </div>
        </div>

        {/* Survey Switcher and Quick Actions */}
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1 text-xs">
            <span className="text-slate-500 text-[11px] hidden sm:inline">Select Survey:</span>
            <select
              value={selectedSurvey}
              onChange={(e) => onSelectSurvey(e.target.value)}
              className="text-xs border border-slate-300 rounded px-2 py-1 font-mono font-bold bg-white text-blue-900"
            >
              <option value="123/4A">Survey 123/4A (Chennai)</option>
              <option value="87/2B">Survey 87/2B (Madurai)</option>
              <option value="45/6C">Survey 45/6C (Coimbatore)</option>
            </select>
          </div>

          <button
            onClick={() => onNavigate("risk-analysis")}
            className="px-3 py-1.5 bg-blue-700 hover:bg-blue-800 text-white rounded text-xs font-semibold shadow-xs flex items-center space-x-1.5 transition"
          >
            <svg className="w-4 h-4 text-amber-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
            </svg>
            <span>View Risk Radar</span>
          </button>
        </div>
      </div>

      {/* Quick Summary Header Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="gov-card p-3 border-l-4 border-l-blue-700">
          <div className="text-[10px] uppercase font-semibold text-slate-500">Classification</div>
          <div className="text-xs font-bold text-slate-900 mt-0.5">{profile.landType}</div>
          <div className="text-[10px] text-slate-500 mt-1">Patta: {profile.pattaNumber}</div>
        </div>

        <div className="gov-card p-3 border-l-4 border-l-amber-600">
          <div className="text-[10px] uppercase font-semibold text-amber-700">Estimated Compensation</div>
          <div className="text-xs font-bold text-slate-900 mt-0.5">{profile.compensation.estimatedCompensation.split("(")[0]}</div>
          <div className="text-[10px] text-amber-700 mt-1">Guideline: {profile.guidelineValue}</div>
        </div>

        <div className="gov-card p-3 border-l-4 border-l-red-600">
          <div className="text-[10px] uppercase font-semibold text-red-700">Current Delay Risk</div>
          <div className="text-xs font-bold text-red-700 mt-0.5">
            {profile.riskSummary.level} ({profile.riskSummary.score}/100)
          </div>
          <div className="text-[10px] text-red-600 mt-1 font-semibold">{profile.riskSummary.predictedDelay}</div>
        </div>

        <div className="gov-card p-3 border-l-4 border-l-emerald-600">
          <div className="text-[10px] uppercase font-semibold text-emerald-700">Acquiring Agency</div>
          <div className="text-xs font-bold text-slate-900 mt-0.5 truncate" title={profile.acquiringAgency}>
            {profile.acquiringAgency}
          </div>
          <div className="text-[10px] text-slate-500 mt-1 truncate" title={profile.acquisitionGO}>
            {profile.acquisitionGO}
          </div>
        </div>
      </div>

      {/* Detailed Dossier Grid (6 Government Sections) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Section 1: Land Details */}
        <div className="gov-card">
          <div className="gov-card-header">
            <span className="flex items-center space-x-2 text-slate-900">
              <span className="w-2 h-2 rounded-full bg-blue-700"></span>
              <span>1. LAND DETAILS</span>
            </span>
            <span className="text-[10px] text-slate-500 font-mono">TN-REV-D1</span>
          </div>
          <div className="p-4 space-y-2 text-xs">
            <div className="grid grid-cols-2 gap-2 border-b border-slate-100 pb-2">
              <span className="text-slate-500">Survey Number / Sub-Div:</span>
              <span className="font-mono font-bold text-slate-900">{profile.surveyNumber} (Sub-Div {profile.subDivision})</span>
            </div>
            <div className="grid grid-cols-2 gap-2 border-b border-slate-100 pb-2">
              <span className="text-slate-500">Total Area:</span>
              <span className="font-semibold text-slate-900">{profile.area}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 border-b border-slate-100 pb-2">
              <span className="text-slate-500">Land Type Classification:</span>
              <span className="font-semibold text-slate-900">{profile.landType}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 border-b border-slate-100 pb-2">
              <span className="text-slate-500">Revenue District / Taluk:</span>
              <span className="font-semibold text-slate-900">{profile.district} / {profile.taluk}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 border-b border-slate-100 pb-2">
              <span className="text-slate-500">Revenue Village:</span>
              <span className="font-semibold text-slate-900">{profile.village}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <span className="text-slate-500">FMB Reference:</span>
              <span className="font-mono text-slate-800">{profile.fmbSketchRef}</span>
            </div>
          </div>
        </div>

        {/* Section 2: Ownership Profile */}
        <div className="gov-card">
          <div className="gov-card-header">
            <span className="flex items-center space-x-2 text-slate-900">
              <span className="w-2 h-2 rounded-full bg-amber-600"></span>
              <span>2. OWNERSHIP PROFILE</span>
            </span>
            <span className="text-[10px] text-amber-700 font-semibold">{profile.ownership.ownerCount} Co-Owners</span>
          </div>
          <div className="p-4 space-y-2 text-xs">
            <div className="grid grid-cols-2 gap-2 border-b border-slate-100 pb-2">
              <span className="text-slate-500">Number of Title Holders:</span>
              <span className="font-bold text-slate-900">{profile.ownership.ownerCount} Persons</span>
            </div>
            <div className="grid grid-cols-2 gap-2 border-b border-slate-100 pb-2">
              <span className="text-slate-500">Ownership Complexity:</span>
              <span className="font-semibold text-amber-800">{profile.ownership.complexity}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 border-b border-slate-100 pb-2">
              <span className="text-slate-500">Title Verification Status:</span>
              <span className="font-semibold text-slate-900">{profile.ownership.verification}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 border-b border-slate-100 pb-2">
              <span className="text-slate-500">Previous Title Changes:</span>
              <span className="text-slate-800">{profile.ownership.previousChanges}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 border-b border-slate-100 pb-2">
              <span className="text-slate-500">Primary Claimant:</span>
              <span className="font-semibold text-slate-900">{profile.ownership.primaryClaimant}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <span className="text-slate-500">Encumbrance Certificate:</span>
              <span className="text-slate-700 text-[11px]">{profile.ownership.encumbranceCertificate}</span>
            </div>
          </div>
        </div>

        {/* Section 3: Legal Status */}
        <div className="gov-card">
          <div className="gov-card-header">
            <span className="flex items-center space-x-2 text-slate-900">
              <span className="w-2 h-2 rounded-full bg-red-600"></span>
              <span>3. LEGAL STATUS</span>
            </span>
            <span className="text-[10px] text-red-700 font-bold">{profile.legal.pendingCases} Pending Writ / Suits</span>
          </div>
          <div className="p-4 space-y-2 text-xs">
            <div className="grid grid-cols-2 gap-2 border-b border-slate-100 pb-2">
              <span className="text-slate-500">Active Pending Cases:</span>
              <span className="font-bold text-red-700">{profile.legal.pendingCases} Cases</span>
            </div>
            <div className="grid grid-cols-2 gap-2 border-b border-slate-100 pb-2">
              <span className="text-slate-500">Court Disputes:</span>
              <span className="font-semibold text-slate-900">{profile.legal.courtDisputes}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 border-b border-slate-100 pb-2">
              <span className="text-slate-500">Statutory Legal Notices:</span>
              <span className="text-slate-800">{profile.legal.legalNotices}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 border-b border-slate-100 pb-2">
              <span className="text-slate-500">Acquisition Objections:</span>
              <span className="text-slate-800">{profile.legal.acquisitionObjections}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <span className="text-slate-500">Injunction / Stay Status:</span>
              <span className="font-semibold text-amber-800">{profile.legal.injunctionStatus}</span>
            </div>
          </div>
        </div>

        {/* Section 4: Compensation Status */}
        <div className="gov-card">
          <div className="gov-card-header">
            <span className="flex items-center space-x-2 text-slate-900">
              <span className="w-2 h-2 rounded-full bg-blue-700"></span>
              <span>4. COMPENSATION STATUS</span>
            </span>
            <span className="text-[10px] text-slate-500">RFCTLARR 2013 / Section 26</span>
          </div>
          <div className="p-4 space-y-2 text-xs">
            <div className="grid grid-cols-2 gap-2 border-b border-slate-100 pb-2">
              <span className="text-slate-500">Estimated Total Outlay:</span>
              <span className="font-bold text-blue-900">{profile.compensation.estimatedCompensation}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 border-b border-slate-100 pb-2">
              <span className="text-slate-500">Landowner Demand / Claims:</span>
              <span className="font-semibold text-red-700">{profile.compensation.previousClaims}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 border-b border-slate-100 pb-2">
              <span className="text-slate-500">Pending Heirs Claims:</span>
              <span className="text-slate-800">{profile.compensation.pendingClaims}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 border-b border-slate-100 pb-2">
              <span className="text-slate-500">Asset & Structural Disputes:</span>
              <span className="text-slate-800">{profile.compensation.disputes}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <span className="text-slate-500">Escrow Deposit Status:</span>
              <span className="font-semibold text-emerald-800">{profile.compensation.depositStatus}</span>
            </div>
          </div>
        </div>

        {/* Section 5: Land Record Status */}
        <div className="gov-card">
          <div className="gov-card-header">
            <span className="flex items-center space-x-2 text-slate-900">
              <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
              <span>5. LAND RECORD STATUS</span>
            </span>
            <span className="text-[10px] text-indigo-700 font-semibold">Tamil Nilam Integrated</span>
          </div>
          <div className="p-4 space-y-2 text-xs">
            <div className="grid grid-cols-2 gap-2 border-b border-slate-100 pb-2">
              <span className="text-slate-500">Tamil Nilam Patta Status:</span>
              <span className="font-semibold text-emerald-800">{profile.landRecord.pattaStatus}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 border-b border-slate-100 pb-2">
              <span className="text-slate-500">Digital / Manual Consistency:</span>
              <span className="font-semibold text-amber-800">{profile.landRecord.recordConsistency}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 border-b border-slate-100 pb-2">
              <span className="text-slate-500">Document Completeness:</span>
              <span className="font-semibold text-slate-900">{profile.landRecord.documentCompleteness}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <span className="text-slate-500">FMB Record Boundary Mismatch:</span>
              <span className="font-bold text-red-700">{profile.landRecord.recordMismatch}</span>
            </div>
          </div>
        </div>

        {/* Section 6: Historical Acquisition */}
        <div className="gov-card">
          <div className="gov-card-header">
            <span className="flex items-center space-x-2 text-slate-900">
              <span className="w-2 h-2 rounded-full bg-slate-700"></span>
              <span>6. HISTORICAL ACQUISITIONS & PRECEDENTS</span>
            </span>
            <span className="text-[10px] text-slate-500">Corridor Benchmark</span>
          </div>
          <div className="p-4 space-y-2 text-xs">
            <div className="grid grid-cols-2 gap-2 border-b border-slate-100 pb-2">
              <span className="text-slate-500">Previous Acquisition Attempts:</span>
              <span className="text-slate-800">{profile.historical.previousAttempts}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 border-b border-slate-100 pb-2">
              <span className="text-slate-500">Previous Delay Duration:</span>
              <span className="font-bold text-red-700">{profile.historical.previousDelayDuration}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <span className="text-slate-500">Nearby Adjoining Acquisitions:</span>
              <span className="text-slate-700 leading-relaxed text-[11px]">{profile.historical.similarNearbyAcquisitions}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Navigation Bar */}
      <div className="gov-card p-4 bg-slate-50 flex items-center justify-between">
        <button
          onClick={() => onNavigate("land-survey")}
          className="px-4 py-2 border border-slate-300 hover:bg-slate-200 text-slate-700 font-semibold rounded text-xs transition"
        >
          ← Edit Land Survey
        </button>

        <button
          onClick={() => onNavigate("risk-analysis")}
          className="px-5 py-2 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded text-xs shadow-xs flex items-center space-x-1.5 transition"
        >
          <span>Proceed to Multi-Factor Risk Analysis</span>
          <span>→</span>
        </button>
      </div>
    </div>
  );
}
