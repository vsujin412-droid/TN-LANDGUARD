/**
 * Page 9 — Intelligence Reports
 * Land Acquisition Intelligence Reports & Official Government PDF Export
 */

import React, { useState } from 'react';

export function Reports({ currentAssessment, onNavigate }) {
  const [reportDistrict, setReportDistrict] = useState(currentAssessment.district || "Chennai");
  const [reportCategory, setReportCategory] = useState("all");
  const [reportDateRange, setReportDateRange] = useState("2026-Q3");
  const [isGenerated, setIsGenerated] = useState(true);

  const handlePrint = () => {
    window.print();
  };

  const handleExportCSV = () => {
    const csvContent = "Survey Number,District,Taluk,Village,Area,Risk Score,Risk Category,Delay Probability,Predicted Delay Range,Primary Risk Factor\n" +
      `"${currentAssessment.surveyNumber || '123/4A'}","${currentAssessment.district || 'Chennai'}","${currentAssessment.taluk || 'Ambattur'}","${currentAssessment.village || 'Maduravoyal'}","${currentAssessment.area || '2.45 Acres'}","${currentAssessment.riskScore || 82}","${currentAssessment.riskCategory || 'HIGH'}","${currentAssessment.delayProbability || '78%'}","${currentAssessment.predictedDelayRange || '6–12 Months'}","Compensation Issues"\n`;
    
    try {
      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.setAttribute("href", url);
      const filename = `TN_LANDGUARD_REPORT_${(currentAssessment.surveyNumber || "123_4A").replace(/[\/\\]/g, "_")}.csv`;
      link.setAttribute("download", filename);
      document.body.appendChild(link);
      link.click();
      setTimeout(() => {
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      }, 150);
    } catch (e) {
      const encodedUri = encodeURI("data:text/csv;charset=utf-8," + csvContent);
      window.open(encodedUri);
    }
  };

  return (
    <div className="space-y-5">
      {/* Controls & Filter Header (Hidden in Print) */}
      <div className="no-print bg-white p-4 rounded-md border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h1 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
            Land Acquisition Intelligence Reports
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            “Generate, inspect, and export formal statutory predictive risk dossiers for Revenue Authorities.”
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsGenerated(true)}
            className="px-3 py-1.5 bg-blue-700 hover:bg-blue-800 text-white rounded text-xs font-bold shadow-xs transition"
          >
            GENERATE REPORT
          </button>
          <button
            onClick={handlePrint}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-900 text-white rounded text-xs font-bold shadow-xs flex items-center space-x-1 transition"
          >
            <svg className="w-4 h-4 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            <span>EXPORT PDF</span>
          </button>
          <button
            onClick={handleExportCSV}
            className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded text-xs font-bold shadow-xs transition"
          >
            EXPORT EXCEL
          </button>
        </div>
      </div>

      {/* Filter Parameters Console (Hidden in Print) */}
      <div className="no-print gov-card p-4 bg-slate-50">
        <div className="text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
          Report Generation Query Parameters
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">District</label>
            <select
              value={reportDistrict}
              onChange={(e) => setReportDistrict(e.target.value)}
              className="w-full p-2 border border-slate-300 rounded text-xs bg-white"
            >
              <option value="Chennai">Chennai</option>
              <option value="Madurai">Madurai</option>
              <option value="Coimbatore">Coimbatore</option>
              <option value="Salem">Salem</option>
              <option value="State-wide">State-wide</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">Risk Category</label>
            <select
              value={reportCategory}
              onChange={(e) => setReportCategory(e.target.value)}
              className="w-full p-2 border border-slate-300 rounded text-xs bg-white"
            >
              <option value="all">All Risk Levels</option>
              <option value="HIGH">High Risk (66–100)</option>
              <option value="MEDIUM">Medium Risk (36–65)</option>
              <option value="LOW">Low Risk (0–35)</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">Target Project</label>
            <input
              type="text"
              defaultValue={currentAssessment.projectName || "Chennai-Salem Greenfield Corridor"}
              className="w-full p-2 border border-slate-300 rounded text-xs bg-white"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">Reporting Cycle</label>
            <select
              value={reportDateRange}
              onChange={(e) => setReportDateRange(e.target.value)}
              className="w-full p-2 border border-slate-300 rounded text-xs bg-white"
            >
              <option value="2026-Q3">Q3 2026 (Current Cycle)</option>
              <option value="2026-Q2">Q2 2026</option>
              <option value="2025-Annual">2025 Annual Audit</option>
            </select>
          </div>
        </div>
      </div>

      {/* Official Government Formal Report Document Preview */}
      {isGenerated && (
        <div className="gov-card p-6 sm:p-8 bg-white max-w-4xl mx-auto shadow-md border border-slate-300 space-y-6 text-xs text-slate-800">
          {/* Government Formal Letterhead */}
          <div className="text-center border-b-2 border-slate-900 pb-4 space-y-1">
            <div className="text-xs font-bold text-slate-800 uppercase tracking-widest tamil-text">
              தமிழ்நாடு அரசு • GOVERNMENT OF TAMIL NADU
            </div>
            <div className="text-sm sm:text-base font-bold text-slate-900 uppercase">
              REVENUE AND DISASTER MANAGEMENT DEPARTMENT
            </div>
            <div className="text-[11px] font-semibold text-blue-900">
              LAND ACQUISITION PREDICTIVE INTELLIGENCE & DELAY RISK ASSESSMENT REPORT
            </div>
            <div className="text-[10px] text-slate-500 font-mono">
              Ref: TN-LA/PRED-2026/{currentAssessment.surveyNumber?.replace("/", "-")} • Date: 09 September 2026
            </div>
          </div>

          {/* Section 1: Land Parcel Identification Summary */}
          <div className="space-y-2">
            <div className="text-xs font-bold bg-slate-100 p-1.5 border-l-4 border-l-blue-800 text-slate-900 uppercase">
              I. LAND IDENTIFICATION & JURISDICTIONAL PROFILE
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-3 bg-slate-50 border rounded text-xs">
              <div>
                <span className="text-slate-500 block text-[10px]">Survey / Sub-Division:</span>
                <strong className="font-mono text-blue-900">{currentAssessment.surveyNumber} ({currentAssessment.subDivision})</strong>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">Revenue Village & Taluk:</span>
                <strong>{currentAssessment.village}, {currentAssessment.taluk}</strong>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">District:</span>
                <strong>{currentAssessment.district}</strong>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">Total Extent / Area:</span>
                <strong>{currentAssessment.area}</strong>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">Land Classification:</span>
                <strong>{currentAssessment.landType}</strong>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">Acquiring Department:</span>
                <strong>{currentAssessment.department}</strong>
              </div>
            </div>
          </div>

          {/* Section 2: Predictive Risk & Delay Intelligence */}
          <div className="space-y-2">
            <div className="text-xs font-bold bg-slate-100 p-1.5 border-l-4 border-l-red-800 text-slate-900 uppercase">
              II. MACHINE LEARNING PREDICTIVE DELAY ASSESSMENT (RANDOM FOREST CLASSIFIER)
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="p-3 border rounded bg-slate-50">
                <div className="text-[10px] text-slate-500 uppercase">Composite Risk Score</div>
                <div className="text-xl font-mono font-black text-slate-900 mt-0.5">{currentAssessment.riskScore} / 100</div>
              </div>
              <div className="p-3 border rounded bg-red-50 border-red-200">
                <div className="text-[10px] text-red-700 uppercase">Risk Classification</div>
                <div className="text-xl font-bold text-red-700 mt-0.5">{currentAssessment.riskCategory} RISK</div>
              </div>
              <div className="p-3 border rounded bg-blue-50 border-blue-200">
                <div className="text-[10px] text-blue-700 uppercase">Delay Probability</div>
                <div className="text-xl font-bold text-blue-900 mt-0.5">{currentAssessment.delayProbability}</div>
              </div>
              <div className="p-3 border rounded bg-purple-50 border-purple-200">
                <div className="text-[10px] text-purple-700 uppercase">Predicted Delay Range</div>
                <div className="text-xl font-bold text-purple-900 mt-0.5">{currentAssessment.predictedDelayRange}</div>
              </div>
            </div>
          </div>

          {/* Section 3: Explainable AI Multi-Factor Weight Attribution */}
          <div className="space-y-2">
            <div className="text-xs font-bold bg-slate-100 p-1.5 border-l-4 border-l-purple-800 text-slate-900 uppercase">
              III. EXPLAINABLE AI FACTOR ATTRIBUTION & EVIDENCE
            </div>
            <table className="gov-table text-xs">
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>Risk Dimension</th>
                  <th>Model Weight</th>
                  <th>Severity</th>
                  <th>Ground Evidence Recorded</th>
                </tr>
              </thead>
              <tbody>
                {currentAssessment.factors?.slice(0, 5).map((f, i) => (
                  <tr key={f.name}>
                    <td className="font-bold">{i + 1}</td>
                    <td className="font-semibold text-slate-900">{f.name}</td>
                    <td className="font-mono">{f.weight}%</td>
                    <td>
                      <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded uppercase ${f.level === "HIGH" ? "bg-red-100 text-red-800" : f.level === "MEDIUM" ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-800"}`}>
                        {f.level} ({f.score}/100)
                      </span>
                    </td>
                    <td className="text-slate-600 text-[11px]">{f.evidence}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Section 4: Prescribed Statutory Preventive Directives */}
          <div className="space-y-2">
            <div className="text-xs font-bold bg-slate-100 p-1.5 border-l-4 border-l-emerald-800 text-slate-900 uppercase">
              IV. STATUTORY PREVENTIVE ACTIONS & ADMINISTRATIVE DIRECTIVES
            </div>
            <div className="space-y-2">
              {currentAssessment.recommendedActions?.map((act, i) => (
                <div key={i} className="p-2.5 bg-slate-50 border rounded text-xs space-y-1">
                  <div className="flex justify-between items-center">
                    <strong className="text-slate-900">{act.factor} ({act.priority})</strong>
                    <span className="text-[10px] text-blue-900 font-semibold">{act.statute}</span>
                  </div>
                  <p className="text-slate-700 italic">“{act.directive}”</p>
                  <div className="text-[10px] text-slate-500">Executing Authority: {act.department}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Sign-off & Verification Footer */}
          <div className="pt-6 border-t-2 border-slate-300 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-600 gap-4">
            <div>
              <div>System: <strong>TN-LANDGUARD Automated Assessment Engine</strong></div>
              <div>Digital Hash: <code className="font-mono font-bold text-slate-800">0x9f4a88b12e6c7031</code></div>
              <div>Smart India Hackathon 2026 • Verified Platform Output</div>
            </div>

            <div className="text-center sm:text-right border-t sm:border-t-0 pt-3 sm:pt-0">
              <div className="font-bold text-slate-900 text-xs">Land Acquisition Officer / District Collector</div>
              <div className="text-slate-500 text-[10px]">Revenue and Disaster Management Department</div>
              <div className="text-slate-400 text-[9px] mt-0.5">Government of Tamil Nadu</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
