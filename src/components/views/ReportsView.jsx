import React, { useState } from 'react';
import {
  FileCheck2,
  Download,
  Printer,
  FileText,
  Network,
  Plus,
  Clock,
  Save,
} from 'lucide-react';
import { RiskBadge } from '../common/RiskBadge';
import { getRiskColor } from '../../data/procurementData';

export function ReportsView({
  reports,
  onUpdateReportNotes,
  onCreateReport,
  documents,
  vendors,
  onInspectVendorInGraph,
  onOpenEvidenceDoc,
}) {
  const [selectedId, setSelectedId] = useState(reports[0]?.id);
  const activeReport = reports.find((r) => r.id === selectedId) || reports[0];
  const [draftNote, setDraftNote] = useState(activeReport?.notes || '');
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSelectReport = (rep) => {
    setSelectedId(rep.id);
    setDraftNote(rep.notes || '');
    setSavedNotice(false);
  };

  const handleSaveNotes = () => {
    if (!activeReport) return;
    onUpdateReportNotes(activeReport.id, draftNote);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 1800);
  };

  const handleExportJson = () => {
    if (!activeReport) return;
    const blob = new Blob([JSON.stringify(activeReport, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeReport.code}_BidSleuth_Dossier.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const primaryVendor = vendors.find((v) => v.id === activeReport?.primaryVendorId);

  return (
    <div className="view-scroll">
      <div className="page-header-block no-print">
        <div className="page-title-stack">
          <h1>Investigation Reports</h1>
          <div className="page-subtitle">Evidence-Linked Audit Dossiers</div>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn-secondary-dark"
            onClick={() => {
              const newRep = onCreateReport();
              handleSelectReport(newRep);
            }}
          >
            <Plus size={14} />
            <span>New Dossier</span>
          </button>
          <button type="button" className="btn-secondary-dark" onClick={handleExportJson}>
            <Download size={14} />
            <span>Export JSON</span>
          </button>
          <button type="button" className="btn-primary-indigo" onClick={() => window.print()}>
            <Printer size={14} />
            <span>Print Dossier</span>
          </button>
        </div>
      </div>

      {/* Case Selector Tabs */}
      <div className="no-print" style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '18px' }}>
        {reports.map((rep) => {
          const isSelected = activeReport?.id === rep.id;
          return (
            <button
              key={rep.id}
              type="button"
              onClick={() => handleSelectReport(rep)}
              style={{
                padding: '10px 14px',
                borderRadius: '8px',
                textAlign: 'left',
                background: isSelected ? '#141432' : '#1b1c26',
                border: `1px solid ${isSelected ? '#4f52a0' : '#252734'}`,
                minWidth: '220px',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: '#a5b4fc' }}>
                  {rep.code}
                </span>
                <RiskBadge level={rep.riskLevel} />
              </div>
              <div style={{ fontSize: '12px', fontWeight: 600, color: '#f3f4f6' }}>
                {rep.title.length > 36 ? `${rep.title.slice(0, 36)}...` : rep.title}
              </div>
            </button>
          );
        })}
      </div>

      {/* Report Body */}
      {activeReport && (
        <div className="panel-card" style={{ padding: '22px 24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Dossier Header */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              gap: '16px',
              paddingBottom: '16px',
              borderBottom: '1px solid #252734',
              flexWrap: 'wrap',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                <FileCheck2 size={16} color="#818cf8" />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px', color: '#a5b4fc' }}>
                  {activeReport.code}
                </span>
                <RiskBadge level={activeReport.riskLevel} />
                <span
                  style={{
                    fontSize: '11px',
                    padding: '2px 8px',
                    borderRadius: '999px',
                    background: 'rgba(255,255,255,0.06)',
                    color: '#d1d5db',
                  }}
                >
                  {activeReport.status}
                </span>
              </div>
              <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 600, color: '#f3f4f6' }}>
                {activeReport.title}
              </h2>
              <div style={{ fontSize: '11.5px', color: '#9ca3af', marginTop: '4px' }}>
                Lead Investigator: {activeReport.leadInvestigator} · Updated {activeReport.updatedAt}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '10.5px', color: '#9ca3af' }}>Exposure</div>
                <div style={{ fontSize: '18px', fontWeight: 700, color: '#f3f4f6' }}>
                  {activeReport.totalExposure}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '10.5px', color: '#9ca3af' }}>Case i-Score™</div>
                <div
                  style={{
                    fontSize: '18px',
                    fontWeight: 700,
                    color: getRiskColor(activeReport.riskLevel),
                  }}
                >
                  {activeReport.iScore}
                </div>
              </div>
              {primaryVendor && (
                <button
                  type="button"
                  className="btn-primary-indigo no-print"
                  onClick={() => onInspectVendorInGraph(primaryVendor)}
                >
                  <Network size={13} />
                  <span>Open Network</span>
                </button>
              )}
            </div>
          </div>

          {/* Executive Summary */}
          <div>
            <h3 style={{ margin: '0 0 8px', fontSize: '13px', fontWeight: 600, color: '#f3f4f6' }}>
              Executive Summary
            </h3>
            <p style={{ margin: 0, fontSize: '12.5px', color: '#cbd5e1', lineHeight: 1.6 }}>
              {activeReport.executiveSummary}
            </p>
          </div>

          {/* Evidence-Linked Findings */}
          <div>
            <h3 style={{ margin: '0 0 10px', fontSize: '13px', fontWeight: 600, color: '#f3f4f6' }}>
              Evidence-Linked Findings
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {activeReport.findings.map((finding) => {
                const doc = documents.find((d) => d.id === finding.docId);
                return (
                  <div
                    key={finding.id}
                    style={{
                      background: '#131420',
                      border: '1px solid #26293c',
                      borderRadius: '8px',
                      padding: '12px 14px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '12px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <div style={{ flex: 1, minWidth: '240px' }}>
                      <div style={{ fontSize: '12.5px', fontWeight: 500, color: '#f3f4f6' }}>
                        {finding.claim}
                      </div>
                      <div style={{ fontSize: '11px', color: '#9ca3af', marginTop: '4px' }}>
                        Verified Confidence: <strong style={{ color: '#38bdf8' }}>{finding.confidence}</strong>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="evidence-chip"
                      onClick={() => doc && onOpenEvidenceDoc(doc.id)}
                    >
                      <FileText size={12} />
                      <span>{finding.citation}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Timeline & Investigator Notes */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div
              style={{
                background: '#131420',
                border: '1px solid #26293c',
                borderRadius: '8px',
                padding: '14px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '12px' }}>
                <Clock size={14} color="#818cf8" />
                <span style={{ fontSize: '12.5px', fontWeight: 600 }}>Chronological Audit Trail</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {activeReport.timeline.map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: '10px', fontSize: '12px' }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11px',
                        color: '#38bdf8',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {item.date}
                    </span>
                    <span style={{ color: '#cbd5e1' }}>{item.event}</span>
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                background: '#11112c',
                border: '1px solid #262757',
                borderRadius: '8px',
                padding: '14px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '12.5px', fontWeight: 600 }}>Investigator Working Notes</span>
                {savedNotice && (
                  <span style={{ fontSize: '11px', color: '#10b981' }}>Saved to dossier</span>
                )}
              </div>
              <textarea
                value={draftNote}
                onChange={(e) => setDraftNote(e.target.value)}
                rows={4}
                style={{
                  width: '100%',
                  background: '#17173a',
                  border: '1px solid #2b2d64',
                  borderRadius: '6px',
                  padding: '9px 10px',
                  fontSize: '12px',
                  color: '#f3f4f6',
                  resize: 'vertical',
                  outline: 'none',
                }}
              />
              <div className="no-print" style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  className="btn-primary-indigo"
                  style={{ height: '30px', fontSize: '11.5px' }}
                  onClick={handleSaveNotes}
                >
                  <Save size={12} />
                  <span>Save Notes</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
