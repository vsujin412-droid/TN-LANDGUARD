/**
 * SIH 2026 Presentation & System Guide Modal
 */

export function HelpGuideModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-md max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-300">
        {/* Header */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between border-b-2 border-amber-400">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <div className="text-xs font-bold text-amber-400 uppercase tracking-widest">Smart India Hackathon 2026</div>
              <h2 className="text-base sm:text-lg font-bold">TN-LANDGUARD: Operational & Architectural Guide</h2>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs sm:text-sm text-slate-700 leading-relaxed">
          {/* Section 1: Problem Statement & Mission */}
          <div className="p-4 bg-blue-50 border border-blue-200 rounded">
            <h3 className="font-bold text-blue-950 text-sm flex items-center space-x-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-blue-600"></span>
              <span>Problem Statement & Core Purpose</span>
            </h3>
            <p className="text-blue-900 text-xs">
              <strong>“Predictive Analytics System for Early Detection of Land Acquisition Delays”</strong>
              <br />
              TN-LANDGUARD acts as an early warning and decision-support platform for the Revenue Department & Land Acquisition Officers of Tamil Nadu to predict delays before they stall vital state infrastructure projects.
            </p>
          </div>

          {/* Section 2: The 6 Core Operational Questions */}
          <div>
            <h3 className="font-bold text-slate-900 text-sm mb-2 border-b border-slate-200 pb-1">
              The 6 Core Operational Questions Solved:
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 bg-slate-50 border rounded">
                <span className="font-bold text-blue-700">1. WHICH LAND?</span>
                <p className="text-slate-600 mt-0.5">Cadastral identification via District, Taluk, Village, Survey & Sub-division numbers.</p>
              </div>
              <div className="p-2.5 bg-slate-50 border rounded">
                <span className="font-bold text-blue-700">2. WHAT IS THE RISK?</span>
                <p className="text-slate-600 mt-0.5">Risk Score (0–100) and Classification (LOW 0–35, MEDIUM 36–65, HIGH 66–100).</p>
              </div>
              <div className="p-2.5 bg-slate-50 border rounded">
                <span className="font-bold text-blue-700">3. WHY IS IT RISKY?</span>
                <p className="text-slate-600 mt-0.5">Explainable AI (XAI) multi-factor attribution across 8 risk dimensions.</p>
              </div>
              <div className="p-2.5 bg-slate-50 border rounded">
                <span className="font-bold text-blue-700">4. WHAT IS THE PROBABILITY?</span>
                <p className="text-slate-600 mt-0.5">Statistical probability of schedule overrun calculated via Random Forest ensemble.</p>
              </div>
              <div className="p-2.5 bg-slate-50 border rounded">
                <span className="font-bold text-blue-700">5. HOW LONG COULD THE DELAY BE?</span>
                <p className="text-slate-600 mt-0.5">Predicted timeline slippage range (e.g. 6–12 Months).</p>
              </div>
              <div className="p-2.5 bg-slate-50 border rounded">
                <span className="font-bold text-blue-700">6. WHAT SHOULD THE OFFICER DO?</span>
                <p className="text-slate-600 mt-0.5">Prescribed statutory preventive administrative actions (Section 28 LPC, DGPS survey, etc.).</p>
              </div>
            </div>
          </div>

          {/* Section 3: ML Engine Architecture */}
          <div>
            <h3 className="font-bold text-slate-900 text-sm mb-2 border-b border-slate-200 pb-1">
              Machine Learning & Explainable AI Architecture:
            </h3>
            <div className="bg-slate-900 text-slate-200 p-3.5 rounded font-mono text-[11px] leading-relaxed overflow-x-auto">
              <div>Historical Records (12,480 Cases) → Feature Cleaning & Preprocessing</div>
              <div>&nbsp;&nbsp;↓ Multi-Factor Feature Matrix (8 Core Dimensions):</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;• Compensation Disputes & Solatium Gaps (24.2% weight)</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;• Ownership Complexity & Joint Title Genealogy (18.6% weight)</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;• Historical Corridor Delay Precedents (15.8% weight)</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;• Pending Legal Writs & Injunctions (13.4% weight)</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;• Tamil Nilam Digital FMB Boundary Discrepancies (11.5% weight)</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;• Public Resistance & Livelihood Factors (7.8% weight)</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;• Infrastructure Utility Shifts & Environmental Clearances (8.7% weight)</div>
              <div>&nbsp;&nbsp;↓ Random Forest Classifier (100 Decision Trees, Gini Impurity)</div>
              <div>&nbsp;&nbsp;↓ Output: Risk Score (0-100), Classification Band, Delay Months, XAI SHAP Attribution</div>
            </div>
          </div>

          {/* Section 4: Demo Walkthrough Flow */}
          <div className="p-3 bg-amber-50 border border-amber-200 rounded text-xs">
            <span className="font-bold text-amber-900 block mb-1">Recommended Live SIH Demonstration Flow:</span>
            <ol className="list-decimal list-inside space-y-1 text-amber-950">
              <li><strong>Dashboard:</strong> Review statewide KPIs, donut risk distribution, district analysis bar chart, and high-risk priority table.</li>
              <li><strong>Land Survey:</strong> Click a quick preset (e.g. <em>Sample 1: Chennai Maduravoyal Parcel</em>) and hit <em>Start Predictive Analysis</em> to watch the 5-step ML simulation.</li>
              <li><strong>Risk Analysis & Results:</strong> View the Analytical Risk Radar and Explainable AI feature importance attribution.</li>
              <li><strong>Early Warnings & Reports:</strong> Inspect actionable preventive government directives and export the official Tamil Nadu Government PDF report.</li>
            </ol>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-100 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-blue-700 hover:bg-blue-800 text-white font-semibold rounded text-xs transition"
          >
            Close Guide
          </button>
        </div>
      </div>
    </div>
  );
}
