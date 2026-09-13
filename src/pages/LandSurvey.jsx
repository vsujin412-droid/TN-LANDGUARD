/**
 * Page 2 — Land Survey Entry
 * Land Survey & Acquisition Assessment
 */

import React, { useState } from 'react';
import { SAMPLE_PRESETS, TN_DISTRICTS } from '../data/mockData.js';

export function LandSurvey({ currentForm, onFormChange, onStartAnalysis, isAnalyzing, analysisStep }) {
  const [errors, setErrors] = useState({});

  const taluksByDistrict = {
    Chennai: ["Ambattur", "Egmore", "Guindy", "Mylapore", "Velachery", "Tondiarpet"],
    Coimbatore: ["Sulur", "Pollachi", "Mettupalayam", "Annur", "Perur"],
    Madurai: ["Madurai South", "Madurai North", "Melur", "Thirumangalam", "Usilampatti"],
    Salem: ["Omalur", "Attur", "Mettur", "Sankari", "Yercaud"],
    Tiruchirappalli: ["Srirangam", "Lalgudi", "Manapparai", "Thuraiyur", "Musiri"],
    Tirunelveli: ["Palayamkottai", "Ambasamudram", "Nanguneri", "Radhapuram"],
    Thanjavur: ["Kumbakonam", "Papanasam", "Pattukkottai", "Orathanadu"],
    Vellore: ["Anaicut", "Gudiyatham", "Katpadi", "Vellore"],
    Kanchipuram: ["Sriperumbudur", "Kundrathur", "Walajabad", "Uthiramerur"],
    Tiruvallur: ["Ponneri", "Gummidipoondi", "Avadi", "Poonamallee"],
    Erode: ["Perundurai", "Bhavani", "Gobichettipalayam", "Sathyamangalam"],
    Dindigul: ["Palani", "Oddanchatram", "Kodaikanal", "Natham"]
  };

  const handleDistrictChange = (d) => {
    const defaultTaluk = taluksByDistrict[d] ? taluksByDistrict[d][0] : "Main Taluk";
    onFormChange({
      ...currentForm,
      district: d,
      taluk: defaultTaluk
    });
  };

  const handleLoadPreset = (preset) => {
    onFormChange({ ...preset.data });
    setErrors({});
  };

  const validateAndSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!currentForm.surveyNumber) newErrors.surveyNumber = "Survey Number is required.";
    if (!currentForm.area || isNaN(currentForm.area) || parseFloat(currentForm.area) <= 0) {
      newErrors.area = "Valid area in acres is required.";
    }
    if (!currentForm.district) newErrors.district = "District is required.";
    if (!currentForm.taluk) newErrors.taluk = "Taluk is required.";
    if (!currentForm.village) newErrors.village = "Village name is required.";
    if (!currentForm.projectName) newErrors.projectName = "Project Name is required.";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    onStartAnalysis();
  };

  const processingSteps = [
    { step: 1, label: "Validating land information..." },
    { step: 2, label: "Analysing historical patterns..." },
    { step: 3, label: "Evaluating acquisition risks..." },
    { step: 4, label: "Running predictive model..." },
    { step: 5, label: "Generating early warning assessment..." }
  ];

  return (
    <div className="space-y-5">
      {/* Page Header */}
      <div className="bg-white p-4 rounded-md border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
            Land Survey & Acquisition Assessment
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            “Enter land identification and acquisition information to initiate multi-factor risk inference.”
          </p>
        </div>

        {/* SIH Preset Quick Load Dropdown */}
        <div className="flex items-center space-x-2">
          <span className="text-xs font-semibold text-slate-600 hidden sm:inline">Quick Presets:</span>
          <select
            onChange={(e) => {
              const idx = parseInt(e.target.value);
              if (!isNaN(idx)) handleLoadPreset(SAMPLE_PRESETS[idx]);
            }}
            className="text-xs border border-blue-300 bg-blue-50/50 text-blue-900 rounded px-2.5 py-1.5 font-medium focus:ring-1 focus:ring-blue-600 focus:outline-none"
          >
            <option value="">-- Load Demonstration Case --</option>
            {SAMPLE_PRESETS.map((p, idx) => (
              <option key={idx} value={idx}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Assessment Form */}
      <form onSubmit={validateAndSubmit} className="space-y-5">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Section 1: Land Identification */}
          <div className="gov-card">
            <div className="gov-card-header bg-slate-100">
              <span className="flex items-center space-x-2 text-blue-950 font-bold">
                <svg className="w-4 h-4 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>SECTION 1: LAND IDENTIFICATION</span>
              </span>
              <span className="text-[11px] text-slate-500">Cadastral & Revenue Records</span>
            </div>

            <div className="p-4 space-y-3.5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Survey Number */}
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Survey Number <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    value={currentForm.surveyNumber || ""}
                    onChange={(e) => onFormChange({ ...currentForm, surveyNumber: e.target.value })}
                    placeholder="e.g. 123/4A"
                    className={`w-full p-2 border rounded font-mono text-xs focus:outline-none focus:ring-1 focus:ring-blue-600 ${
                      errors.surveyNumber ? "border-red-500 bg-red-50" : "border-slate-300"
                    }`}
                  />
                  {errors.surveyNumber && <p className="text-[10px] text-red-600 mt-0.5">{errors.surveyNumber}</p>}
                </div>

                {/* Sub-Division Number */}
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Sub-Division Number
                  </label>
                  <input
                    type="text"
                    value={currentForm.subDivision || ""}
                    onChange={(e) => onFormChange({ ...currentForm, subDivision: e.target.value })}
                    placeholder="e.g. 4A"
                    className="w-full p-2 border border-slate-300 rounded font-mono text-xs focus:outline-none focus:ring-1 focus:ring-blue-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* District */}
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    District <span className="text-red-600">*</span>
                  </label>
                  <select
                    value={currentForm.district || "Chennai"}
                    onChange={(e) => handleDistrictChange(e.target.value)}
                    className="w-full p-2 border border-slate-300 rounded text-xs bg-white focus:outline-none focus:ring-1 focus:ring-blue-600"
                  >
                    {TN_DISTRICTS.map((d) => (
                      <option key={d.id} value={d.name}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Taluk */}
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Taluk <span className="text-red-600">*</span>
                  </label>
                  <select
                    value={currentForm.taluk || ""}
                    onChange={(e) => onFormChange({ ...currentForm, taluk: e.target.value })}
                    className="w-full p-2 border border-slate-300 rounded text-xs bg-white focus:outline-none focus:ring-1 focus:ring-blue-600"
                  >
                    {(taluksByDistrict[currentForm.district || "Chennai"] || ["Main Taluk"]).map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Village */}
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Village <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    value={currentForm.village || ""}
                    onChange={(e) => onFormChange({ ...currentForm, village: e.target.value })}
                    placeholder="e.g. Maduravoyal"
                    className={`w-full p-2 border rounded text-xs focus:outline-none focus:ring-1 focus:ring-blue-600 ${
                      errors.village ? "border-red-500 bg-red-50" : "border-slate-300"
                    }`}
                  />
                  {errors.village && <p className="text-[10px] text-red-600 mt-0.5">{errors.village}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* Area */}
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Area Value <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={currentForm.area || ""}
                    onChange={(e) => onFormChange({ ...currentForm, area: e.target.value })}
                    placeholder="e.g. 2.45"
                    className={`w-full p-2 border rounded text-xs font-mono focus:outline-none focus:ring-1 focus:ring-blue-600 ${
                      errors.area ? "border-red-500 bg-red-50" : "border-slate-300"
                    }`}
                  />
                  {errors.area && <p className="text-[10px] text-red-600 mt-0.5">{errors.area}</p>}
                </div>

                {/* Unit */}
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Unit</label>
                  <select
                    value={currentForm.unit || "Acres"}
                    onChange={(e) => onFormChange({ ...currentForm, unit: e.target.value })}
                    className="w-full p-2 border border-slate-300 rounded text-xs bg-white focus:outline-none focus:ring-1 focus:ring-blue-600"
                  >
                    <option value="Acres">Acres</option>
                    <option value="Hectares">Hectares</option>
                    <option value="Sq.Ft">Sq. Feet</option>
                    <option value="Cents">Cents</option>
                  </select>
                </div>

                {/* Land Classification */}
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Land Classification
                  </label>
                  <select
                    value={currentForm.landType || "Agricultural"}
                    onChange={(e) => onFormChange({ ...currentForm, landType: e.target.value })}
                    className="w-full p-2 border border-slate-300 rounded text-xs bg-white focus:outline-none focus:ring-1 focus:ring-blue-600"
                  >
                    <option value="Agricultural">Agricultural (Wet / Nanjai)</option>
                    <option value="Residential">Residential Plot / Settlement</option>
                    <option value="Commercial">Commercial / Retail</option>
                    <option value="Industrial">Industrial Zone</option>
                    <option value="Government">Government Poramboke</option>
                    <option value="Mixed Use">Mixed Use</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Acquisition Information */}
          <div className="gov-card">
            <div className="gov-card-header bg-slate-100">
              <span className="flex items-center space-x-2 text-blue-950 font-bold">
                <svg className="w-4 h-4 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span>SECTION 2: ACQUISITION INFORMATION</span>
              </span>
              <span className="text-[11px] text-slate-500">Project & Stakeholder Parameters</span>
            </div>

            <div className="p-4 space-y-3.5 text-xs">
              {/* Project Name */}
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Project Name <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  value={currentForm.projectName || ""}
                  onChange={(e) => onFormChange({ ...currentForm, projectName: e.target.value })}
                  placeholder="e.g. Chennai-Salem Greenfield Corridor (Pkg-1)"
                  className={`w-full p-2 border rounded text-xs focus:outline-none focus:ring-1 focus:ring-blue-600 ${
                    errors.projectName ? "border-red-500 bg-red-50" : "border-slate-300"
                  }`}
                />
                {errors.projectName && <p className="text-[10px] text-red-600 mt-0.5">{errors.projectName}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Acquiring Department */}
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Department</label>
                  <select
                    value={currentForm.department || "Highways & Minor Ports Department"}
                    onChange={(e) => onFormChange({ ...currentForm, department: e.target.value })}
                    className="w-full p-2 border border-slate-300 rounded text-xs bg-white focus:outline-none focus:ring-1 focus:ring-blue-600"
                  >
                    <option value="Highways & Minor Ports Department">Highways & Minor Ports Department</option>
                    <option value="Industries, Investment & Commerce">Industries, Investment & Commerce (SIPCOT / TIDCO)</option>
                    <option value="Water Resources Department">Water Resources Department (WRD)</option>
                    <option value="Energy Department">Energy Department (TANGEDCO / TANTRANSCO)</option>
                    <option value="Housing & Urban Development">Housing & Urban Development (CMDA / TNHB)</option>
                    <option value="Municipal Administration">Municipal Administration & Water Supply</option>
                  </select>
                </div>

                {/* Acquisition Purpose */}
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Acquisition Purpose</label>
                  <input
                    type="text"
                    value={currentForm.acquisitionPurpose || ""}
                    onChange={(e) => onFormChange({ ...currentForm, acquisitionPurpose: e.target.value })}
                    placeholder="e.g. Right-of-Way Carriageway Construction"
                    className="w-full p-2 border border-slate-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-blue-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* Expected Acquisition Date */}
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Expected Date
                  </label>
                  <input
                    type="date"
                    value={currentForm.expectedDate || "2026-12-31"}
                    onChange={(e) => onFormChange({ ...currentForm, expectedDate: e.target.value })}
                    className="w-full p-2 border border-slate-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-blue-600"
                  />
                </div>

                {/* Number of Land Owners */}
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Number of Owners
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="50"
                    value={currentForm.owners || 1}
                    onChange={(e) => onFormChange({ ...currentForm, owners: parseInt(e.target.value) || 1 })}
                    className="w-full p-2 border border-slate-300 rounded text-xs font-mono focus:outline-none focus:ring-1 focus:ring-blue-600"
                  />
                </div>

                {/* Estimated Compensation (₹ Lakhs) */}
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Estimated Comp. (₹ Lakhs)
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={currentForm.estimatedCompensation || 100}
                    onChange={(e) => onFormChange({ ...currentForm, estimatedCompensation: parseFloat(e.target.value) || 100 })}
                    className="w-full p-2 border border-slate-300 rounded text-xs font-mono focus:outline-none focus:ring-1 focus:ring-blue-600"
                  />
                </div>
              </div>

              {/* Project Priority */}
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Project Priority</label>
                <select
                  value={currentForm.projectPriority || "High (Cabinet Monitored)"}
                  onChange={(e) => onFormChange({ ...currentForm, projectPriority: e.target.value })}
                  className="w-full p-2 border border-slate-300 rounded text-xs bg-white focus:outline-none focus:ring-1 focus:ring-blue-600"
                >
                  <option value="High (Cabinet Monitored)">High (Cabinet / CM Special Projects Monitored)</option>
                  <option value="Medium (Priority Infrastructure)">Medium (Priority District Infrastructure)</option>
                  <option value="Standard">Standard Routine Acquisition</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Action Button Bar */}
        <div className="gov-card p-4 bg-slate-50 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-slate-600">
            <span className="font-semibold text-slate-800">Random Forest Ensemble v1.4</span> will analyze 8 risk dimensions and calculate delay probability.
          </div>

          <button
            type="submit"
            disabled={isAnalyzing}
            className="w-full sm:w-auto px-6 py-2.5 bg-blue-700 hover:bg-blue-800 active:bg-blue-900 text-white font-bold rounded text-xs tracking-wider uppercase shadow-md flex items-center justify-center space-x-2 transition disabled:opacity-50"
          >
            {isAnalyzing ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>ANALYZING LAND PARCEL...</span>
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span>START PREDICTIVE ANALYSIS</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* 5-Step Animated Processing Sequence Modal */}
      {isAnalyzing && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-md max-w-md w-full p-6 shadow-2xl border border-slate-300 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center mx-auto animate-pulse">
              <svg className="w-6 h-6 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            </div>

            <div>
              <div className="text-[11px] font-bold text-blue-700 uppercase tracking-widest">
                TN-LANDGUARD AI Inference Engine
              </div>
              <h2 className="text-base font-bold text-slate-900 mt-1">Executing Predictive Delay Assessment</h2>
            </div>

            {/* Sequence indicators */}
            <div className="space-y-2 text-left text-xs bg-slate-50 p-3 rounded border border-slate-200">
              {processingSteps.map((s) => {
                const isPassed = analysisStep > s.step;
                const isCurrent = analysisStep === s.step;

                return (
                  <div key={s.step} className="flex items-center space-x-2.5">
                    {isPassed ? (
                      <span className="w-4 h-4 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px] font-bold">
                        ✓
                      </span>
                    ) : isCurrent ? (
                      <span className="w-4 h-4 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-bold animate-ping">
                        •
                      </span>
                    ) : (
                      <span className="w-4 h-4 rounded-full bg-slate-300 text-slate-600 flex items-center justify-center text-[10px]">
                        {s.step}
                      </span>
                    )}
                    <span
                      className={`${
                        isCurrent
                          ? "font-bold text-blue-900"
                          : isPassed
                          ? "text-emerald-800 font-medium"
                          : "text-slate-400"
                      }`}
                    >
                      {s.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
