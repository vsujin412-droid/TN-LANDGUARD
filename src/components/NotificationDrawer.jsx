/**
 * System Early Warnings & Alerts Notification Drawer
 */

export function NotificationDrawer({ isOpen, onClose, notifications, onMarkAllRead, onSelectCase, onNavigate }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/50 backdrop-blur-xs flex justify-end">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-slate-300">
        {/* Header */}
        <div className="bg-slate-900 text-white px-4 py-3 flex items-center justify-between border-b border-amber-500">
          <div className="flex items-center space-x-2">
            <svg className="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <div>
              <h2 className="text-sm font-bold">System Alerts & Notifications</h2>
              <div className="text-[11px] text-slate-300">Real-time Acquisition Delay Early Warnings</div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Actions bar */}
        <div className="px-4 py-2 bg-slate-100 border-b border-slate-200 flex items-center justify-between text-xs">
          <span className="font-semibold text-slate-700">{notifications.length} Active System Notifications</span>
          <button
            onClick={onMarkAllRead}
            className="text-blue-700 hover:text-blue-900 font-semibold text-[11px]"
          >
            Mark all as read
          </button>
        </div>

        {/* Notification items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {notifications.map((n) => {
            const isCritical = n.type === "critical";
            const isWarning = n.type === "warning";
            const isSuccess = n.type === "success";

            return (
              <div
                key={n.id}
                className={`p-3 rounded border text-xs transition cursor-pointer ${
                  isCritical
                    ? "bg-red-50 border-red-200 hover:bg-red-100/80"
                    : isWarning
                    ? "bg-amber-50 border-amber-200 hover:bg-amber-100/80"
                    : isSuccess
                    ? "bg-emerald-50 border-emerald-200 hover:bg-emerald-100/80"
                    : "bg-slate-50 border-slate-200 hover:bg-slate-100"
                } ${!n.read ? "border-l-4 border-l-blue-600 shadow-xs" : "opacity-80"}`}
                onClick={() => {
                  if (n.surveyNumber) {
                    onSelectCase(n.surveyNumber);
                    onNavigate("land-profile");
                  } else {
                    onNavigate("early-warnings");
                  }
                  onClose();
                }}
              >
                <div className="flex items-center justify-between mb-1">
                  <span
                    className={`font-bold text-[10px] px-1.5 py-0.5 rounded uppercase tracking-wider ${
                      isCritical
                        ? "bg-red-600 text-white"
                        : isWarning
                        ? "bg-amber-500 text-white"
                        : isSuccess
                        ? "bg-emerald-600 text-white"
                        : "bg-slate-600 text-white"
                    }`}
                  >
                    {n.type}
                  </span>
                  <span className="text-[10px] text-slate-500">{n.timestamp}</span>
                </div>
                <div className="font-semibold text-slate-900 mb-0.5">{n.title}</div>
                <div className="text-slate-600 text-[11px] leading-relaxed">{n.message}</div>
                <div className="mt-2 text-[10px] text-blue-700 font-bold flex items-center space-x-1">
                  <span>Take Preventive Action</span>
                  <span>→</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-100 border-t border-slate-200 flex justify-between items-center text-xs">
          <button
            onClick={() => {
              onNavigate("early-warnings");
              onClose();
            }}
            className="w-full py-2 bg-blue-700 hover:bg-blue-800 text-white font-semibold rounded text-center transition"
          >
            View Full Early Warning Center
          </button>
        </div>
      </div>
    </div>
  );
}
