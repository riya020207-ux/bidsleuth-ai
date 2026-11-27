import React, { useState, useRef, useEffect } from 'react';
import { Search, Bell, PanelRightOpen, AlertTriangle, ArrowUpRight } from 'lucide-react';
import { RiskBadge } from '../common/RiskBadge';

export function TopBar({
  activeView,
  onOpenSearch,
  anomalies = [],
  onSelectAnomaly,
  isDrawerOpen,
  onToggleDrawer,
}) {
  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const openAlerts = anomalies.filter((a) => a.status !== 'Dismissed');

  return (
    <header className="topbar">
      <div className="topbar-left">
        <div className="topbar-context-pill" title="Active Procurement Investigation Scope">
          <span className="topbar-context-dot" />
          <span>BidSleuth AI</span>
          <span style={{ color: '#525768' }}>·</span>
          <span style={{ color: '#e5e7eb', fontWeight: 500 }}>Metro Transit Authority (FY2026)</span>
        </div>
      </div>

      <div className="topbar-actions">
        <button
          type="button"
          className="topbar-icon-btn"
          onClick={onOpenSearch}
          title="Search vendors, tenders, PDFs & anomalies (Ctrl+K)"
          aria-label="Global search"
        >
          <Search size={17} strokeWidth={1.9} />
        </button>

        <div ref={notifRef} style={{ position: 'relative' }}>
          <button
            type="button"
            className="topbar-icon-btn"
            onClick={() => setNotifOpen((prev) => !prev)}
            title="Procurement Risk Alerts"
            aria-label="Notifications"
          >
            <Bell size={17} strokeWidth={1.9} />
            {openAlerts.length > 0 && (
              <span className="topbar-notif-count">{openAlerts.length}</span>
            )}
          </button>

          {notifOpen && (
            <div
              style={{
                position: 'absolute',
                top: '42px',
                right: 0,
                width: '340px',
                background: '#141432',
                border: '1px solid #28295c',
                borderRadius: '10px',
                boxShadow: '0 16px 40px rgba(0, 0, 0, 0.65)',
                zIndex: 80,
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  padding: '12px 14px',
                  borderBottom: '1px solid #242552',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span style={{ fontSize: '12px', fontWeight: 600, color: '#f3f4f6' }}>
                  Live Procurement Alerts
                </span>
                <span style={{ fontSize: '11px', color: '#9ca3af' }}>
                  {openAlerts.length} active
                </span>
              </div>
              <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                {openAlerts.slice(0, 5).map((alert) => (
                  <button
                    key={alert.id}
                    type="button"
                    onClick={() => {
                      onSelectAnomaly(alert);
                      setNotifOpen(false);
                    }}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      padding: '10px 14px',
                      borderBottom: '1px solid rgba(255,255,255,0.04)',
                      display: 'flex',
                      gap: '10px',
                      alignItems: 'flex-start',
                    }}
                  >
                    <AlertTriangle
                      size={14}
                      style={{
                        marginTop: '2px',
                        flexShrink: 0,
                        color: alert.severity === 'EXTRM' ? '#f43f5e' : '#f59e0b',
                      }}
                    />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '6px',
                          marginBottom: '3px',
                        }}
                      >
                        <span
                          style={{
                            fontSize: '11.5px',
                            fontWeight: 600,
                            color: '#f3f4f6',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {alert.vendorName}
                        </span>
                        <RiskBadge level={alert.severity} />
                      </div>
                      <div style={{ fontSize: '11px', color: '#a1a7b5', lineHeight: 1.35 }}>
                        {alert.title}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
              <div
                style={{
                  padding: '8px 14px',
                  background: '#10102a',
                  borderTop: '1px solid #242552',
                  display: 'flex',
                  justifyContent: 'flex-end',
                }}
              >
                <button
                  type="button"
                  onClick={() => {
                    onSelectAnomaly(openAlerts[0]);
                    setNotifOpen(false);
                  }}
                  style={{
                    fontSize: '11px',
                    color: '#a5b4fc',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  Open Anomaly Queue <ArrowUpRight size={12} />
                </button>
              </div>
            </div>
          )}
        </div>

        {!isDrawerOpen && (
          <button
            type="button"
            className="topbar-icon-btn"
            onClick={onToggleDrawer}
            title="Open Entity Inspector Drawer"
            aria-label="Open Entity Inspector"
            style={
              activeView === 'graph'
                ? { border: '1px solid #2d3042', background: '#1c1e29' }
                : undefined
            }
          >
            <PanelRightOpen size={16} />
          </button>
        )}
      </div>
    </header>
  );
}
