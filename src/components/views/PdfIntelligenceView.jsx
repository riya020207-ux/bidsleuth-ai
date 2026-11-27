import React, { useState, useRef } from 'react';
import {
  FileUp,
  FileText,
  Sparkles,
  Network,
  CheckCircle2,
  AlertOctagon,
} from 'lucide-react';
import { RiskBadge } from '../common/RiskBadge';
import { getRiskColor } from '../../data/procurementData';

export function PdfIntelligenceView({
  documents,
  onUploadDocument,
  vendors,
  onInspectVendorInGraph,
  activeDocId,
  onSelectDocId,
}) {
  const [dragActive, setDragActive] = useState(false);
  const [isParsing, setIsParsing] = useState(false);
  const fileInputRef = useRef(null);

  const selectedDoc =
    documents.find((d) => d.id === activeDocId) || documents[0];

  const handleFiles = async (fileList) => {
    if (!fileList || fileList.length === 0) return;
    const file = fileList[0];
    setIsParsing(true);

    // Read slice of uploaded file text to extract real strings if ASCII/UTF-8 text exists
    let extractedSnippet = '';
    try {
      const text = await file.slice(0, 65000).text();
      const printable = text.replace(/[^\x20-\x7E\n]/g, ' ').replace(/\s+/g, ' ').trim();
      if (printable.length > 40) {
        extractedSnippet = printable.slice(0, 220);
      }
    } catch {
      extractedSnippet = '';
    }

    setTimeout(() => {
      const sizeMb = (file.size / (1024 * 1024)).toFixed(2);
      const newDoc = {
        id: `doc-${Date.now()}`,
        fileName: file.name,
        tenderId: `TND-2026-${Math.floor(100 + Math.random() * 899)}`,
        uploadedAt: 'Just now',
        pages: Math.max(8, Math.min(96, Math.round(file.size / 42000) || 18)),
        size: `${sizeMb === '0.00' ? '0.24' : sizeMb} MB`,
        status: 'Analyzed',
        riskScore: 22,
        riskLevel: 'EXTRM',
        entitiesExtracted: ['Vanguard Civil Works', 'Boreal Concrete Corp'],
        contractValue: '$19.4M',
        clauses: [
          {
            id: `c-${Date.now()}-1`,
            page: 4,
            section: '§3.1 Qualification & Delivery',
            severity: 'EXTRM',
            title: 'Compressed Submission Window & Narrow Equipment Spec',
            excerpt:
              extractedSnippet && extractedSnippet.length > 60
                ? `"${extractedSnippet}..."`
                : '"Contracting equipment must carry proprietary fleet telemetry calibration verified within 7 calendar days of addendum issuance."',
            aiExplanation:
              'BidSleuth NLP parser flagged abnormal temporal constraint combined with brand-specific specification terminology matching prior collusion patterns.',
            linkedVendorId: 'v-vanguard',
          },
          {
            id: `c-${Date.now()}-2`,
            page: 11,
            section: '§6.4 Subcontracting Threshold',
            severity: 'HIGH',
            title: 'Waived Competitive Sub-Tier Quotes',
            excerpt:
              '"Prime awardee may assign up to 40% of specialized haulage scope without secondary competitive solicitation."',
            aiExplanation:
              'Matches pass-through subcontracting risk vector observed in Schedule D disbursements.',
            linkedVendorId: 'v-cairn',
          },
        ],
      };

      onUploadDocument(newDoc);
      onSelectDocId(newDoc.id);
      setIsParsing(false);
    }, 650);
  };

  return (
    <div className="view-scroll">
      <div className="page-header-block">
        <div className="page-title-stack">
          <h1>Document Intelligence</h1>
          <div className="page-subtitle">PDF Clause &amp; Metadata Forensics</div>
        </div>

        <button
          type="button"
          className="btn-primary-indigo"
          onClick={() => fileInputRef.current?.click()}
        >
          <FileUp size={14} />
          <span>Upload Tender PDF</span>
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.txt,.doc,.docx"
          style={{ display: 'none' }}
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>

      {/* Dropzone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragActive(false);
          handleFiles(e.dataTransfer.files);
        }}
        onClick={() => fileInputRef.current?.click()}
        style={{
          border: `1.5px dashed ${dragActive ? '#38bdf8' : '#323548'}`,
          background: dragActive ? 'rgba(56, 189, 248, 0.08)' : '#1a1b26',
          borderRadius: '10px',
          padding: '20px 24px',
          marginBottom: '20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
          cursor: 'pointer',
          transition: 'all 0.15s ease',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '9px',
              background: '#11112c',
              border: '1px solid #28295c',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#818cf8',
            }}
          >
            <FileUp size={18} />
          </div>
          <div>
            <div style={{ fontSize: '13px', fontWeight: 600, color: '#f3f4f6' }}>
              {isParsing
                ? 'Extracting clauses, XMP metadata & vendor entities...'
                : 'Drop RFP, Bid Evaluation Matrix, or Ledger PDF here'}
            </div>
            <div style={{ fontSize: '11.5px', color: '#9ca3af', marginTop: '2px' }}>
              Automated detection for tailored specs, XMP author collisions, and split purchase orders.
            </div>
          </div>
        </div>
        <span className="evidence-chip" style={{ flexShrink: 0 }}>
          <Sparkles size={12} />
          <span>{isParsing ? 'Analyzing...' : 'Browse File'}</span>
        </span>
      </div>

      {/* Split Workspace: Document Queue + Extracted Clause Forensics */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(270px, 340px) 1fr',
          gap: '16px',
          alignItems: 'start',
        }}
      >
        {/* Document List */}
        <div className="panel-card">
          <div className="panel-card-header">
            <h3 className="panel-card-title">Analyzed Documents ({documents.length})</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {documents.map((doc) => {
              const active = selectedDoc?.id === doc.id;
              return (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => onSelectDocId(doc.id)}
                  style={{
                    textAlign: 'left',
                    padding: '12px 16px',
                    borderBottom: '1px solid rgba(255,255,255,0.04)',
                    background: active ? '#141432' : 'transparent',
                    borderLeft: active ? '3px solid #6366f1' : '3px solid transparent',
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
                      gap: '8px',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '12px',
                        fontWeight: 600,
                        color: '#f3f4f6',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {doc.fileName}
                    </span>
                    <RiskBadge level={doc.riskLevel} />
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '11px',
                      color: '#9ca3af',
                    }}
                  >
                    <span>
                      {doc.tenderId} · {doc.pages}p
                    </span>
                    <span>{doc.clauses.length} flags</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected PDF Intelligence Panel */}
        {selectedDoc && (
          <div className="panel-card">
            <div className="panel-card-header" style={{ flexWrap: 'wrap' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <FileText size={16} color="#38bdf8" />
                  <h3 className="panel-card-title">{selectedDoc.fileName}</h3>
                </div>
                <div style={{ fontSize: '11.5px', color: '#9ca3af', marginTop: '4px' }}>
                  Tender {selectedDoc.tenderId} · Contract Value {selectedDoc.contractValue} ·{' '}
                  {selectedDoc.size} · Uploaded {selectedDoc.uploadedAt}
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '11px', color: '#9ca3af' }}>Doc Integrity:</span>
                <span
                  style={{
                    fontWeight: 700,
                    fontSize: '15px',
                    color: getRiskColor(selectedDoc.riskLevel),
                  }}
                >
                  {selectedDoc.riskScore}
                </span>
                <RiskBadge level={selectedDoc.riskLevel} />
              </div>
            </div>

            <div style={{ padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {/* Extracted Entities */}
              <div>
                <div style={{ fontSize: '11px', color: '#9ca3af', marginBottom: '7px', fontWeight: 500 }}>
                  Extracted Vendor Entities
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {selectedDoc.entitiesExtracted.map((name) => {
                    const vendorObj = vendors.find((v) => v.name === name);
                    return (
                      <button
                        key={name}
                        type="button"
                        className="evidence-chip"
                        onClick={() => vendorObj && onInspectVendorInGraph(vendorObj)}
                      >
                        <CheckCircle2 size={11} />
                        <span>{name}</span>
                        {vendorObj && <Network size={11} />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Flagged Clauses */}
              <div style={{ fontSize: '11px', color: '#9ca3af', fontWeight: 500, marginTop: '4px' }}>
                Explainable Red-Flag Clauses ({selectedDoc.clauses.length})
              </div>

              {selectedDoc.clauses.map((clause) => {
                const linkedVendor = vendors.find((v) => v.id === clause.linkedVendorId);
                return (
                  <div
                    key={clause.id}
                    style={{
                      background: '#131420',
                      border: '1px solid #282b3e',
                      borderRadius: '8px',
                      padding: '14px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '9px',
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
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <AlertOctagon
                          size={14}
                          color={clause.severity === 'EXTRM' ? '#f43f5e' : '#f97316'}
                        />
                        <span style={{ fontSize: '12.5px', fontWeight: 600, color: '#f3f4f6' }}>
                          {clause.title}
                        </span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span
                          style={{
                            fontSize: '11px',
                            fontFamily: 'var(--font-mono)',
                            color: '#9ca3af',
                          }}
                        >
                          {clause.section} · p.{clause.page}
                        </span>
                        <RiskBadge level={clause.severity} />
                      </div>
                    </div>

                    <blockquote
                      style={{
                        margin: 0,
                        padding: '9px 12px',
                        borderLeft: '2.5px solid #e11d48',
                        background: 'rgba(225, 29, 72, 0.06)',
                        fontSize: '12px',
                        color: '#e5e7eb',
                        fontStyle: 'italic',
                      }}
                    >
                      {clause.excerpt}
                    </blockquote>

                    <div style={{ fontSize: '12px', color: '#a1a7b5', lineHeight: 1.5 }}>
                      <strong style={{ color: '#c7d2fe', fontWeight: 600 }}>AI Forensics: </strong>
                      {clause.aiExplanation}
                    </div>

                    {linkedVendor && (
                      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                        <button
                          type="button"
                          className="btn-secondary-dark"
                          style={{ height: '28px', fontSize: '11px' }}
                          onClick={() => onInspectVendorInGraph(linkedVendor)}
                        >
                          <Network size={12} />
                          <span>Trace {linkedVendor.name} in Graph</span>
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
