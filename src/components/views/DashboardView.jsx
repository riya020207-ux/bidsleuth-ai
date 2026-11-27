import React, { useState, useMemo } from 'react';
import {
  TrendingDown,
  ShieldAlert,
  FileSearch,
  Network,
  ArrowUpRight,
  Search,
} from 'lucide-react';
import { RiskBadge } from '../common/RiskBadge';
import { getRiskColor } from '../../data/procurementData';

export function DashboardView({
  vendors,
  anomalies,
  documents,
  selectedEntity,
  onSelectEntity,
  onNavigateGraph,
  onNavigateView,
}) {
  const [riskFilter, setRiskFilter] = useState('ALL');
  const [search, setSearch] = useState('');

  const filteredVendors = useMemo(() => {
    const q = search.trim().toLowerCase();
    return vendors
      .filter((v) => riskFilter === 'ALL' || v.riskLevel === riskFilter)
      .filter(
        (v) =>
          !q ||
          v.name.toLowerCase().includes(q) ||
          v.location.toLowerCase().includes(q) ||
          v.restrictions.toLowerCase().includes(q)
      )
      .sort((a, b) => a.iScore - b.iScore);
  }, [vendors, riskFilter, search]);

  const counts = useMemo(() => {
    return {
      EXTRM: vendors.filter((v) => v.riskLevel === 'EXTRM').length,
      HIGH: vendors.filter((v) => v.riskLevel === 'HIGH').length,
      MED: vendors.filter((v) => v.riskLevel === 'MED').length,
      LOW: vendors.filter((v) => v.riskLevel === 'LOW').length,
    };
  }, [vendors]);

  const totalClauses = documents.reduce((acc, d) => acc + d.clauses.length, 0);

  return (
    <div className="view-scroll">
      <div className="page-header-block">
        <div className="page-title-stack">
          <h1>Investigations</h1>
          <div className="page-subtitle">Procurement Overview</div>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn-secondary-dark"
            onClick={() => onNavigateView('pdf')}
          >
            <FileSearch size={14} />
            <span>Upload Tender PDF</span>
          </button>
          <button
            type="button"
            className="btn-primary-indigo"
            onClick={() => onNavigateGraph(selectedEntity)}
          >
            <Network size={14} />
            <span>Open Relationship Graph</span>
          </button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-card-top">
            <span>Audited Contract Portfolio</span>
            <TrendingDown size={15} color="#38bdf8" />
          </div>
          <div className="kpi-value">$244.8M</div>
          <div className="kpi-meta">14 active public tenders · 12 prime entities</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-card-top">
            <span>Flagged Collusion Exposure</span>
            <ShieldAlert size={15} color="#f43f5e" />
          </div>
          <div className="kpi-value" style={{ color: '#f43f5e' }}>
            $101.8M
          </div>
          <div className="kpi-meta">
            {anomalies.filter((a) => a.severity === 'EXTRM').length} extreme ·{' '}
            {anomalies.filter((a) => a.severity === 'HIGH').length} high severity flags
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-card-top">
            <span>Portfolio Integrity Mean</span>
            <span className="risk-badge MED">MED</span>
          </div>
          <div className="kpi-value">56.8</div>
          <div className="kpi-meta">Mean vendor i-Score™ across active bids</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-card-top">
            <span>Evidence PDFs &amp; Clauses</span>
            <FileSearch size={15} color="#10b981" />
          </div>
          <div className="kpi-value">
            {documents.length} / {totalClauses}
          </div>
          <div className="kpi-meta">Documents parsed · high-risk clauses linked</div>
        </div>
      </div>

      {/* Risk Tier Distribution Bar */}
      <div className="panel-card" style={{ marginBottom: '20px', padding: '16px 18px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '10px',
          }}
        >
          <span style={{ fontSize: '12.5px', fontWeight: 600 }}>
            Vendor i-Score™ Risk Distribution
          </span>
          <span style={{ fontSize: '11px', color: '#9ca3af' }}>
            Click a risk tier pill below to filter table
          </span>
        </div>
        <div
          style={{
            display: 'flex',
            height: '8px',
            borderRadius: '999px',
            overflow: 'hidden',
            gap: '3px',
            background: '#121319',
          }}
        >
          {['EXTRM', 'HIGH', 'MED', 'LOW'].map((lvl) => (
            <div
              key={lvl}
              style={{
                flex: Math.max(1, counts[lvl]),
                backgroundColor: getRiskColor(lvl),
                cursor: 'pointer',
                opacity: riskFilter === 'ALL' || riskFilter === lvl ? 1 : 0.3,
                transition: 'opacity 0.2s ease',
              }}
              onClick={() => setRiskFilter((prev) => (prev === lvl ? 'ALL' : lvl))}
              title={`${lvl}: ${counts[lvl]} vendors`}
            />
          ))}
        </div>
        <div
          style={{
            display: 'flex',
            gap: '16px',
            marginTop: '10px',
            fontSize: '11px',
            color: '#a1a7b5',
            flexWrap: 'wrap',
          }}
        >
          {['EXTRM', 'HIGH', 'MED', 'LOW'].map((lvl) => (
            <span key={lvl} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: getRiskColor(lvl),
                }}
              />
              {lvl}: <strong style={{ color: '#f3f4f6' }}>{counts[lvl]}</strong>
            </span>
          ))}
        </div>
      </div>

      {/* Monitored Vendors & Investigations Table */}
      <div className="panel-card">
        <div className="panel-card-header" style={{ flexWrap: 'wrap' }}>
          <h3 className="panel-card-title">Monitored Public Procurement Vendors</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                background: '#121319',
                border: '1px solid #252734',
                borderRadius: '6px',
                padding: '0 10px',
                height: '30px',
              }}
            >
              <Search size={13} color="#6e7485" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter vendor..."
                style={{
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  fontSize: '12px',
                  width: '140px',
                }}
              />
            </div>

            <div className="pill-tabs">
              {['ALL', 'EXTRM', 'HIGH', 'MED', 'LOW'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  className={`pill-tab ${riskFilter === tab ? 'active' : ''}`}
                  onClick={() => setRiskFilter(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Vendor Entity</th>
                <th>i-Score™</th>
                <th>Risk</th>
                <th>Contract Volume</th>
                <th>Shared Links</th>
                <th>Restrictions</th>
                <th>Graph</th>
              </tr>
            </thead>
            <tbody>
              {filteredVendors.map((vendor) => {
                const isSelected = selectedEntity?.id === vendor.id;
                return (
                  <tr
                    key={vendor.id}
                    className={isSelected ? 'selected-row' : ''}
                    onClick={() => onSelectEntity(vendor)}
                  >
                    <td>
                      <div style={{ fontWeight: 600, color: '#f3f4f6' }}>{vendor.name}</div>
                      <div style={{ fontSize: '11px', color: '#6e7485' }}>{vendor.location}</div>
                    </td>
                    <td
                      style={{
                        fontWeight: 700,
                        color: getRiskColor(vendor.riskLevel),
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      {vendor.iScore}
                    </td>
                    <td>
                      <RiskBadge level={vendor.riskLevel} />
                    </td>
                    <td style={{ color: '#e5e7eb', fontVariantNumeric: 'tabular-nums' }}>
                      {vendor.contractVolume}
                    </td>
                    <td>{vendor.sharedEntities} overlaps</td>
                    <td>
                      <span
                        style={{
                          color:
                            vendor.restrictions === 'No restrictions' ? '#9ca3af' : '#fda4af',
                        }}
                      >
                        {vendor.restrictions}
                      </span>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="evidence-chip"
                        onClick={(e) => {
                          e.stopPropagation();
                          onNavigateGraph(vendor);
                        }}
                      >
                        <span>Inspect</span>
                        <ArrowUpRight size={11} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
