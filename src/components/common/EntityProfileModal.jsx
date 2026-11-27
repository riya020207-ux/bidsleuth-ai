import React from 'react';
import { X, Network, FileText, ShieldAlert } from 'lucide-react';
import { RiskBadge } from './RiskBadge';
import { EntityAvatar } from './EntityAvatar';
import { FACTOR_LABELS, getRiskColor, getRiskLevel } from '../../data/procurementData';

export function EntityProfileModal({
  entity,
  isOpen,
  onClose,
  anomalies,
  onInspectGraph,
  onOpenDoc,
}) {
  if (!isOpen || !entity) return null;

  const relatedAnomalies = anomalies.filter((a) => a.vendorId === entity.id);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-card"
        style={{ maxWidth: '680px' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            padding: '16px 20px',
            borderBottom: '1px solid #262757',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <EntityAvatar initials={entity.initials} />
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <h2 style={{ margin: 0, fontSize: '16px', fontWeight: 600 }}>{entity.name}</h2>
                <RiskBadge level={entity.riskLevel} />
              </div>
              <div style={{ fontSize: '11.5px', color: '#9ca3af', marginTop: '2px' }}>
                {entity.location}
              </div>
            </div>
          </div>

          <button type="button" onClick={onClose} className="inspector-close-btn">
            <X size={16} />
          </button>
        </div>

        <div style={{ padding: '18px 20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '18px' }}>
          {/* Quick Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
            <div style={{ background: '#17173a', padding: '10px 12px', borderRadius: '8px', border: '1px solid #262757' }}>
              <div style={{ fontSize: '10.5px', color: '#9ca3af' }}>Entity i-Score™</div>
              <div style={{ fontSize: '20px', fontWeight: 700, color: getRiskColor(entity.riskLevel) }}>
                {entity.iScore} / 100
              </div>
            </div>
            <div style={{ background: '#17173a', padding: '10px 12px', borderRadius: '8px', border: '1px solid #262757' }}>
              <div style={{ fontSize: '10.5px', color: '#9ca3af' }}>Contract Volume</div>
              <div style={{ fontSize: '20px', fontWeight: 700, color: '#f3f4f6' }}>
                {entity.contractVolume || '$244.8M'}
              </div>
            </div>
            <div style={{ background: '#17173a', padding: '10px 12px', borderRadius: '8px', border: '1px solid #262757' }}>
              <div style={{ fontSize: '10.5px', color: '#9ca3af' }}>Restrictions</div>
              <div style={{ fontSize: '13px', fontWeight: 600, color: '#fda4af', marginTop: '5px' }}>
                {entity.restrictions}
              </div>
            </div>
          </div>

          <div>
            <div style={{ fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}>
              Explainable Risk Intelligence Summary
            </div>
            <p style={{ margin: 0, fontSize: '12.5px', color: '#cbd5e1', lineHeight: 1.55 }}>
              {entity.summary}
            </p>
          </div>

          {/* Detailed Factors */}
          <div>
            <div style={{ fontSize: '12px', fontWeight: 600, marginBottom: '10px' }}>
              Factor Attribution Breakdown
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {FACTOR_LABELS.map(({ key, label }) => {
                const factor = entity.factors?.[key];
                if (!factor) return null;
                const lvl = getRiskLevel(factor.score);
                return (
                  <div
                    key={key}
                    style={{
                      background: '#17173a',
                      border: '1px solid #262757',
                      borderRadius: '7px',
                      padding: '10px 12px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <span style={{ fontSize: '12px', fontWeight: 600 }}>{label}</span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '12px', fontWeight: 700 }}>{factor.score}</span>
                        <RiskBadge level={lvl} />
                      </div>
                    </div>
                    <div style={{ fontSize: '11.5px', color: '#a1a7b5' }}>{factor.explanation}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Linked Anomalies & Evidence */}
          {relatedAnomalies.length > 0 && (
            <div>
              <div style={{ fontSize: '12px', fontWeight: 600, marginBottom: '8px' }}>
                Triggered Anomaly Signals ({relatedAnomalies.length})
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {relatedAnomalies.map((a) => (
                  <div
                    key={a.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '9px 12px',
                      background: '#17173a',
                      borderRadius: '7px',
                      border: '1px solid #262757',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <ShieldAlert size={14} color={getRiskColor(a.severity)} />
                      <span style={{ fontSize: '12px', fontWeight: 500 }}>{a.title}</span>
                    </div>
                    <button
                      type="button"
                      className="evidence-chip"
                      onClick={() => {
                        onOpenDoc(a.evidenceDocId);
                        onClose();
                      }}
                    >
                      <FileText size={11} />
                      <span>{a.evidencePage}</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div
          style={{
            padding: '12px 20px',
            borderTop: '1px solid #262757',
            background: '#10102a',
            display: 'flex',
            justifyContent: 'flex-end',
            gap: '10px',
          }}
        >
          <button type="button" className="btn-secondary-dark" onClick={onClose}>
            Close
          </button>
          <button
            type="button"
            className="btn-primary-indigo"
            onClick={() => {
              onInspectGraph(entity);
              onClose();
            }}
          >
            <Network size={14} />
            <span>Highlight in Relationship Graph</span>
          </button>
        </div>
      </div>
    </div>
  );
}
