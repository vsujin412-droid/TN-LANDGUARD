/**
 * Page 5 — AI Prediction Result & Explainable AI (XAI)
 * Predictive Acquisition Delay Assessment
 */

import React from 'react';

export function PredictionResults({ currentAssessment, onNavigate }) {
  const {
    surveyNumber,
    subDivision,
    district,
    taluk,
    village,
    area,
    projectName,
    department,
    riskScore,
    riskCategory,
    delayProbability,
    predictedDelayRange,
    estimatedDelayMonths,
    featureImportance = [],
    modelMeta = {},
    recommendedActions = []
  } = currentAssessment;

  const isHigh = riskCategory === "HIGH";
  const isMed = riskCategory === "MEDIUM";
  const isLow = riskCategory === "LOW";

  return (
    <div className="space-y-5">
      {/* Page Header */}
      <div className="bg-white p-4 rounded-md border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
              Predictive Acquisition Delay Assessment
            </h1>
            <span className="bg-purple-100 text-purple-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase border border-purple-300">
              AI Decision Support
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Target: <strong>Survey {surveyNumber}</strong> ({subDivision ? `Sub-Div ${subDivision}` : ""}) • {village}, {taluk} Taluk, {district} • {area}
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => onNavigate("risk-analysis")}
            className="px-3 py-1.5 border border-slate-300 hover:bg-slate-100 text-slate-700 rounded text-xs font-semibold transition"
          >
            ← Risk Radar
          </button>
          <button
            onClick={() => onNavigate("early-warnings")}
            className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded text-xs font-bold shadow-xs flex items-center space-x-1.5 transition"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <span>Early Warning Center</span>
          </button>
        </div>
      </div>

      {/* Main Prediction Score Hero Banner */}
      <div className={`gov-card p-5 border-l-8 ${isHigh ? "border-l-red-600 bg-red-50/30" : isMed ? "border-l-amber-500 bg-amber-50/30" : "border-l-emerald-600 bg-emerald-50/30"}`}>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          {/* Left: Overall Risk Classification & Score Gauge (5 cols) */}
          <div className="md:col-span-5 flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-5 border-b md:border-b-0 md:border-r border-slate-200 pb-4 md:pb-0 md:pr-5">
            {/* Score Ring / Gauge */}
            <div className="relative w-28 h-28 flex items-center justify-center shrink-0">
              <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                <circle cx="50" cy="50" r="40" fill="none" stroke="#E2E8F0" strokeWidth="12" />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke={isHigh ? "#DC2626" : isMed ? "#D97706" : "#059669"}
                  strokeWidth="12"
                  strokeDasharray={`${(riskScore / 100) * 251} 251`}
                  strokeDashoffset="0"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-2xl font-black font-mono text-slate-900 leading-none">{riskScore}</span>
                <span className="text-[9px] uppercase font-bold text-slate-400">/ 100 Score</span>
              </div>
            </div>

            {/* Label */}
            <div className="text-center sm:text-left">
              <div className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">OVERALL DELAY RISK</div>
              <div className={`text-2xl font-black uppercase tracking-tight ${isHigh ? "text-red-700" : isMed ? "text-amber-700" : "text-emerald-700"}`}>
                {riskCategory} RISK
              </div>
              <div className="text-xs text-slate-600 mt-1">
                Project: <strong className="text-slate-900">{projectName}</strong>
              </div>
            </div>
          </div>

          {/* Center & Right: Predicted Delay Metrics (7 cols) */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="p-3 bg-white rounded border border-slate-200 shadow-xs">
              <div className="text-[10px] uppercase font-bold text-slate-500">Delay Probability</div>
              <div className="text-xl font-black text-blue-900 mt-1">{delayProbability}</div>
              <div className="text-[10px] text-slate-500 mt-0.5">Statistical Likelihood</div>
            </div>

            <div className="p-3 bg-white rounded border border-slate-200 shadow-xs">
              <div className="text-[10px] uppercase font-bold text-slate-500">Estimated Delay</div>
              <div className="text-xl font-black text-red-700 mt-1">{predictedDelayRange}</div>
              <div className="text-[10px] text-slate-500 mt-0.5">~{estimatedDelayMonths} mos slippage</div>
            </div>

            <div className="p-3 bg-white rounded border border-slate-200 shadow-xs col-span-2 sm:col-span-1">
              <div className="text-[10px] uppercase font-bold text-slate-500">Target Resolution</div>
              <div className="text-base font-bold text-slate-900 mt-1">Prior to Sec 19</div>
              <div className="text-[10px] text-slate-500 mt-0.5">Direct LPC Purchase</div>
            </div>
          </div>
        </div>
      </div>

      {/* Risk Classification Scale Reference */}
      <div className="gov-card p-3">
        <div className="text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center justify-between">
          <span>Official Risk Classification Spectrum</span>
          <span className="text-slate-500 font-normal">Revenue Dept SOP v2.1</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          <div className={`p-2.5 rounded border transition ${isLow ? "bg-emerald-100/70 border-emerald-500 font-bold ring-2 ring-emerald-500/20" : "bg-emerald-50/40 border-emerald-200 opacity-70"}`}>
            <div className="flex justify-between items-center text-emerald-950">
              <span>LOW (0–35)</span>
              <span className="text-[10px] bg-emerald-200 text-emerald-900 px-1.5 py-0.2 rounded font-mono">0–3 Mos</span>
            </div>
            <p className="text-[11px] text-emerald-800 font-normal mt-1">Minimal expected delay; standard gazette publication schedule.</p>
          </div>

          <div className={`p-2.5 rounded border transition ${isMed ? "bg-amber-100/70 border-amber-500 font-bold ring-2 ring-amber-500/20" : "bg-amber-50/40 border-amber-200 opacity-70"}`}>
            <div className="flex justify-between items-center text-amber-950">
              <span>MEDIUM (36–65)</span>
              <span className="text-[10px] bg-amber-200 text-amber-900 px-1.5 py-0.2 rounded font-mono">3–6 Mos</span>
            </div>
            <p className="text-[11px] text-amber-800 font-normal mt-1">Moderate delay possibility; requires joint title and record alignment.</p>
          </div>

          <div className={`p-2.5 rounded border transition ${isHigh ? "bg-red-100/70 border-red-500 font-bold ring-2 ring-red-500/20" : "bg-red-50/40 border-red-200 opacity-70"}`}>
            <div className="flex justify-between items-center text-red-950">
              <span>HIGH (66–100)</span>
              <span className="text-[10px] bg-red-200 text-red-900 px-1.5 py-0.2 rounded font-mono">6–12 Mos</span>
            </div>
            <p className="text-[11px] text-red-800 font-normal mt-1">Significant delay possibility; immediate Section 28 LPC intervention mandatory.</p>
          </div>
        </div>
      </div>

      {/* Explainable AI (XAI) Attribution Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Ranked Contributing Factors (5 cols) */}
        <div className="gov-card lg:col-span-5 flex flex-col justify-between">
          <div className="gov-card-header bg-slate-100">
            <span className="flex items-center space-x-2 text-slate-900">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-700"></span>
              <span>EXPLAINABLE AI: ROOT CAUSES</span>
            </span>
            <span className="text-[10px] text-purple-800 font-bold">SHAP Attribution</span>
          </div>

          <div className="p-4 space-y-3">
            <div className="text-xs font-bold text-slate-900">
              “Why is this land parcel classified as <span className={isHigh ? "text-red-700" : isMed ? "text-amber-700" : "text-emerald-700"}>{riskCategory} RISK</span>?”
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              The Random Forest model identified the following top factors as driving {delayProbability} of the total predicted delay vulnerability:
            </p>

            <div className="space-y-2 text-xs">
              {featureImportance.slice(0, 5).map((item, idx) => (
                <div key={item.feature} className="p-2.5 rounded bg-slate-50 border border-slate-200 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="w-5 h-5 rounded-full bg-slate-800 text-white font-bold text-[10px] flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <div>
                      <div className="font-semibold text-slate-900">{item.feature}</div>
                      <div className="text-[10px] text-slate-500">
                        Score: {item.score}/100 • Contribution: +{item.contribution} pts
                      </div>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      item.impact === "Very High"
                        ? "bg-red-100 text-red-800"
                        : item.impact === "High"
                        ? "bg-amber-100 text-amber-800"
                        : "bg-blue-100 text-blue-800"
                    }`}
                  >
                    {item.impact}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3 bg-purple-50 border-t border-purple-200 text-xs text-purple-950 font-medium flex flex-col sm:flex-row items-center justify-between gap-1">
            <span>Model Confidence: <strong>94.2% AUC-ROC</strong></span>
            <span className="text-[11px] text-purple-900 font-semibold italic">
              Demonstration prediction using Random Forest model logic
            </span>
          </div>
        </div>

        {/* Feature Importance Bar Chart (7 cols) */}
        <div className="gov-card lg:col-span-7 flex flex-col justify-between">
          <div className="gov-card-header bg-slate-100">
            <span className="flex items-center space-x-2 text-slate-900">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-700"></span>
              <span>MODEL FEATURE IMPORTANCE (RANDOM FOREST WEIGHTS)</span>
            </span>
            <span className="text-[10px] text-slate-500 font-mono">Gini Impurity Metric</span>
          </div>

          <div className="p-4 space-y-3 flex-1 flex flex-col justify-around">
            {featureImportance.map((f) => (
              <div key={f.feature} className="space-y-1 text-xs">
                <div className="flex justify-between items-center text-[11px]">
                  <span className="font-semibold text-slate-800">{f.feature}</span>
                  <span className="text-slate-600 font-mono">
                    <strong>{f.importancePercent}%</strong> weight (Factor Score: {f.score}/100)
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-xs h-3 overflow-hidden flex">
                  <div
                    className={`h-full rounded-xs transition-all duration-500 ${
                      f.feature.includes("Compensation")
                        ? "bg-red-600"
                        : f.feature.includes("Ownership")
                        ? "bg-amber-600"
                        : f.feature.includes("Legal")
                        ? "bg-blue-700"
                        : f.feature.includes("Historical")
                        ? "bg-purple-700"
                        : "bg-slate-600"
                    }`}
                    style={{ width: `${f.importancePercent * 3.8}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 bg-slate-50 border-t border-slate-200 text-[11px] text-slate-600 flex flex-col sm:flex-row items-center justify-between gap-2">
            <span>Model: <strong>{modelMeta.modelName || "Random Forest Classifier"}</strong></span>
            <span>Training Corpus: <strong>12,480 Records (2018–2025)</strong></span>
          </div>
        </div>
      </div>

      {/* Recommended Government Preventive Actions Section */}
      <div className="gov-card">
        <div className="gov-card-header bg-slate-100">
          <span className="flex items-center space-x-2 text-slate-900 font-bold">
            <svg className="w-4 h-4 text-emerald-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>PREVENTIVE GOVERNMENT ADMINISTRATIVE DIRECTIVES</span>
          </span>
          <span className="text-xs text-blue-700 font-semibold cursor-pointer" onClick={() => onNavigate("early-warnings")}>
            View Early Warning Center →
          </span>
        </div>

        <div className="p-4 space-y-3">
          {recommendedActions.map((action, idx) => (
            <div key={idx} className="p-3.5 rounded border border-slate-200 bg-white shadow-xs space-y-1.5 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-slate-900">{action.factor}</span>
                  <span className="bg-red-100 text-red-800 text-[10px] font-bold px-1.5 py-0.2 rounded uppercase">
                    {action.priority}
                  </span>
                </div>
                <span className="text-[11px] text-blue-900 font-semibold bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                  {action.statute}
                </span>
              </div>
              <p className="text-slate-800 text-xs leading-relaxed font-medium">
                “{action.directive}”
              </p>
              <div className="text-[10px] text-slate-500 flex items-center space-x-1 pt-1 border-t border-slate-100">
                <strong>Responsible Authority:</strong>
                <span>{action.department}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            onClick={() => onNavigate("reports")}
            className="w-full sm:w-auto px-4 py-2 border border-slate-300 hover:bg-slate-200 text-slate-700 font-semibold rounded text-xs transition"
          >
            Export Full Assessment Report (PDF)
          </button>

          <button
            onClick={() => onNavigate("early-warnings")}
            className="w-full sm:w-auto px-5 py-2 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded text-xs shadow-xs transition"
          >
            Dispatch to Early Warning Queue →
          </button>
        </div>
      </div>
    </div>
  );
}
