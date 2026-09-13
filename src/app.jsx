/**
 * TN-LANDGUARD Main React Application Shell
 * Tamil Nadu Land Acquisition Risk & Delay Prediction System
 * Smart India Hackathon 2026 Production Web Application
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header.jsx';
import { Sidebar } from './components/Sidebar.jsx';
import { NotificationDrawer } from './components/NotificationDrawer.jsx';
import { HelpGuideModal } from './components/HelpGuideModal.jsx';

import { Dashboard } from './pages/Dashboard.jsx';
import { LandSurvey } from './pages/LandSurvey.jsx';
import { LandProfile } from './pages/LandProfile.jsx';
import { RiskAnalysis } from './pages/RiskAnalysis.jsx';
import { PredictionResults } from './pages/PredictionResults.jsx';
import { EarlyWarnings } from './pages/EarlyWarnings.jsx';
import { HistoricalData } from './pages/HistoricalData.jsx';
import { GisMap } from './pages/GisMap.jsx';
import { Reports } from './pages/Reports.jsx';
import { AuditLog } from './pages/AuditLog.jsx';
import { Settings } from './pages/Settings.jsx';

import { runMLRiskAssessment } from './data/mlModel.js';
import {
  PRIORITY_CASES,
  SYSTEM_NOTIFICATIONS,
  SAMPLE_PRESETS
} from './data/mockData.js';

export function App() {
  const VALID_PAGES = [
    "dashboard",
    "land-survey",
    "land-profile",
    "risk-analysis",
    "results",
    "early-warnings",
    "historical-data",
    "map",
    "reports",
    "audit-log",
    "settings"
  ];

  // Universal URL Parser: Resolves both HTML5 pathname (/land-survey) and Hash (#/land-survey)
  const getInitialPage = () => {
    try {
      // 1. Check pathname (e.g. /risk-analysis or /land-survey)
      const rawPath = (window.location.pathname || "").replace(/^\/+/, "").replace(/\/+$/, "");
      if (VALID_PAGES.includes(rawPath)) {
        return rawPath;
      }
      // 2. Check hash (e.g. #/risk-analysis or #results)
      const hash = (window.location.hash || "").replace(/^#\/?/, "").split("?")[0];
      if (VALID_PAGES.includes(hash)) {
        return hash;
      }
    } catch (e) {
      console.warn("Routing initialization fallback:", e);
    }
    return "dashboard";
  };

  const [activePage, setActivePage] = useState(getInitialPage);
  const [apiNotice, setApiNotice] = useState("");
  const [activeRole, setActiveRole] = useState("Land Acquisition Officer");
  const [activeDistrict, setActiveDistrict] = useState("State-wide");
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  // Selected Survey & Active Form State
  const [selectedSurvey, setSelectedSurvey] = useState("123/4A");
  const [currentForm, setCurrentForm] = useState(SAMPLE_PRESETS[0].data);
  const [currentAssessment, setCurrentAssessment] = useState(() => runMLRiskAssessment(SAMPLE_PRESETS[0].data));

  // 5-Step ML Ingestion Animation State
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStep, setAnalysisStep] = useState(1);

  // Live state for early warnings & notifications
  const [warnings, setWarnings] = useState([
    {
      id: "EW-2026-081",
      priority: "CRITICAL",
      surveyNumber: "123/4A",
      district: "Chennai",
      taluk: "Ambattur",
      village: "Maduravoyal",
      projectName: "Chennai-Salem Greenfield Corridor",
      area: "2.45 Acres",
      riskScore: 82,
      predictedDelay: "8 Months",
      delayProbability: "78%",
      primaryCause: "Compensation dispute & multiple legal heir claims",
      recommendedAction: "Conduct early compensation verification and resolve pending claims before acquisition proceedings.",
      status: "Action Required",
      assignedOfficer: "Unassigned",
      dateDetected: "09 Sep 2026"
    },
    {
      id: "EW-2026-080",
      priority: "CRITICAL",
      surveyNumber: "87/2B",
      district: "Madurai",
      taluk: "Madurai South",
      village: "Avaniyapuram",
      projectName: "Madurai Airport Runway Expansion",
      area: "4.20 Acres",
      riskScore: 76,
      predictedDelay: "10 Months",
      delayProbability: "74%",
      primaryCause: "Section 3G Arbitration contestation in Sub-Court",
      recommendedAction: "Engage District Revenue Officer to initiate immediate settlement dialogue under Section 28.",
      status: "In Review",
      assignedOfficer: "P. Soundararajan (DRO)",
      dateDetected: "08 Sep 2026"
    },
    {
      id: "EW-2026-079",
      priority: "HIGH",
      surveyNumber: "45/6C",
      district: "Coimbatore",
      taluk: "Sulur",
      village: "Irugur",
      projectName: "Coimbatore Eastern Bypass Road",
      area: "1.80 Acres",
      riskScore: 71,
      predictedDelay: "6 Months",
      delayProbability: "68%",
      primaryCause: "Joint patta partition disputes and genealogy ambiguities",
      recommendedAction: "Deploy Special Tahsildar for joint field verification and legal heir settlement.",
      status: "Action Required",
      assignedOfficer: "A. Meenakshi Sundaram",
      dateDetected: "07 Sep 2026"
    },
    {
      id: "EW-2026-078",
      priority: "HIGH",
      surveyNumber: "112/3F",
      district: "Salem",
      taluk: "Omalur",
      village: "Karuppur",
      projectName: "Salem IT Park Access Expressway",
      area: "3.15 Acres",
      riskScore: 68,
      predictedDelay: "6 Months",
      delayProbability: "65%",
      primaryCause: "Tamil Nilam digital FMB boundary mismatch with field survey",
      recommendedAction: "Initiate urgent DGPS joint resurvey to align physical boundary stones with digital records.",
      status: "Assigned",
      assignedOfficer: "R. Vignesh (Tahsildar)",
      dateDetected: "06 Sep 2026"
    }
  ]);

  const [notifications, setNotifications] = useState(SYSTEM_NOTIFICATIONS);

  const [auditLogs, setAuditLogs] = useState([
    {
      id: "AUD-9021",
      user: "K. Ramanathan, IAS",
      role: "Land Acquisition Officer",
      action: "Risk Analysis & Prediction",
      surveyNumber: "123/4A",
      district: "Chennai",
      timestamp: "09 Sep 2026 14:32",
      status: "Completed",
      hash: "0x8f9c...b412",
      ip: "10.244.18.91"
    },
    {
      id: "AUD-9020",
      user: "M. Senthamizhan",
      role: "Data Officer",
      action: "Dataset Upload",
      surveyNumber: "land_history.csv",
      district: "State-wide",
      timestamp: "09 Sep 2026 13:45",
      status: "Successful",
      hash: "0x4a1e...e890",
      ip: "10.244.18.95"
    },
    {
      id: "AUD-9019",
      user: "P. Soundararajan",
      role: "District Collector",
      action: "Intervention Dispatched",
      surveyNumber: "87/2B",
      district: "Madurai",
      timestamp: "09 Sep 2026 11:15",
      status: "Dispatched",
      hash: "0x77c2...3a4f",
      ip: "10.244.22.14"
    },
    {
      id: "AUD-9018",
      user: "A. Meenakshi Sundaram",
      role: "Land Acquisition Officer",
      action: "Survey Assessment",
      surveyNumber: "45/6C",
      district: "Coimbatore",
      timestamp: "08 Sep 2026 16:50",
      status: "Completed",
      hash: "0x91d0...cc11",
      ip: "10.244.30.82"
    }
  ]);

  // Dashboard Aggregates
  const dashboardData = {
    kpis: {
      totalLandsAnalysed: 1284,
      lowRisk: 742,
      mediumRisk: 381,
      highRisk: 161,
      predictedDelays: 218,
      averageRiskScore: 48.7
    },
    districtStats: [
      { district: "Chennai", total: 210, high: 42, medium: 68, low: 100, avgScore: 56.4, avgDelay: "7.8 mo" },
      { district: "Coimbatore", total: 185, high: 28, medium: 55, low: 102, avgScore: 49.1, avgDelay: "5.6 mo" },
      { district: "Madurai", total: 160, high: 25, medium: 50, low: 85, avgScore: 51.3, avgDelay: "6.2 mo" },
      { district: "Salem", total: 140, high: 18, medium: 42, low: 80, avgScore: 46.8, avgDelay: "4.9 mo" },
      { district: "Tiruchirappalli", total: 135, high: 14, medium: 38, low: 83, avgScore: 44.2, avgDelay: "4.3 mo" },
      { district: "Tirunelveli", total: 120, high: 12, medium: 34, low: 74, avgScore: 43.5, avgDelay: "4.1 mo" },
      { district: "Thanjavur", total: 110, high: 9, medium: 30, low: 71, avgScore: 41.0, avgDelay: "3.8 mo" },
      { district: "Vellore", total: 124, high: 13, medium: 39, low: 72, avgScore: 45.3, avgDelay: "4.5 mo" },
      { district: "Kanchipuram", total: 98, high: 15, medium: 25, low: 58, avgScore: 50.2, avgDelay: "5.4 mo" }
    ],
    delayTrend: [
      { year: "2021", avgDelayMonths: 16.4, delayedCases: 412 },
      { year: "2022", avgDelayMonths: 15.8, delayedCases: 395 },
      { year: "2023", avgDelayMonths: 15.1, delayedCases: 370 },
      { year: "2024", avgDelayMonths: 14.6, delayedCases: 348 },
      { year: "2025", avgDelayMonths: 13.9, delayedCases: 290 },
      { year: "2026 (Pred)", avgDelayMonths: 12.4, delayedCases: 218 }
    ],
    topContributors: [
      { cause: "Compensation Issues", percentage: 32.4, cases: 416 },
      { cause: "Ownership Complexity", percentage: 24.8, cases: 318 },
      { cause: "Legal Disputes", percentage: 18.2, cases: 234 },
      { cause: "Land Record Issues", percentage: 11.5, cases: 148 },
      { cause: "Public Resistance", percentage: 6.8, cases: 87 },
      { cause: "Environmental Constraints", percentage: 3.7, cases: 47 },
      { cause: "Infrastructure Conflicts", percentage: 2.6, cases: 34 }
    ]
  };

  // Sync URL changes across all browsers & handle popstate for browser Back/Forward buttons
  useEffect(() => {
    const handleLocationChange = () => {
      try {
        const rawPath = (window.location.pathname || "").replace(/^\/+/, "").replace(/\/+$/, "");
        if (VALID_PAGES.includes(rawPath)) {
          setActivePage(rawPath);
          return;
        }
        const hash = (window.location.hash || "").replace(/^#\/?/, "").split("?")[0];
        if (VALID_PAGES.includes(hash)) {
          setActivePage(hash);
          return;
        }
        if (rawPath === "") {
          setActivePage("dashboard");
        }
      } catch (e) {}
    };

    window.addEventListener("popstate", handleLocationChange);
    window.addEventListener("hashchange", handleLocationChange);
    return () => {
      window.removeEventListener("popstate", handleLocationChange);
      window.removeEventListener("hashchange", handleLocationChange);
    };
  }, []);

  // Universal Navigation Handler
  const navigateTo = (pageId) => {
    setActivePage(pageId);
    setIsMobileNavOpen(false);

    try {
      const targetUrl = pageId === "dashboard" ? "/" : `/${pageId}`;
      if (window.history && window.history.pushState) {
        window.history.pushState({ page: pageId }, "", targetUrl);
      }
      window.location.hash = `#/${pageId}`;
    } catch (e) {
      window.location.hash = `#/${pageId}`;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCase = (surveyNo) => {
    setSelectedSurvey(surveyNo);
    const matchedPreset = SAMPLE_PRESETS.find(p => p.data.surveyNumber === surveyNo);
    if (matchedPreset) {
      setCurrentForm(matchedPreset.data);
      const res = runMLRiskAssessment(matchedPreset.data);
      setCurrentAssessment(res);
    }
  };

  // 5-Step ML Ingestion Pipeline Simulation
  const handleStartAnalysis = () => {
    setIsAnalyzing(true);
    setAnalysisStep(1);

    setTimeout(() => setAnalysisStep(2), 500);
    setTimeout(() => setAnalysisStep(3), 1000);
    setTimeout(() => setAnalysisStep(4), 1500);
    setTimeout(() => setAnalysisStep(5), 2000);

    setTimeout(() => {
      const assessmentResult = runMLRiskAssessment(currentForm);
      setCurrentAssessment(assessmentResult);
      setSelectedSurvey(currentForm.surveyNumber || "123/4A");
      setIsAnalyzing(false);

      // Append to live audit log
      setAuditLogs(prev => [
        {
          id: `AUD-${Math.floor(1000 + Math.random() * 9000)}`,
          user: "K. Ramanathan, IAS",
          role: activeRole,
          action: "Predictive Risk Model Execution",
          surveyNumber: assessmentResult.surveyNumber,
          district: assessmentResult.district,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          status: "Completed",
          hash: `0x${Math.random().toString(16).substr(2, 8)}`,
          ip: "10.244.18.91"
        },
        ...prev
      ]);

      navigateTo("risk-analysis");
    }, 2500);
  };

  const handleUpdateWarningStatus = (id, newStatus, assignedTo) => {
    setWarnings(prev => prev.map(w => {
      if (w.id === id) {
        return {
          ...w,
          status: newStatus,
          assignedOfficer: assignedTo || w.assignedOfficer
        };
      }
      return w;
    }));
  };

  const unreadCount = notifications.filter(n => !n.read).length;
  const criticalCount = warnings.filter(w => w.priority === "CRITICAL" && w.status !== "Resolved").length;

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 text-slate-900 font-sans antialiased overflow-x-hidden">
      {/* Global Official Header */}
      <Header
        activeRole={activeRole}
        onRoleChange={setActiveRole}
        activeDistrict={activeDistrict}
        onDistrictChange={setActiveDistrict}
        unreadCount={unreadCount}
        onToggleNotifications={() => setIsNotificationOpen(!isNotificationOpen)}
        onOpenHelp={() => setIsHelpOpen(true)}
        onNavigate={navigateTo}
        onToggleMobileNav={() => setIsMobileNavOpen(!isMobileNavOpen)}
        isMobileNavOpen={isMobileNavOpen}
      />

      {/* Demonstration / Fallback Notice Banner */}
      {apiNotice && (
        <div className="bg-amber-50 border-b border-amber-300 px-4 py-1.5 text-xs font-medium text-amber-900 flex items-center justify-between no-print">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
            <span>{apiNotice}</span>
          </div>
          <button onClick={() => setApiNotice("")} className="text-amber-700 hover:text-amber-950 font-bold px-1.5">✕</button>
        </div>
      )}

      {/* Main Body with Sidebar + Dynamic Page Content */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Navigation Sidebar (Desktop + Mobile Drawer) */}
        <Sidebar
          activePage={activePage}
          onNavigate={navigateTo}
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          criticalCount={criticalCount}
          isMobileOpen={isMobileNavOpen}
          onCloseMobile={() => setIsMobileNavOpen(false)}
        />

        {/* Dynamic Route Content */}
        <main className="flex-1 p-3.5 sm:p-5 md:p-6 overflow-y-auto overflow-x-hidden w-full max-w-full">
          {activePage === "dashboard" && (
            <Dashboard
              dashboardData={dashboardData}
              priorityCases={PRIORITY_CASES}
              onSelectCase={handleSelectCase}
              onNavigate={navigateTo}
            />
          )}

          {activePage === "land-survey" && (
            <LandSurvey
              currentForm={currentForm}
              onFormChange={setCurrentForm}
              onStartAnalysis={handleStartAnalysis}
              isAnalyzing={isAnalyzing}
              analysisStep={analysisStep}
            />
          )}

          {activePage === "land-profile" && (
            <LandProfile
              selectedSurvey={selectedSurvey}
              onSelectSurvey={handleSelectCase}
              onNavigate={navigateTo}
            />
          )}

          {activePage === "risk-analysis" && (
            <RiskAnalysis
              currentAssessment={currentAssessment}
              onNavigate={navigateTo}
            />
          )}

          {activePage === "results" && (
            <PredictionResults
              currentAssessment={currentAssessment}
              onNavigate={navigateTo}
            />
          )}

          {activePage === "early-warnings" && (
            <EarlyWarnings
              warnings={warnings}
              onSelectCase={handleSelectCase}
              onNavigate={navigateTo}
              onUpdateWarningStatus={handleUpdateWarningStatus}
            />
          )}

          {activePage === "historical-data" && (
            <HistoricalData onNavigate={navigateTo} />
          )}

          {activePage === "map" && (
            <GisMap
              onSelectCase={handleSelectCase}
              onNavigate={navigateTo}
            />
          )}

          {activePage === "reports" && (
            <Reports
              currentAssessment={currentAssessment}
              onNavigate={navigateTo}
            />
          )}

          {activePage === "audit-log" && (
            <AuditLog
              auditLogs={auditLogs}
              onNavigate={navigateTo}
            />
          )}

          {activePage === "settings" && (
            <Settings
              activeRole={activeRole}
              onRoleChange={setActiveRole}
              activeDistrict={activeDistrict}
              onDistrictChange={setActiveDistrict}
            />
          )}
        </main>
      </div>

      {/* Global Notification Drawer */}
      <NotificationDrawer
        isOpen={isNotificationOpen}
        onClose={() => setIsNotificationOpen(false)}
        notifications={notifications}
        onMarkAllRead={() => setNotifications(prev => prev.map(n => ({ ...n, read: true })))}
        onSelectCase={handleSelectCase}
        onNavigate={navigateTo}
      />

      {/* SIH Guide Modal */}
      <HelpGuideModal
        isOpen={isHelpOpen}
        onClose={() => setIsHelpOpen(false)}
      />
    </div>
  );
}
