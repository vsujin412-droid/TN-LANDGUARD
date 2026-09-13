/**
 * Page 4 — Risk Analysis
 * Multi-Factor Land Acquisition Risk Analysis & Radar Chart
 */

import React, { useState, useEffect } from 'react';

export function RiskAnalysis({ currentAssessment, onNavigate }) {
  const [scanState, setScanState] = useState("SCAN IN PROGRESS");
  const [activeFactorFilter, setActiveFactorFilter] = useState("all");

  useEffect(() => {
    const timer = setTimeout(() => {
      setScanState("SCAN COMPLETE");
    }, 1200);
    return () => clearTimeout(timer);
  }, [currentAssessment]);

  const factors = currentAssessment.factors || [];
  const radarValues = currentAssessment.radarValues || [];

  // Filter factors
  const filteredFactors = activeFactorFilter === "all"
    ? factors
    : factors.filter(f => f.level.toLowerCase() === activeFactorFilter.toLowerCase());

  // 8 axes polygon generation for analytical SVG radar
  const center = 140;
  const radius = 100;
  const axes = [
    { label: "Legal Disputes", angle: 0 },
    { label: "Ownership Complexity", angle: 45 },
    { label: "Compensation Issues", angle: 90 },
    { label: "Public Resistance", angle: 135 },
    { label: "Environmental Constraints", angle: 180 },
    { label: "Land Record Issues", angle: 225 },
    { label: "Infrastructure Conflicts", angle: 270 },
    { label: "Historical Delay Pattern", angle: 315 }
  ];

  // Map values to polygon points
  const points = axes.map((axis, i) => {
    const valObj = radarValues.find(r => r.axis.toLowerCase() === axis.label.toLowerCase()) || { value: 50 };
    const r = (valObj.value / 100) * radius;
    const rad = (axis.angle - 90) * (Math.PI / 180);
    const x = center + r * Math.cos(rad);
    const y = center + r * Math.sin(rad);
    return `${x},${y}`;
  }).join(" ");

  return (
    <div className="space-y-5">
      {/* Page Header */}
      <div className="bg-white p-4 rounded-md border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
              Multi-Factor Land Acquisition Risk Analysis
            </h1>
            <span
              className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                scanState === "SCAN COMPLETE"
                  ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                  : "bg-blue-100 text-blue-800 border border-blue-300 animate-pulse"
              }`}
            >
              {scanState}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            “Analysing 8 multi-dimensional risk factors contributing to land acquisition delays.”
          </p>
        </div>

        {/* Survey & Score Badge */}
        <div className="flex items-center space-x-3">
          <div className="text-right">
            <div className="text-[10px] uppercase font-bold text-slate-400">Target Survey</div>
            <div className="text-xs font-mono font-bold text-blue-900">{currentAssessment.surveyNumber} ({currentAssessment.district})</div>
          </div>
          <button
            onClick={() => onNavigate("results")}
            className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded text-xs font-bold shadow-xs flex items-center space-x-1.5 transition"
          >
            <span>View AI Prediction Assessment</span>
            <span>→</span>
          </button>
        </div>
      </div>

      {/* Main Analytical Radar Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Radar Chart Display (5 cols) */}
        <div className="gov-card lg:col-span-5 flex flex-col items-center justify-between p-4 bg-slate-900 text-white relative overflow-hidden">
          <div className="w-full flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-400"></span>
              <span>LAND ACQUISITION RISK RADAR</span>
            </span>
            <span className="text-[10px] text-slate-400 font-mono">Normalized 0–100 Scale</span>
          </div>

          {/* SVG Analytical Radar */}
          <div className="relative w-[280px] h-[280px] my-2 flex items-center justify-center">
            {scanState === "SCAN IN PROGRESS" && <div className="radar-scanner"></div>}

            <svg viewBox="0 0 280 280" className="w-full h-full">
              {/* Concentric grid webs */}
              {[20, 40, 60, 80, 100].map((level) => {
                const r = (level / 100) * radius;
                const gridPoints = axes.map((axis) => {
                  const rad = (axis.angle - 90) * (Math.PI / 180);
                  const x = center + r * Math.cos(rad);
                  const y = center + r * Math.sin(rad);
                  return `${x},${y}`;
                }).join(" ");

                return (
                  <polygon
                    key={level}
                    points={gridPoints}
                    fill="none"
                    stroke="#334155"
                    strokeWidth="1"
                    strokeDasharray={level === 100 ? "none" : "2,2"}
                  />
                );
              })}

              {/* Axis lines and text */}
              {axes.map((axis, i) => {
                const rad = (axis.angle - 90) * (Math.PI / 180);
                const x2 = center + radius * Math.cos(rad);
                const y2 = center + radius * Math.sin(rad);

                const textX = center + (radius + 20) * Math.cos(rad);
                const textY = center + (radius + 20) * Math.sin(rad);

                return (
                  <g key={i}>
                    <line x1={center} y1={center} x2={x2} y2={y2} stroke="#475569" strokeWidth="1" />
                    <text
                      x={textX}
                      y={textY}
                      fill="#94A3B8"
                      fontSize="7.5"
                      fontWeight="bold"
                      textAnchor="middle"
                      dominantBaseline="central"
                    >
                      {axis.label.split(" ")[0]}
                    </text>
                  </g>
                );
              })}

              {/* Data Polygon */}
              <polygon
                points={points}
                fill="rgba(59, 130, 246, 0.45)"
                stroke="#60A5FA"
                strokeWidth="2.5"
              />

              {/* Data Vertices */}
              {axes.map((axis, i) => {
                const valObj = radarValues.find(r => r.axis.toLowerCase() === axis.label.toLowerCase()) || { value: 50 };
                const r = (valObj.value / 100) * radius;
                const rad = (axis.angle - 90) * (Math.PI / 180);
                const cx = center + r * Math.cos(rad);
                const cy = center + r * Math.sin(rad);

                return (
                  <circle
                    key={i}
                    cx={cx}
                    cy={cy}
                    r="4"
                    fill={valObj.value >= 66 ? "#EF4444" : valObj.value >= 36 ? "#F59E0B" : "#10B981"}
                    stroke="#FFFFFF"
                    strokeWidth="1"
                  />
                );
              })}
            </svg>
          </div>

          <div className="w-full bg-slate-800/80 p-2.5 rounded border border-slate-700 text-center text-xs flex items-center justify-between">
            <span className="text-slate-300">Ensemble Composite:</span>
            <span className="font-bold text-amber-400 font-mono text-sm">
              {currentAssessment.riskScore} / 100 ({currentAssessment.riskCategory} RISK)
            </span>
          </div>
        </div>

        {/* Multi-Factor Overview & Severity Breakdown (7 cols) */}
        <div className="gov-card lg:col-span-7 flex flex-col justify-between">
          <div className="gov-card-header">
            <span className="flex items-center space-x-2 text-slate-900">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-700"></span>
              <span>8-Factor Analytical Vulnerability Breakdown</span>
            </span>
            <div className="flex items-center space-x-1 text-xs">
              <button
                onClick={() => setActiveFactorFilter("all")}
                className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                  activeFactorFilter === "all" ? "bg-slate-800 text-white" : "bg-slate-100 text-slate-600"
                }`}
              >
                All (8)
              </button>
              <button
                onClick={() => setActiveFactorFilter("high")}
                className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                  activeFactorFilter === "high" ? "bg-red-600 text-white" : "bg-red-50 text-red-700"
                }`}
              >
                High Risk
              </button>
              <button
                onClick={() => setActiveFactorFilter("medium")}
                className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                  activeFactorFilter === "medium" ? "bg-amber-600 text-white" : "bg-amber-50 text-amber-700"
                }`}
              >
                Medium
              </button>
            </div>
          </div>

          <div className="p-4 overflow-y-auto max-h-[360px] space-y-2.5">
            {filteredFactors.map((f, idx) => {
              const isHigh = f.level === "HIGH";
              const isMed = f.level === "MEDIUM";

              return (
                <div
                  key={f.name}
                  className={`p-3 rounded border text-xs flex items-start justify-between gap-3 ${
                    isHigh
                      ? "bg-red-50/70 border-red-200"
                      : isMed
                      ? "bg-amber-50/70 border-amber-200"
                      : "bg-emerald-50/50 border-emerald-200"
                  }`}
                >
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-slate-900 text-xs">{idx + 1}. {f.name}</span>
                      <span
                        className={`text-[9px] font-bold px-1.5 py-0.2 rounded uppercase ${
                          isHigh
                            ? "bg-red-600 text-white"
                            : isMed
                            ? "bg-amber-500 text-white"
                            : "bg-emerald-600 text-white"
                        }`}
                      >
                        {f.level}
                      </span>
                    </div>
                    <p className="text-slate-700 text-[11px] leading-relaxed">{f.explanation}</p>
                    <div className="text-[10px] text-slate-500 flex items-center space-x-1">
                      <strong className="text-slate-700">Evidence:</strong>
                      <span>{f.evidence}</span>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="font-mono font-black text-sm text-slate-900">{f.score}</div>
                    <div className="text-[9px] text-slate-400">/ 100</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs">
            <span className="text-slate-600">
              Primary Bottleneck: <strong className="text-red-700">{factors[0]?.name || "Compensation Issues"}</strong>
            </span>
            <button
              onClick={() => onNavigate("results")}
              className="text-blue-700 hover:text-blue-900 font-bold flex items-center space-x-1"
            >
              <span>Explainable AI Model Attribution</span>
              <span>→</span>
            </button>
          </div>
        </div>
      </div>

      {/* 8 Detailed Risk Factor Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {factors.map((factor) => {
          const isHigh = factor.level === "HIGH";
          const isMed = factor.level === "MEDIUM";

          return (
            <div
              key={factor.name}
              className={`gov-card p-3.5 border-t-4 flex flex-col justify-between ${
                isHigh ? "border-t-red-600" : isMed ? "border-t-amber-500" : "border-t-emerald-600"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-slate-900 text-xs truncate" title={factor.name}>
                    {factor.name}
                  </span>
                  <span
                    className={`text-[9px] font-bold px-1.5 py-0.5 rounded uppercase ${
                      isHigh
                        ? "bg-red-100 text-red-800"
                        : isMed
                        ? "bg-amber-100 text-amber-800"
                        : "bg-emerald-100 text-emerald-800"
                    }`}
                  >
                    {factor.level}
                  </span>
                </div>

                <div className="flex items-baseline space-x-1 mb-2">
                  <span className="text-xl font-black font-mono text-slate-900">{factor.score}</span>
                  <span className="text-xs text-slate-400">/ 100</span>
                </div>

                <p className="text-[11px] text-slate-600 leading-relaxed mb-2">
                  {factor.explanation}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100 text-[10px] text-slate-500 bg-slate-50 p-2 rounded">
                <strong className="text-slate-700 block mb-0.5">Ground Evidence:</strong>
                <span className="text-slate-600">{factor.evidence}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
