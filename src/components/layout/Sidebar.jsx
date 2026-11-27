import React from 'react';
import {
  Home,
  Network,
  FileUp,
  ShieldAlert,
  FileCheck2,
  HelpCircle,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Investigation Dashboard', icon: Home },
  { id: 'graph', label: 'Vendor Relationship Graph', icon: Network },
  { id: 'pdf', label: 'PDF Document Intelligence', icon: FileUp },
  { id: 'anomalies', label: 'Anomaly Detection', icon: ShieldAlert, hasBadge: true },
  { id: 'reports', label: 'Evidence Investigation Reports', icon: FileCheck2 },
];

export function Sidebar({ activeView, onSelectView, openAnomalyCount = 0, onOpenHelp }) {
  return (
    <aside className="sidebar" aria-label="Primary navigation">
      <button
        type="button"
        className="sidebar-brand"
        onClick={() => onSelectView('graph')}
        title="BidSleuth AI — Procurement Intelligence"
      >
        {/* Geometric circular monogram matching the reference top-left emblem */}
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <circle cx="14" cy="14" r="12.5" stroke="#e5e7eb" strokeWidth="1.8" />
          <path
            d="M14 5.5v17M8.5 9.5l11 9M19.5 9.5l-11 9"
            stroke="#e5e7eb"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="14" cy="14" r="3" fill="#121319" stroke="#f43f5e" strokeWidth="1.6" />
        </svg>
      </button>

      <nav className="sidebar-nav">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={`sidebar-item ${isActive ? 'active' : ''}`}
              onClick={() => onSelectView(item.id)}
              aria-label={item.label}
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon size={18} strokeWidth={1.9} />
              {item.hasBadge && openAnomalyCount > 0 && <span className="nav-badge-dot" />}
              <span className="sidebar-tooltip">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <button
          type="button"
          className="sidebar-item"
          onClick={onOpenHelp}
          aria-label="Methodology & Scoring Guide"
        >
          <HelpCircle size={17} strokeWidth={1.8} />
          <span className="sidebar-tooltip">i-Score™ Methodology</span>
        </button>
      </div>
    </aside>
  );
}
