/**
 * Page 8 — GIS / District Risk Map
 * Tamil Nadu Acquisition Risk Map & Geospatial Intelligence
 */

import React, { useState } from 'react';
import { TN_DISTRICTS, PRIORITY_CASES } from '../data/mockData.js';

export function GisMap({ onSelectCase, onNavigate }) {
  const [selectedDistrict, setSelectedDistrict] = useState(TN_DISTRICTS[0]); // Default Chennai
  const [selectedParcel, setSelectedParcel] = useState(PRIORITY_CASES[0]);
  const [riskFilter, setRiskFilter] = useState("all");

  const filteredDistricts = riskFilter === "all"
    ? TN_DISTRICTS
    : riskFilter === "high"
    ? TN_DISTRICTS.filter(d => d.highRisk >= 20)
    : riskFilter === "medium"
    ? TN_DISTRICTS.filter(d => d.medRisk >= 40)
    : TN_DISTRICTS.filter(d => d.lowRisk >= 80);

  // SVG coordinate projection mapping for Tamil Nadu layout
  // Tamil Nadu roughly bounds: Lat 8.0 to 13.5 N, Lng 76.2 to 80.3 E
  const projectCoordinates = (lat, lng) => {
    const minLat = 8.0, maxLat = 13.6;
    const minLng = 76.0, maxLng = 80.5;
    
    // Normalize 0 to 100
    const x = ((lng - minLng) / (maxLng - minLng)) * 340 + 30;
    const y = ((maxLat - lat) / (maxLat - minLat)) * 400 + 30;
    return { x, y };
  };

  return (
    <div className="space-y-5">
      {/* Page Header */}
      <div className="bg-white p-4 rounded-md border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
              Tamil Nadu Acquisition Risk Map (GIS Intelligence)
            </h1>
            <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded border border-blue-300">
              Geo-Spatial Layer
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            “Interactive cadastral overlay mapping district-level risk intensities and active priority acquisition parcels.”
          </p>
        </div>

        {/* Risk Intensity Layer Filters */}
        <div className="flex items-center space-x-1 bg-slate-100 p-1 rounded border border-slate-200 text-xs">
          <span className="text-slate-500 text-[11px] px-2 font-semibold hidden sm:inline">Filter:</span>
          <button
            onClick={() => setRiskFilter("all")}
            className={`px-2.5 py-1 rounded text-xs font-semibold transition ${
              riskFilter === "all" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            All Districts
          </button>
          <button
            onClick={() => setRiskFilter("high")}
            className={`px-2.5 py-1 rounded text-xs font-semibold transition ${
              riskFilter === "high" ? "bg-red-600 text-white shadow-xs" : "text-red-700 hover:bg-red-50"
            }`}
          >
            High Risk Zones
          </button>
          <button
            onClick={() => setRiskFilter("medium")}
            className={`px-2.5 py-1 rounded text-xs font-semibold transition ${
              riskFilter === "medium" ? "bg-amber-600 text-white shadow-xs" : "text-amber-700 hover:bg-amber-50"
            }`}
          >
            Medium Watch
          </button>
        </div>
      </div>

      {/* Main Map & Inspector Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Interactive Tamil Nadu Map Canvas (7 cols) */}
        <div className="gov-card lg:col-span-7 p-4 bg-slate-900 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2 z-10">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
                STATE REVENUE CADASTRAL MAP VIEW
              </span>
            </div>
            <span className="text-[10px] text-slate-400 font-mono">EPSG:4326 (WGS 84 Projection)</span>
          </div>

          {/* SVG Map Container */}
          <div className="relative w-full h-[460px] flex items-center justify-center">
            {/* Background grid lines simulating GIS viewport */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px]"></div>

            <svg viewBox="0 0 400 460" className="w-full h-full">
              {/* Tamil Nadu State Stylized Boundary Polygon */}
              <polygon
                points="240,40 370,45 380,85 360,140 340,190 355,240 320,280 340,310 320,380 280,430 240,450 200,430 160,370 110,310 90,260 110,210 140,160 170,120 190,80 230,50"
                fill="#0F2942"
                stroke="#1E40AF"
                strokeWidth="2"
                opacity="0.85"
              />

              {/* District connecting lines */}
              <path
                d="M340,65 L290,140 L210,180 L220,290 L160,370"
                fill="none"
                stroke="#334155"
                strokeWidth="1"
                strokeDasharray="3,3"
              />

              {/* Render District Hub Markers */}
              {filteredDistricts.map((d) => {
                const { x, y } = projectCoordinates(d.lat, d.lng);
                const isSelected = selectedDistrict?.id === d.id;
                const isHigh = d.highRisk >= 20;

                return (
                  <g
                    key={d.id}
                    onClick={() => setSelectedDistrict(d)}
                    className="cursor-pointer transition-all duration-200"
                  >
                    {/* Pulsing ring for high risk */}
                    {isHigh && (
                      <circle
                        cx={x}
                        cy={y}
                        r="14"
                        fill="none"
                        stroke="#EF4444"
                        strokeWidth="1.5"
                        opacity="0.7"
                        className="animate-ping"
                      />
                    )}

                    {/* District Node */}
                    <circle
                      cx={x}
                      cy={y}
                      r={isSelected ? "9" : "6.5"}
                      fill={
                        isSelected
                          ? "#3B82F6"
                          : d.highRisk >= 20
                          ? "#DC2626"
                          : d.medRisk >= 40
                          ? "#D97706"
                          : "#059669"
                      }
                      stroke="#FFFFFF"
                      strokeWidth={isSelected ? "2.5" : "1.5"}
                    />

                    {/* District Label */}
                    <text
                      x={x}
                      y={y + 14}
                      fill={isSelected ? "#FBBF24" : "#E2E8F0"}
                      fontSize="9"
                      fontWeight={isSelected ? "bold" : "600"}
                      textAnchor="middle"
                    >
                      {d.name}
                    </text>
                  </g>
                );
              })}

              {/* Active Parcels Pins */}
              {PRIORITY_CASES.map((p, idx) => {
                const districtObj = TN_DISTRICTS.find(d => d.name.toLowerCase() === p.district.toLowerCase()) || TN_DISTRICTS[0];
                const { x, y } = projectCoordinates(districtObj.lat, districtObj.lng);
                // slight offset so parcel doesn't directly overlap center dot
                const px = x + ((idx % 3) * 12 - 12);
                const py = y - 14;

                const isSelected = selectedParcel?.surveyNumber === p.surveyNumber;

                return (
                  <g
                    key={p.surveyNumber}
                    onClick={() => setSelectedParcel(p)}
                    className="cursor-pointer"
                  >
                    <polygon
                      points={`${px},${py} ${px-4},${py-8} ${px+4},${py-8}`}
                      fill={isSelected ? "#F59E0B" : "#EF4444"}
                      stroke="#FFFFFF"
                      strokeWidth="1"
                    />
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Map Legend */}
          <div className="p-2.5 bg-slate-800/80 rounded border border-slate-700 text-xs flex flex-wrap items-center justify-between gap-2 z-10">
            <div className="flex items-center space-x-3 text-[11px]">
              <span className="flex items-center space-x-1">
                <span className="w-2.5 h-2.5 rounded-full bg-red-600"></span>
                <span>High Risk District</span>
              </span>
              <span className="flex items-center space-x-1">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                <span>Medium Watch</span>
              </span>
              <span className="flex items-center space-x-1">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-600"></span>
                <span>Low Risk</span>
              </span>
            </div>
            <span className="text-[10px] text-slate-400">Click any district or pin to inspect</span>
          </div>
        </div>

        {/* Right: District & Parcel Inspector Drawers (5 cols) */}
        <div className="gov-card lg:col-span-5 p-4 space-y-4 flex flex-col justify-between">
          <div>
            <div className="gov-card-header mb-3">
              <span className="flex items-center space-x-2 text-slate-900 font-bold">
                <svg className="w-4 h-4 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <span>DISTRICT RISK DOSSIER: {selectedDistrict?.name?.toUpperCase()}</span>
              </span>
              <span className="text-[10px] text-slate-500 font-mono">HQ: {selectedDistrict?.headquarters}</span>
            </div>

            {/* District Statistics Cards */}
            <div className="grid grid-cols-2 gap-2 text-xs mb-3">
              <div className="p-2.5 bg-slate-50 rounded border">
                <div className="text-[10px] text-slate-500 uppercase">Total Analysed</div>
                <div className="text-base font-bold text-slate-900">{selectedDistrict?.totalLands} Parcels</div>
              </div>
              <div className="p-2.5 bg-red-50 rounded border border-red-200">
                <div className="text-[10px] text-red-700 uppercase">High Risk Parcels</div>
                <div className="text-base font-bold text-red-700">{selectedDistrict?.highRisk} Cases</div>
              </div>
              <div className="p-2.5 bg-amber-50 rounded border border-amber-200">
                <div className="text-[10px] text-amber-700 uppercase">Medium Risk</div>
                <div className="text-base font-bold text-amber-700">{selectedDistrict?.medRisk} Cases</div>
              </div>
              <div className="p-2.5 bg-blue-50 rounded border border-blue-200">
                <div className="text-[10px] text-blue-700 uppercase">Average Delay</div>
                <div className="text-base font-bold text-blue-900">{selectedDistrict?.avgDelay}</div>
              </div>
            </div>

            {/* Taluks in District */}
            <div className="text-xs mb-4">
              <span className="font-semibold text-slate-700 block mb-1">Monitored Revenue Taluks:</span>
              <div className="flex flex-wrap gap-1">
                {selectedDistrict?.taluks?.map((t) => (
                  <span key={t} className="bg-slate-100 text-slate-700 text-[10px] px-2 py-0.5 rounded font-medium border border-slate-200">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Highlighted Land Parcel Inspector */}
            {selectedParcel && (
              <div className="p-3 bg-slate-50 border border-slate-300 rounded text-xs space-y-2">
                <div className="flex justify-between items-center border-b border-slate-200 pb-1">
                  <span className="font-bold text-blue-900 font-mono">
                    PARCEL SURVEY: {selectedParcel.surveyNumber}
                  </span>
                  <span
                    className={`text-[9px] font-bold px-1.5 py-0.2 rounded uppercase ${
                      selectedParcel.riskLevel === "HIGH" ? "bg-red-600 text-white" : "bg-amber-500 text-white"
                    }`}
                  >
                    {selectedParcel.riskLevel} RISK ({selectedParcel.riskScore}/100)
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div>
                    <span className="text-slate-500">Area:</span> <strong>{selectedParcel.area}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500">Classification:</span> <strong>{selectedParcel.landType}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500">Primary Risk:</span> <strong className="text-red-700">{selectedParcel.mainRisk}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500">Delay Est:</span> <strong>{selectedParcel.predictedDelay}</strong>
                  </div>
                </div>

                <div className="text-[11px] text-slate-600 pt-1 border-t border-slate-200 truncate">
                  Project: <strong>{selectedParcel.projectName}</strong>
                </div>

                <button
                  onClick={() => {
                    onSelectCase(selectedParcel.surveyNumber);
                    onNavigate("land-profile");
                  }}
                  className="w-full mt-1 py-1.5 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded text-center text-xs transition"
                >
                  Open Full Land Profile & Radar →
                </button>
              </div>
            )}
          </div>

          <div className="p-2.5 bg-blue-50 border border-blue-200 rounded text-[11px] text-blue-900">
            <strong>GIS Integration Note:</strong> Ready to ingest GeoJSON cadastral shapefiles from Tamil Nilam State GeoPortal.
          </div>
        </div>
      </div>
    </div>
  );
}
