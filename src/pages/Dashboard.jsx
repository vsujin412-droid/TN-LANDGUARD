/**
 * Page 1 — Executive Dashboard
 * Land Acquisition Predictive Intelligence Dashboard
 */

import React, { useState } from 'react';

export function Dashboard({ dashboardData, priorityCases, onSelectCase, onNavigate }) {
  const kpis = dashboardData.kpis || {
    totalLandsAnalysed: 1284,
    lowRisk: 742,
    mediumRisk: 381,
    highRisk: 161,
    predictedDelays: 218,
    averageRiskScore: 48.7
  };

  const districtStats = dashboardData.districtStats || [];
  const topContributors = dashboardData.topContributors || [];
  const delayTrend = dashboardData.delayTrend || [];

  const [selectedDistrictFilter, setSelectedDistrictFilter] = useState("all");

  const filteredDistricts = selectedDistrictFilter === "all" 
    ? districtStats 
    : districtStats.filter(d => d.district.toLowerCase() === selectedDistrictFilter.toLowerCase());

  return (
    <div className="space-y-5">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-md border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
              Land Acquisition Predictive Intelligence Dashboard
            </h1>
            <span className="bg-emerald-100 text-emerald-800 text-[11px] font-semibold px-2 py-0.5 rounded border border-emerald-300">
              Active Monitoring
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            “Early warning and predictive monitoring of land acquisition delays across Tamil Nadu revenue circles.”
          </p>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => onNavigate("land-survey")}
            className="px-3 py-1.5 bg-blue-700 hover:bg-blue-800 text-white rounded text-xs font-semibold shadow-xs flex items-center space-x-1.5 transition"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
            </svg>
            <span>New Land Survey</span>
          </button>
          <button
            onClick={() => onNavigate("reports")}
            className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-xs font-semibold border border-slate-300 transition"
          >
            Generate Report
          </button>
        </div>
      </div>

      {/* Top KPI Cards (6 Key Metric Tiles) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {/* Total Lands */}
        <div className="gov-card p-3.5 border-l-4 border-l-blue-700">
          <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Total Analysed</div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 mt-1">{kpis.totalLandsAnalysed.toLocaleString()}</div>
          <div className="text-[10px] text-slate-400 mt-1 flex items-center space-x-1">
            <span className="text-emerald-600 font-semibold">↑ 14%</span>
            <span>vs previous cycle</span>
          </div>
        </div>

        {/* Low Risk */}
        <div className="gov-card p-3.5 border-l-4 border-l-emerald-600">
          <div className="text-[11px] font-semibold text-emerald-700 uppercase tracking-wider">Low Risk (0–35)</div>
          <div className="text-xl sm:text-2xl font-black text-emerald-700 mt-1">{kpis.lowRisk.toLocaleString()}</div>
          <div className="text-[10px] text-emerald-600 mt-1 font-medium">57.8% on schedule</div>
        </div>

        {/* Medium Risk */}
        <div className="gov-card p-3.5 border-l-4 border-l-amber-500">
          <div className="text-[11px] font-semibold text-amber-700 uppercase tracking-wider">Medium Risk (36–65)</div>
          <div className="text-xl sm:text-2xl font-black text-amber-700 mt-1">{kpis.mediumRisk.toLocaleString()}</div>
          <div className="text-[10px] text-amber-600 mt-1 font-medium">29.7% watch parcels</div>
        </div>

        {/* High Risk */}
        <div className="gov-card p-3.5 border-l-4 border-l-red-600 bg-red-50/20">
          <div className="text-[11px] font-semibold text-red-700 uppercase tracking-wider">High Risk (66–100)</div>
          <div className="text-xl sm:text-2xl font-black text-red-700 mt-1">{kpis.highRisk.toLocaleString()}</div>
          <div className="text-[10px] text-red-600 mt-1 font-bold">12.5% critical parcels</div>
        </div>

        {/* Predicted Delays */}
        <div className="gov-card p-3.5 border-l-4 border-l-purple-600">
          <div className="text-[11px] font-semibold text-purple-700 uppercase tracking-wider">Predicted Delays</div>
          <div className="text-xl sm:text-2xl font-black text-purple-700 mt-1">{kpis.predictedDelays.toLocaleString()}</div>
          <div className="text-[10px] text-purple-600 mt-1 font-medium">&gt; 3 months slippage</div>
        </div>

        {/* Average Risk Score */}
        <div className="gov-card p-3.5 border-l-4 border-l-slate-800">
          <div className="text-[11px] font-semibold text-slate-600 uppercase tracking-wider">Avg Risk Score</div>
          <div className="text-xl sm:text-2xl font-black text-slate-800 mt-1">{kpis.averageRiskScore} <span className="text-xs font-normal text-slate-400">/ 100</span></div>
          <div className="text-[10px] text-slate-500 mt-1 font-medium">State-wide benchmark</div>
        </div>
      </div>

      {/* Row 2: Risk Distribution Donut & Top Delay Contributors */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Risk Distribution Donut / Radial Breakdown (5 cols) */}
        <div className="gov-card lg:col-span-5 flex flex-col">
          <div className="gov-card-header">
            <span className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-700"></span>
              <span>Statewide Acquisition Risk Distribution</span>
            </span>
            <span className="text-[11px] text-slate-500 font-normal">N = 1,284 Parcels</span>
          </div>

          <div className="p-4 flex-1 flex flex-col justify-center">
            {/* Visual Donut representation */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              {/* Circular Gauge / Donut SVG */}
              <div className="relative w-40 h-40 flex items-center justify-center shrink-0">
                <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                  {/* Background Circle */}
                  <circle cx="50" cy="50" r="38" fill="none" stroke="#E2E8F0" strokeWidth="14" />
                  {/* Low Risk Segment (57.8%) -> dasharray = 2 * PI * 38 = 238.76 -> 138 */}
                  <circle
                    cx="50"
                    cy="50"
                    r="38"
                    fill="none"
                    stroke="#059669"
                    strokeWidth="14"
                    strokeDasharray="138 239"
                    strokeDashoffset="0"
                  />
                  {/* Medium Risk Segment (29.7%) -> 71 */}
                  <circle
                    cx="50"
                    cy="50"
                    r="38"
                    fill="none"
                    stroke="#D97706"
                    strokeWidth="14"
                    strokeDasharray="71 239"
                    strokeDashoffset="-138"
                  />
                  {/* High Risk Segment (12.5%) -> 30 */}
                  <circle
                    cx="50"
                    cy="50"
                    r="38"
                    fill="none"
                    stroke="#DC2626"
                    strokeWidth="14"
                    strokeDasharray="30 239"
                    strokeDashoffset="-209"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-xl font-bold text-slate-800">1,284</span>
                  <span className="text-[10px] uppercase font-bold text-slate-400">Parcels</span>
                </div>
              </div>

              {/* Legend with exact metrics */}
              <div className="space-y-2.5 w-full max-w-xs text-xs">
                <div className="flex items-center justify-between p-2 rounded bg-emerald-50 border border-emerald-200">
                  <div className="flex items-center space-x-2">
                    <span className="w-3 h-3 rounded-full bg-emerald-600"></span>
                    <span className="font-semibold text-emerald-950">LOW RISK (0–35)</span>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-emerald-900">742</span>
                    <span className="text-[10px] text-emerald-700 ml-1">(57.8%)</span>
                  </div>
                </div>

                <div className="flex items-center justify-between p-2 rounded bg-amber-50 border border-amber-200">
                  <div className="flex items-center space-x-2">
                    <span className="w-3 h-3 rounded-full bg-amber-600"></span>
                    <span className="font-semibold text-amber-950">MEDIUM RISK (36–65)</span>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-amber-900">381</span>
                    <span className="text-[10px] text-amber-700 ml-1">(29.7%)</span>
                  </div>
                </div>

                <div className="flex items-center justify-between p-2 rounded bg-red-50 border border-red-200">
                  <div className="flex items-center space-x-2">
                    <span className="w-3 h-3 rounded-full bg-red-600"></span>
                    <span className="font-semibold text-red-950">HIGH RISK (66–100)</span>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-red-900">161</span>
                    <span className="text-[10px] text-red-700 ml-1">(12.5%)</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-3 p-2 bg-slate-50 border border-slate-200 rounded text-[11px] text-slate-600 flex items-center justify-between">
              <span>Predictive Early Warning Status:</span>
              <strong className="text-blue-700">161 Parcels require immediate proactive intervention</strong>
            </div>
          </div>
        </div>

        {/* Top Delay Contributors (Horizontal Bar Chart) (7 cols) */}
        <div className="gov-card lg:col-span-7 flex flex-col">
          <div className="gov-card-header">
            <span className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-700"></span>
              <span>Top Delay Contributors (Root Cause Distribution)</span>
            </span>
            <span className="text-[11px] text-slate-500 font-normal">State Historical Regression</span>
          </div>

          <div className="p-4 space-y-3 flex-1 flex flex-col justify-around">
            {topContributors.map((c) => (
              <div key={c.cause} className="space-y-1 text-xs">
                <div className="flex justify-between items-center text-[11px]">
                  <span className="font-semibold text-slate-800">{c.cause}</span>
                  <span className="text-slate-600">
                    <strong className="text-slate-900">{c.percentage}%</strong> ({c.cases} cases)
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-xs h-2.5 overflow-hidden flex">
                  <div
                    className={`h-full rounded-xs transition-all duration-500 ${
                      c.cause.includes("Compensation")
                        ? "bg-red-600"
                        : c.cause.includes("Ownership")
                        ? "bg-amber-600"
                        : c.cause.includes("Legal")
                        ? "bg-blue-700"
                        : c.cause.includes("Record")
                        ? "bg-indigo-600"
                        : "bg-slate-500"
                    }`}
                    style={{ width: `${c.percentage * 2.8}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 3: District Analysis Bar Chart & Historical Delay Trend Line Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Acquisition Risk by District (Bar representation) (7 cols) */}
        <div className="gov-card lg:col-span-7 flex flex-col">
          <div className="gov-card-header">
            <span className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-700"></span>
              <span>Acquisition Risk by Key Revenue Districts</span>
            </span>
            <div className="flex items-center space-x-2 text-xs">
              <span className="text-slate-500 text-[11px] hidden sm:inline">Sort:</span>
              <select
                value={selectedDistrictFilter}
                onChange={(e) => setSelectedDistrictFilter(e.target.value)}
                className="text-[11px] border border-slate-300 rounded px-1.5 py-0.5 bg-white text-slate-700"
              >
                <option value="all">All Top 9 Districts</option>
                <option value="chennai">Chennai</option>
                <option value="coimbatore">Coimbatore</option>
                <option value="madurai">Madurai</option>
                <option value="salem">Salem</option>
              </select>
            </div>
          </div>

          <div className="p-4 overflow-x-auto flex-1">
            <div className="min-w-[500px] space-y-3 text-xs">
              {filteredDistricts.map((d) => {
                const highPct = Math.round((d.high / d.total) * 100);
                const medPct = Math.round((d.medium / d.total) * 100);
                const lowPct = 100 - highPct - medPct;

                return (
                  <div key={d.district} className="space-y-1 border-b border-slate-100 pb-2">
                    <div className="flex justify-between items-center text-xs">
                      <div className="flex items-center space-x-2">
                        <strong className="text-slate-900 w-28">{d.district}</strong>
                        <span className="text-[11px] text-slate-500">{d.total} Lands</span>
                      </div>
                      <div className="flex items-center space-x-3 text-[11px]">
                        <span className="text-red-700 font-bold">{d.high} High</span>
                        <span className="text-amber-700 font-medium">{d.medium} Med</span>
                        <span className="text-emerald-700 font-medium">{d.low} Low</span>
                        <span className="bg-slate-100 px-1.5 py-0.5 rounded font-mono font-bold text-slate-800">
                          Score: {d.avgScore}
                        </span>
                      </div>
                    </div>

                    {/* Stacked Bar */}
                    <div className="w-full bg-slate-100 h-3 rounded-xs flex overflow-hidden">
                      <div style={{ width: `${highPct}%` }} className="bg-red-600 h-full" title={`High: ${d.high}`}></div>
                      <div style={{ width: `${medPct}%` }} className="bg-amber-500 h-full" title={`Med: ${d.medium}`}></div>
                      <div style={{ width: `${lowPct}%` }} className="bg-emerald-600 h-full" title={`Low: ${d.low}`}></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 6-Year Historical Acquisition Delay Trend (5 cols) */}
        <div className="gov-card lg:col-span-5 flex flex-col">
          <div className="gov-card-header">
            <span className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-700"></span>
              <span>Historical Acquisition Delay Trend (2021–2026)</span>
            </span>
            <span className="text-[11px] text-slate-500">State Average</span>
          </div>

          <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between items-end border-b border-slate-200 pb-2 text-xs">
                {delayTrend.map((t) => (
                  <div key={t.year} className="flex flex-col items-center space-y-1">
                    <span className="text-[11px] font-bold text-blue-900">{t.avgDelayMonths}m</span>
                    <div className="w-6 sm:w-8 bg-slate-100 rounded-t flex items-end justify-center h-28 relative">
                      <div
                        className={`w-full rounded-t transition-all ${
                          t.year.includes("2026") ? "bg-emerald-600" : "bg-blue-700"
                        }`}
                        style={{ height: `${(t.avgDelayMonths / 18) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-[10px] font-semibold text-slate-600">{t.year.split(" ")[0]}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-3 bg-blue-50 border border-blue-200 rounded text-xs text-blue-950 space-y-1">
              <div className="font-bold flex items-center space-x-1.5 text-blue-900">
                <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
                <span>Predictive Impact Reduction:</span>
              </div>
              <p className="text-[11px] text-blue-900 leading-relaxed">
                By proactively intervening on compensation and title disputes prior to Section 19 declarations, projected average acquisition delay reduces from <strong>16.4 months (2021)</strong> to <strong>12.4 months (2026)</strong>.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Row 4: High-Risk Priority Cases Table */}
      <div className="gov-card">
        <div className="gov-card-header">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse"></span>
            <span className="text-red-950 font-bold">HIGH-RISK LAND ACQUISITION CASES — PRIORITY ACTION QUEUE</span>
          </div>
          <button
            onClick={() => onNavigate("early-warnings")}
            className="text-xs text-blue-700 hover:text-blue-900 font-semibold flex items-center space-x-1"
          >
            <span>View All Critical Early Warnings</span>
            <span>→</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="gov-table">
            <thead>
              <tr>
                <th>Survey Number</th>
                <th>District / Taluk</th>
                <th>Area</th>
                <th>Risk Score</th>
                <th>Risk Level</th>
                <th>Main Risk Factor</th>
                <th>Predicted Delay</th>
                <th>Project Name</th>
                <th className="text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {priorityCases.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50 transition">
                  <td className="font-mono font-bold text-blue-800">{c.surveyNumber}</td>
                  <td>
                    <div className="font-semibold text-slate-800">{c.district}</div>
                    <div className="text-[11px] text-slate-500">{c.taluk} Taluk</div>
                  </td>
                  <td className="font-medium text-slate-700">{c.area}</td>
                  <td>
                    <div className="flex items-center space-x-1.5">
                      <span className="font-mono font-bold text-slate-900 text-sm">{c.riskScore}</span>
                      <span className="text-[10px] text-slate-400">/100</span>
                    </div>
                  </td>
                  <td>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                        c.riskLevel === "HIGH"
                          ? "bg-red-100 text-red-800 border border-red-300"
                          : c.riskLevel === "MEDIUM"
                          ? "bg-amber-100 text-amber-800 border border-amber-300"
                          : "bg-emerald-100 text-emerald-800 border border-emerald-300"
                      }`}
                    >
                      {c.riskLevel}
                    </span>
                  </td>
                  <td>
                    <span className="font-semibold text-slate-800">{c.mainRisk}</span>
                  </td>
                  <td className="font-semibold text-red-700">{c.predictedDelay}</td>
                  <td className="text-xs text-slate-600 max-w-[200px] truncate" title={c.projectName}>
                    {c.projectName}
                  </td>
                  <td className="text-right">
                    <button
                      onClick={() => {
                        onSelectCase(c.surveyNumber);
                        onNavigate("land-profile");
                      }}
                      className="px-2.5 py-1 bg-slate-800 hover:bg-blue-700 text-white rounded text-xs font-semibold transition"
                    >
                      Review
                    </button>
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
