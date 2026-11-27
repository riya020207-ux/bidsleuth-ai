import React, { useState } from 'react';
import { X, ArrowRight, Lock, Unlock, ChevronDown, FileText, Check } from 'lucide-react';
import { FACTOR_LABELS, getRiskColor, getRiskLevel } from '../../data/procurementData';
import { EntityAvatar } from '../common/EntityAvatar';
import { IScoreGauge } from '../common/IScoreGauge';
import { RiskBadge } from '../common/RiskBadge';

export function RightInspectorDrawer({
  entity,
  isOpen,
  onClose,
  onViewProfile,
  flaggedIds,
  onToggleFlag,
  watchlistGroups,
  onAddToGroup,
  onOpenEvidence,
}) {
  const [selectedFactor, setSelectedFactor] = useState('pricing');
  const [groupMenuOpen, setGroupMenuOpen] = useState(false);

  if (!isOpen || !entity) return null;

  const isFlagged = flaggedIds.includes(entity.id);
  const currentGroup = watchlistGroups[entity.id] || null;
  const factors = entity.factors || {};

  return (
    <aside className="inspector-drawer" aria-label="Entity Risk Inspector">
      <div className="inspector-close-row">
        <button
          type="button"
          className="inspector-close-btn"
          onClick={onClose}
          title="Close Inspector"
          aria-label="Close Inspector"
        >
          <X size={15} />
        </button>
      </div>

      {/* Header matching reference screenshot */}
      <div className="inspector-header">
        <div className="inspector-entity-row">
          <EntityAvatar initials={entity.initials} />
          <div className="inspector-entity-meta">
            <h2>{entity.name}</h2>
            <p>{entity.location}</p>
          </div>
        </div>

        <button
          type="button"
          className="btn-view-profile"
          onClick={() => onViewProfile(entity)}
        >
          <span>View Profile</span>
          <ArrowRight size={13} />
        </button>

        <div className="inspector-secondary-actions" style={{ position: 'relative' }}>
          <button
            type="button"
            className={`btn-drawer-outline ${isFlagged ? 'flagged' : ''}`}
            onClick={() => onToggleFlag(entity.id)}
          >
            {isFlagged ? <Unlock size={12} /> : <Lock size={12} />}
            <span>{isFlagged ? 'Audit Locked' : 'Lock Case'}</span>
          </button>

          <button
            type="button"
            className="btn-drawer-outline"
            onClick={() => setGroupMenuOpen((prev) => !prev)}
          >
            <span>{currentGroup ? currentGroup : 'Add to Group'}</span>
            <ChevronDown size={12} />
          </button>

          {groupMenuOpen && (
            <div
              style={{
                position: 'absolute',
                top: '38px',
                right: 0,
                width: '175px',
                background: '#181940',
                border: '1px solid #323470',
                borderRadius: '7px',
                boxShadow: '0 12px 28px rgba(0, 0, 0, 0.65)',
                zIndex: 60,
                padding: '4px',
              }}
            >
              {['Collusion Watchlist', 'Debarment Queue', 'Cleared Suppliers'].map((grp) => (
                <button
                  key={grp}
                  type="button"
                  onClick={() => {
                    onAddToGroup(entity.id, grp);
                    setGroupMenuOpen(false);
                  }}
                  style={{
                    width: '100%',
                    padding: '7px 9px',
                    borderRadius: '5px',
                    textAlign: 'left',
                    fontSize: '11.5px',
                    color: currentGroup === grp ? '#ffffff' : '#c7cbe6',
                    background: currentGroup === grp ? '#2c2d5c' : 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span>{grp}</span>
                  {currentGroup === grp && <Check size={12} />}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Circular i-Score Gauge */}
      <div className="inspector-gauge-section">
        <div className="inspector-gauge-title">Entity i-Score™</div>
        <IScoreGauge score={entity.iScore} level={entity.riskLevel} />
        <div className="gauge-benchmark-note">
          i-Score vs.{' '}
          <button
            type="button"
            className="gauge-benchmark-link"
            onClick={() => onViewProfile(entity)}
          >
            Sector average
          </button>
          <div style={{ fontSize: '10.5px', color: '#8e95ab', marginTop: '3px', textAlign: 'center' }}>
            {entity.benchmarkDelta}
          </div>
        </div>
      </div>

      {/* 5 Horizontal Factor Breakdown Rows */}
      <div className="inspector-factors">
        {FACTOR_LABELS.map(({ key, label }) => {
          const factor = factors[key] || { score: 70, explanation: 'No anomaly signals recorded.' };
          const lvl = getRiskLevel(factor.score);
          const color = getRiskColor(lvl);
          const isSelected = selectedFactor === key;

          return (
            <div key={key}>
              <div
                className={`factor-row ${isSelected ? 'selected' : ''}`}
                onClick={() => setSelectedFactor(key)}
                title="Click to inspect AI attribution"
              >
                <span className="factor-label">{label}</span>
                <span className="factor-score">{factor.score}</span>
                <RiskBadge level={lvl} />
                <div className="factor-bar-track">
                  <div
                    className="factor-bar-fill"
                    style={{
                      width: `${factor.score}%`,
                      backgroundColor: color,
                    }}
                  />
                </div>
              </div>
              {isSelected && (
                <div className="factor-explain-box">
                  <strong style={{ color: '#e5e7eb', fontWeight: 600 }}>{label} Attribution: </strong>
                  {factor.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Restrictions Row */}
      <div className="inspector-restrictions">
        <span className="inspector-restrictions-label">Restrictions</span>
        <span
          className="inspector-restrictions-val"
          style={
            entity.restrictions && entity.restrictions !== 'No restrictions'
              ? { color: '#fda4af', fontWeight: 500 }
              : undefined
          }
        >
          {entity.restrictions || 'No restrictions'}
        </span>
      </div>

      {/* Summary & Linked PDF Evidence */}
      <div className="inspector-summary">
        <h3>Summary</h3>
        <p>{entity.summary}</p>

        {entity.evidenceRefs && entity.evidenceRefs.length > 0 && (
          <div className="inspector-evidence-chips">
            {entity.evidenceRefs.map((ref, idx) => (
              <button
                key={idx}
                type="button"
                className="evidence-chip"
                onClick={() => onOpenEvidence(ref.docId, ref.anomalyId)}
              >
                <FileText size={11} />
                <span>{ref.label}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}
