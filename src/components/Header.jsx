/**
 * Global Official Tamil Nadu Government Header
 * Government of Tamil Nadu - Revenue and Disaster Management Department
 * Application: TN-LANDGUARD (Responsive Web Application)
 */

import React from 'react';

export function Header({
  activeRole,
  onRoleChange,
  activeDistrict,
  onDistrictChange,
  unreadCount,
  onToggleNotifications,
  onOpenHelp,
  onNavigate,
  onToggleMobileNav,
  isMobileNavOpen
}) {
  return (
    <header className="no-print sticky top-0 z-40 w-full shadow-md">
      {/* Top Government Banner */}
      <div className="tn-gov-header-bg text-white px-3 sm:px-5 py-2 flex items-center justify-between gap-2">
        {/* Left: Hamburger (Mobile) + Official Emblem + Department Title */}
        <div className="flex items-center space-x-2 sm:space-x-3 min-w-0">
          {/* Mobile Navigation Drawer Toggle */}
          <button
            onClick={onToggleMobileNav}
            className="lg:hidden p-2 rounded bg-white/10 hover:bg-white/20 active:bg-white/30 text-white focus:outline-none focus:ring-2 focus:ring-amber-400 shrink-0 transition"
            aria-label="Toggle Navigation Menu"
            title="Open Menu"
          >
            {isMobileNavOpen ? (
              <svg className="w-5 h-5 text-amber-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>

          {/* Official Tamil Nadu Emblem */}
          <div
            onClick={() => onNavigate("dashboard")}
            className="flex items-center space-x-2.5 sm:space-x-3 cursor-pointer min-w-0 group"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/10 p-1 flex items-center justify-center border border-amber-400/50 shrink-0 shadow-xs group-hover:border-amber-300 transition">
              <svg viewBox="0 0 100 100" className="w-full h-full text-amber-400 fill-current">
                <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="3" />
                <path d="M50 12 L58 30 L78 30 L62 42 L68 62 L50 50 L32 62 L38 42 L22 30 L42 30 Z" fill="#FBBF24" opacity="0.9" />
                <rect x="42" y="55" width="16" height="30" fill="#FBBF24" />
                <polygon points="50,42 35,85 65,85" fill="#C28B14" />
                <circle cx="50" cy="32" r="4" fill="#FFFFFF" />
              </svg>
            </div>

            <div className="min-w-0">
              <div className="flex items-center space-x-1.5 leading-none">
                <span className="text-[11px] sm:text-xs text-amber-300 font-bold tracking-wider uppercase tamil-text">தமிழ்நாடு அரசு</span>
                <span className="text-[11px] sm:text-xs text-slate-300 hidden sm:inline">•</span>
                <span className="text-[11px] sm:text-xs text-slate-200 font-medium tracking-wide hidden sm:inline">Government of Tamil Nadu</span>
              </div>
              <h1 className="text-xs sm:text-sm font-bold tracking-tight text-white truncate mt-0.5">
                Revenue & Disaster Management Dept
              </h1>
              <div className="flex items-center space-x-1.5 mt-0.5">
                <span className="bg-blue-600/80 text-blue-100 text-[9px] sm:text-[10px] font-bold px-1.5 py-0.2 rounded border border-blue-400/30 shrink-0">
                  TN-LANDGUARD
                </span>
                <span className="text-[10px] text-slate-300 hidden md:inline truncate">
                  Predictive Land Acquisition Risk & Delay Detection System
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Quick Controls, District, Notifications, Role, Guide */}
        <div className="flex items-center space-x-1.5 sm:space-x-3 shrink-0">
          {/* SIH Tag */}
          <div className="hidden xl:flex items-center space-x-1.5 bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2 py-0.5 rounded text-[11px] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
            <span>SIH 2026</span>
          </div>

          {/* District Selector */}
          <div className="flex items-center space-x-1 bg-slate-800/90 px-2 py-1 rounded border border-slate-700 text-xs shadow-xs">
            <span className="text-slate-400 hidden md:inline text-[11px]">District:</span>
            <select
              value={activeDistrict}
              onChange={(e) => onDistrictChange(e.target.value)}
              className="bg-transparent text-white font-medium focus:outline-none cursor-pointer text-xs max-w-[100px] sm:max-w-[130px] md:max-w-none truncate"
              aria-label="Filter District"
            >
              <option value="State-wide" className="bg-slate-900 text-white">All Districts (State)</option>
              <option value="Chennai" className="bg-slate-900 text-white">Chennai</option>
              <option value="Coimbatore" className="bg-slate-900 text-white">Coimbatore</option>
              <option value="Madurai" className="bg-slate-900 text-white">Madurai</option>
              <option value="Salem" className="bg-slate-900 text-white">Salem</option>
              <option value="Tiruchirappalli" className="bg-slate-900 text-white">Tiruchirappalli</option>
              <option value="Tirunelveli" className="bg-slate-900 text-white">Tirunelveli</option>
              <option value="Thanjavur" className="bg-slate-900 text-white">Thanjavur</option>
              <option value="Vellore" className="bg-slate-900 text-white">Vellore</option>
              <option value="Kanchipuram" className="bg-slate-900 text-white">Kanchipuram</option>
              <option value="Tiruvallur" className="bg-slate-900 text-white">Tiruvallur</option>
            </select>
          </div>

          {/* Notification Trigger */}
          <button
            onClick={onToggleNotifications}
            className="relative p-1.5 sm:p-2 rounded bg-slate-800/90 hover:bg-slate-700 active:bg-slate-600 text-slate-200 border border-slate-700 transition"
            title="System Alerts & Early Warnings"
            aria-label="Alerts"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center border border-slate-900 animate-bounce">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Help Guide Trigger */}
          <button
            onClick={onOpenHelp}
            className="p-1.5 sm:p-2 rounded bg-slate-800/90 hover:bg-slate-700 active:bg-slate-600 text-slate-200 border border-slate-700 transition flex items-center space-x-1 text-xs"
            title="SIH 2026 Presentation & Architecture Guide"
          >
            <svg className="w-4 h-4 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="hidden sm:inline">Guide</span>
          </button>

          {/* Officer Profile & Role Selector */}
          <div className="flex items-center space-x-1.5 sm:space-x-2 pl-1 sm:pl-2 border-l border-slate-700">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-blue-700 text-white font-bold flex items-center justify-center text-xs border border-blue-400 shadow-xs shrink-0">
              LA
            </div>
            <div className="hidden lg:block text-left text-xs">
              <div className="font-semibold text-slate-100 flex items-center space-x-1">
                <span>K. Ramanathan, IAS</span>
              </div>
              <div className="text-[10px] text-slate-300">
                <select
                  value={activeRole}
                  onChange={(e) => onRoleChange(e.target.value)}
                  className="bg-transparent text-amber-300 font-medium focus:outline-none cursor-pointer"
                >
                  <option value="Land Acquisition Officer" className="bg-slate-900 text-white">Land Acquisition Officer</option>
                  <option value="District Collector" className="bg-slate-900 text-white">District Collector / DRO</option>
                  <option value="Data Officer" className="bg-slate-900 text-white">Data Officer</option>
                  <option value="Administrator" className="bg-slate-900 text-white">System Administrator</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sub-bar / Quick Status Ticker */}
      <div className="tn-sub-bar text-slate-300 px-3 sm:px-5 py-1 text-[11px] flex items-center justify-between gap-2 overflow-hidden">
        <div className="flex items-center space-x-2 overflow-hidden min-w-0">
          <span className="font-semibold text-amber-400 uppercase tracking-wider flex items-center space-x-1 shrink-0">
            <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse"></span>
            <span className="text-[10px] sm:text-[11px]">Live ML Engine:</span>
          </span>
          <span className="text-slate-200 truncate text-[10px] sm:text-[11px]">
            Random Forest v1.4 Active • 12,480 TN Land Records Loaded • Cross-Browser Universal
          </span>
        </div>
        <div className="hidden md:flex items-center space-x-2 text-[10px] text-slate-400 shrink-0">
          <span>State Data Center: <strong className="text-emerald-400 font-bold">Online</strong></span>
          <span>•</span>
          <span>Secured HTTPS / GOV-VPN</span>
        </div>
      </div>
    </header>
  );
}
