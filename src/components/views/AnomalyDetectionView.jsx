import React, { useState, useMemo } from 'react';
import {
  ShieldAlert,
  Network,
  FileText,
  CheckCircle,
  Clock,
  XCircle,
} from 'lucide-react';
import { RiskBadge } from '../common/RiskBadge';
import { getRiskColor } from '../../data/procurementData';

export function AnomalyDetectionView({
  anomalies,
  onUpdateAnomalyStatus,
  vendors,
  onInspectVendorInGraph,
  onOpenEvidenceDoc,
  selectedAnomalyId,
  onSelectAnomalyId,
}) {
  const [typeFilter, setTypeFilter] = useState('All');
  const [severityFilter, setSeverityFilter] = useState('ALL');

  const types = ['All', ...Array.from(new Set(anomalies.map((a) => a.type)))];

  const filtered = useMemo(() => {
    return anomalies.filter((a) => {
      if (typeFilter !== 'All' && a.type !== typeFilter) return false;
      if (severityFilter !== 'ALL' && a.severity !== severityFilter) return false;
      return true;
    });
  }, [anomalies, typeFilter, severityFilter]);

  const activeAnomaly =
    filtered.find((a) => a.id === selectedAnomalyId) ||
    anomalies.find((a) => a.id === selectedAnomalyId) ||
    filtered[0];

  const linkedVendor = activeAnomaly
    ? vendors.find((v) => v.id === activeAnomaly.vendorId)
    : null;

  return (
    <div className="view-scroll">
      <div className="page-header-block">
        <div className="page-title-stack">
          <h1>Anomaly Detection</h1>
          <div className="page-subtitle">Explainable Collusion &amp; Bid Signals</div>
        </div>

        <div className="pill-tabs">
          {['ALL', 'EXTRM', 'HIGH', 'MED'].map((sev) => (
            <button
              key={sev}
              type="button"
              className={`pill-tab ${severityFilter === sev ? 'active' : ''}`}
              onClick={() => setSeverityFilter(sev)}
            >
              {sev}
            </button>
          ))}
        </div>
      </div>

      {/* Anomaly Type Filter Chips */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '18px' }}>
        {types.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTypeFilter(t)}
            style={{
              padding: '5px 12px',
              borderRadius: '999px',
              fontSize: '11.5px',
              fontWeight: 500,
              background: typeFilter === t ? '#2c2d5c' : '#1b1c26',
              border: `1px solid ${typeFilter === t ? '#4f52a0' : '#252734'}`,
              color: typeFilter === t ? '#ffffff' : '#a1a7b5',
            }}
          >
            {t}
          </button>
        ))}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.15fr 1fr',
          gap: '16px',
          alignItems: 'start',
        }}
      >
        {/* Anomaly List */}
        <div className="panel-card">
          <div className="panel-card-header">
            <h3 className="panel-card-title">Detected Signals ({filtered.length})</h3>
          </div>
          <div>
            {filtered.map((anom) => {
              const isSelected = activeAnomaly?.id === anom.id;
              return (
                <button
                  key={anom.id}
                  type="button"
                  onClick={() => onSelectAnomalyId(anom.id)}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '14px 16px',
                    borderBottom: '1px solid rgba(255,255,255,0.04)',
                    background: isSelected ? '#141432' : 'transparent',
                    borderLeft: isSelected ? '3px solid #f43f5e' : '3px solid transparent',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '10px',
                    }}
                  >
                    <span style={{ fontSize: '13px', fontWeight: 600, color: '#f3f4f6' }}>
                      {anom.title}
                    </span>
                    <RiskBadge level={anom.severity} />
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontSize: '11.5px',
                      color: '#9ca3af',
                    }}
                  >
                    <span>
                      {anom.vendorName} · {anom.tenderId}
                    </span>
                    <span>
                      {anom.exposure} ·{' '}
                      <strong style={{ color: '#e5e7eb' }}>{anom.status}</strong>
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Explainability Attribution Panel */}
        {activeAnomaly && (
          <div
            className="panel-card"
            style={{
              background: '#11112c',
              borderColor: '#262757',
            }}
          >
            <div
              className="panel-card-header"
              style={{ borderBottomColor: '#262757' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ShieldAlert size={16} color={getRiskColor(activeAnomaly.severity)} />
                <h3 className="panel-card-title">Signal Explainability</h3>
              </div>
              <span style={{ fontSize: '11.5px', color: '#c7d2fe', fontWeight: 600 }}>
                {activeAnomaly.confidence}% Confidence
              </span>
            </div>

            <div style={{ padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                  <RiskBadge level={activeAnomaly.severity} />
                  <span style={{ fontSize: '11.5px', color: '#9ca3af' }}>
                    {activeAnomaly.type} · {activeAnomaly.detectedAt}
                  </span>
                </div>
                <h4 style={{ margin: '0 0 6px', fontSize: '14.5px', color: '#f3f4f6' }}>
                  {activeAnomaly.title}
                </h4>
                <p style={{ margin: 0, fontSize: '12px', color: '#a1a7b5', lineHeight: 1.55 }}>
                  {activeAnomaly.summary}
                </p>
              </div>

              {/* Feature Attribution Bars */}
              <div
                style={{
                  borderTop: '1px solid #262757',
                  borderBottom: '1px solid #262757',
                  padding: '14px 0',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                }}
              >
                <div style={{ fontSize: '11.5px', fontWeight: 600, color: '#e5e7eb' }}>
                  Statistical &amp; Structural Attribution
                </div>
                {activeAnomaly.attributions.map((attr) => (
                  <div key={attr.label}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '11.5px',
                        marginBottom: '4px',
                      }}
                    >
                      <span style={{ color: '#e5e7eb' }}>{attr.label}</span>
                      <span style={{ color: '#38bdf8', fontWeight: 600 }}>{attr.weight}%</span>
                    </div>
                    <div className="factor-bar-track" style={{ marginBottom: '3px' }}>
                      <div
                        className="factor-bar-fill"
                        style={{
                          width: `${attr.weight}%`,
                          backgroundColor: getRiskColor(activeAnomaly.severity),
                        }}
                      />
                    </div>
                    <div style={{ fontSize: '11px', color: '#8e95ab' }}>{attr.detail}</div>
                  </div>
                ))}
              </div>

              {/* Evidence & Graph Actions */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                <button
                  type="button"
                  className="evidence-chip"
                  onClick={() => onOpenEvidenceDoc(activeAnomaly.evidenceDocId)}
                >
                  <FileText size={12} />
                  <span>Source: {activeAnomaly.evidencePage}</span>
                </button>

                {linkedVendor && (
                  <button
                    type="button"
                    className="btn-primary-indigo"
                    style={{ height: '28px', fontSize: '11.5px', padding: '0 10px' }}
                    onClick={() => onInspectVendorInGraph(linkedVendor)}
                  >
                    <Network size={12} />
                    <span>Inspect {linkedVendor.name}</span>
                  </button>
                )}
              </div>

              {/* Workflow Status Actions */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '8px',
                  paddingTop: '4px',
                }}
              >
                <button
                  type="button"
                  className="btn-drawer-outline"
                  onClick={() => onUpdateAnomalyStatus(activeAnomaly.id, 'Verified')}
                  style={
                    activeAnomaly.status === 'Verified'
                      ? { borderColor: '#10b981', color: '#6ee7b7' }
                      : undefined
                  }
                >
                  <CheckCircle size={12} />
                  <span>Verify</span>
                </button>
                <button
                  type="button"
                  className="btn-drawer-outline"
                  onClick={() => onUpdateAnomalyStatus(activeAnomaly.id, 'Under Review')}
                  style={
                    activeAnomaly.status === 'Under Review'
                      ? { borderColor: '#eab308', color: '#fde047' }
                      : undefined
                  }
                >
                  <Clock size={12} />
                  <span>Review</span>
                </button>
                <button
                  type="button"
                  className="btn-drawer-outline"
                  onClick={() => onUpdateAnomalyStatus(activeAnomaly.id, 'Dismissed')}
                  style={
                    activeAnomaly.status === 'Dismissed'
                      ? { borderColor: '#6b7280', color: '#9ca3af' }
                      : undefined
                  }
                >
                  <XCircle size={12} />
                  <span>Dismiss</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
