import React, { useState, useMemo } from 'react';
import { Search, X, Network, FileText, ShieldAlert, ArrowRight } from 'lucide-react';
import { RiskBadge } from '../common/RiskBadge';

export function GlobalSearchModal({
  isOpen,
  onClose,
  vendors,
  documents,
  anomalies,
  onSelectVendor,
  onSelectDoc,
  onSelectAnomaly,
}) {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matchedVendors = vendors
      .filter(
        (v) =>
          !q ||
          v.name.toLowerCase().includes(q) ||
          v.location.toLowerCase().includes(q) ||
          v.riskLevel.toLowerCase().includes(q)
      )
      .slice(0, 5);

    const matchedDocs = documents
      .filter(
        (d) =>
          !q ||
          d.fileName.toLowerCase().includes(q) ||
          d.tenderId.toLowerCase().includes(q)
      )
      .slice(0, 3);

    const matchedAnomalies = anomalies
      .filter(
        (a) =>
          !q ||
          a.title.toLowerCase().includes(q) ||
          a.type.toLowerCase().includes(q) ||
          a.vendorName.toLowerCase().includes(q)
      )
      .slice(0, 4);

    return { matchedVendors, matchedDocs, matchedAnomalies };
  }, [query, vendors, documents, anomalies]);

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '14px 16px',
            borderBottom: '1px solid #262757',
          }}
        >
          <Search size={16} color="#9ca3af" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search vendors, tenders, PDF clauses, or collusion flags..."
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              fontSize: '13.5px',
              color: '#f3f4f6',
            }}
          />
          <button type="button" onClick={onClose} className="inspector-close-btn">
            <X size={16} />
          </button>
        </div>

        <div style={{ padding: '12px 16px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {results.matchedVendors.length > 0 && (
            <div>
              <div style={{ fontSize: '10.5px', fontWeight: 600, color: '#6e7485', textTransform: 'uppercase', marginBottom: '6px' }}>
                Vendors &amp; Entities
              </div>
              {results.matchedVendors.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => {
                    onSelectVendor(v);
                    onClose();
                  }}
                  style={{
                    width: '100%',
                    padding: '8px 10px',
                    borderRadius: '7px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    textAlign: 'left',
                    color: '#e5e7eb',
                  }}
                  className="search-result-row"
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Network size={14} color="#818cf8" />
                    <div>
                      <div style={{ fontSize: '12.5px', fontWeight: 500 }}>{v.name}</div>
                      <div style={{ fontSize: '11px', color: '#9ca3af' }}>{v.location}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <RiskBadge level={v.riskLevel} />
                    <ArrowRight size={13} color="#6e7485" />
                  </div>
                </button>
              ))}
            </div>
          )}

          {results.matchedAnomalies.length > 0 && (
            <div>
              <div style={{ fontSize: '10.5px', fontWeight: 600, color: '#6e7485', textTransform: 'uppercase', marginBottom: '6px' }}>
                Detected Anomalies
              </div>
              {results.matchedAnomalies.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => {
                    onSelectAnomaly(a);
                    onClose();
                  }}
                  style={{
                    width: '100%',
                    padding: '8px 10px',
                    borderRadius: '7px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    textAlign: 'left',
                    color: '#e5e7eb',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <ShieldAlert size={14} color="#f43f5e" />
                    <div>
                      <div style={{ fontSize: '12.5px', fontWeight: 500 }}>{a.title}</div>
                      <div style={{ fontSize: '11px', color: '#9ca3af' }}>
                        {a.vendorName} · {a.tenderId}
                      </div>
                    </div>
                  </div>
                  <RiskBadge level={a.severity} />
                </button>
              ))}
            </div>
          )}

          {results.matchedDocs.length > 0 && (
            <div>
              <div style={{ fontSize: '10.5px', fontWeight: 600, color: '#6e7485', textTransform: 'uppercase', marginBottom: '6px' }}>
                Procurement PDF Documents
              </div>
              {results.matchedDocs.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => {
                    onSelectDoc(d);
                    onClose();
                  }}
                  style={{
                    width: '100%',
                    padding: '8px 10px',
                    borderRadius: '7px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    textAlign: 'left',
                    color: '#e5e7eb',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <FileText size={14} color="#38bdf8" />
                    <div>
                      <div style={{ fontSize: '12.5px', fontWeight: 500 }}>{d.fileName}</div>
                      <div style={{ fontSize: '11px', color: '#9ca3af' }}>
                        {d.tenderId} · {d.pages} pages · {d.clauses.length} flagged clauses
                      </div>
                    </div>
                  </div>
                  <RiskBadge level={d.riskLevel} />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
