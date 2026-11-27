import React from 'react';
import { RotateCcw } from 'lucide-react';

const RISK_FILTERS = [
  { key: 'EXTRM', label: 'Extreme Risk', color: '#e11d48' },
  { key: 'HIGH', label: 'High Risk', color: '#f97316' },
  { key: 'MED', label: 'Medium Risk', color: '#eab308' },
  { key: 'LOW', label: 'Low Risk', color: '#10b981' },
];

export function GraphFilterPanel({
  isOpen,
  maxScore,
  onMaxScoreChange,
  enabledRisks,
  onToggleRisk,
  showOrbitalRings,
  onToggleOrbitalRings,
  visibleNodeCount,
  onResetFilters,
}) {
  if (!isOpen) return null;

  return (
    <div className="graph-filter-panel">
      <button type="button" className="filter-reset-btn" onClick={onResetFilters}>
        <RotateCcw size={12} />
        <span>Reset Filters</span>
      </button>

      <div>
        <div className="filter-section-label">
          <span>Visible Nodes</span>
          <span className="filter-cyan-val">{visibleNodeCount}</span>
        </div>
        <div style={{ fontSize: '10.5px', color: '#6e7485' }}>
          Tier 1–3 procurement universe
        </div>
      </div>

      <div>
        <div className="filter-section-label">
          <span>i-Score Threshold</span>
          <span className="filter-cyan-val">0 – {maxScore}</span>
        </div>
        <div className="risk-spectrum-bar" />
        <input
          type="range"
          min={10}
          max={100}
          value={maxScore}
          onChange={(e) => onMaxScoreChange(Number(e.target.value))}
          className="filter-range-input"
          aria-label="Filter by maximum i-Score"
        />
      </div>

      <div>
        <div className="filter-section-label">
          <span>Risk Exposure</span>
        </div>
        <div className="filter-checkbox-list">
          {RISK_FILTERS.map((item) => (
            <label key={item.key} className="filter-checkbox-row">
              <span className="filter-checkbox-left">
                <span className="filter-dot" style={{ backgroundColor: item.color }} />
                <span>{item.label}</span>
              </span>
              <input
                type="checkbox"
                checked={enabledRisks.includes(item.key)}
                onChange={() => onToggleRisk(item.key)}
                style={{ accentColor: item.color, cursor: 'pointer' }}
              />
            </label>
          ))}
        </div>
      </div>

      <div style={{ borderTop: '1px solid #252734', paddingTop: '10px' }}>
        <div className="filter-section-label">
          <span>Graph Layers</span>
        </div>
        <label className="filter-checkbox-row">
          <span>Show Tier 2–3 Orbital Rings</span>
          <input
            type="checkbox"
            checked={showOrbitalRings}
            onChange={(e) => onToggleOrbitalRings(e.target.checked)}
            style={{ accentColor: '#38bdf8', cursor: 'pointer' }}
          />
        </label>
      </div>
    </div>
  );
}
