import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import {
  VENDORS,
  PDF_DOCUMENTS,
  ANOMALIES,
  INVESTIGATION_REPORTS,
} from './data/procurementData';
import { Sidebar } from './components/layout/Sidebar';
import { TopBar } from './components/layout/TopBar';
import { Footer } from './components/layout/Footer';
import { RightInspectorDrawer } from './components/layout/RightInspectorDrawer';
import { GlobalSearchModal } from './components/layout/GlobalSearchModal';
import { EntityProfileModal } from './components/common/EntityProfileModal';
import { VendorGraphView } from './components/graph/VendorGraphView';
import { DashboardView } from './components/views/DashboardView';
import { PdfIntelligenceView } from './components/views/PdfIntelligenceView';
import { AnomalyDetectionView } from './components/views/AnomalyDetectionView';
import { ReportsView } from './components/views/ReportsView';

export function App() {
  // Default to Relationship Graph with Vanguard Civil Works inspected (matches reference image)
  const [activeView, setActiveView] = useState('graph');
  const [selectedEntity, setSelectedEntity] = useState(VENDORS[0]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(true);

  const [documents, setDocuments] = useState(PDF_DOCUMENTS);
  const [activeDocId, setActiveDocId] = useState(PDF_DOCUMENTS[0].id);

  const [anomalies, setAnomalies] = useState(ANOMALIES);
  const [selectedAnomalyId, setSelectedAnomalyId] = useState(ANOMALIES[0].id);

  const [reports, setReports] = useState(INVESTIGATION_REPORTS);

  const [flaggedIds, setFlaggedIds] = useState(['v-vanguard']);
  const [watchlistGroups, setWatchlistGroups] = useState({
    'v-vanguard': 'Collusion Watchlist',
  });

  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [helpModalOpen, setHelpModalOpen] = useState(false);

  // Keyboard shortcut Ctrl+K / Cmd+K for Global Search
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchModalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSelectEntity = (entity) => {
    setSelectedEntity(entity);
    setIsDrawerOpen(true);
  };

  const handleInspectVendorInGraph = (vendor) => {
    if (vendor) {
      setSelectedEntity(vendor);
      setIsDrawerOpen(true);
    }
    setActiveView('graph');
  };

  const handleOpenEvidence = (docId, anomalyId) => {
    if (docId) {
      setActiveDocId(docId);
      setActiveView('pdf');
      return;
    }
    if (anomalyId) {
      setSelectedAnomalyId(anomalyId);
      setActiveView('anomalies');
    }
  };

  const handleToggleFlag = (id) => {
    setFlaggedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddToGroup = (id, groupName) => {
    setWatchlistGroups((prev) => ({ ...prev, [id]: groupName }));
  };

  const handleUpdateAnomalyStatus = (anomId, nextStatus) => {
    setAnomalies((prev) =>
      prev.map((a) => (a.id === anomId ? { ...a, status: nextStatus } : a))
    );
  };

  const handleUpdateReportNotes = (reportId, notes) => {
    setReports((prev) =>
      prev.map((r) => (r.id === reportId ? { ...r, notes, updatedAt: 'Just now' } : r))
    );
  };

  const handleCreateReport = () => {
    const target = selectedEntity || VENDORS[0];
    const newReport = {
      id: `rep-${Date.now()}`,
      code: `CASE-2026-${Math.floor(100 + Math.random() * 899)}`,
      title: `${target.name} — Supplemental Procurement Audit`,
      leadInvestigator: 'BidSleuth Lead Analyst',
      status: 'Draft Audit Memo',
      riskLevel: target.riskLevel,
      iScore: target.iScore,
      totalExposure: target.contractVolume || '$12.0M',
      updatedAt: 'Just now',
      primaryVendorId: target.id,
      linkedAnomalies: [],
      linkedDocs: [documents[0].id],
      executiveSummary: target.summary,
      findings: [
        {
          id: `f-${Date.now()}`,
          claim: `Automated i-Score™ audit flagged ${target.name} (${target.riskLevel}) for multi-factor procurement review.`,
          citation: `${documents[0].fileName} · §4.2 (p. 14)`,
          docId: documents[0].id,
          page: 14,
          confidence: '92%',
        },
      ],
      timeline: [{ date: '2026-11-27', event: 'Supplemental investigation dossier opened in BidSleuth AI.' }],
      notes: 'Pending cross-check of beneficial ownership filings and Tier-2 invoices.',
    };
    setReports((prev) => [newReport, ...prev]);
    return newReport;
  };

  const openAnomalyCount = anomalies.filter((a) => a.status !== 'Dismissed').length;

  return (
    <div className="app-shell">
      <Sidebar
        activeView={activeView}
        onSelectView={setActiveView}
        openAnomalyCount={openAnomalyCount}
        onOpenHelp={() => setHelpModalOpen(true)}
      />

      <div className="workspace-column">
        <TopBar
          activeView={activeView}
          onOpenSearch={() => setSearchModalOpen(true)}
          anomalies={anomalies}
          onSelectAnomaly={(anom) => {
            setSelectedAnomalyId(anom.id);
            setActiveView('anomalies');
          }}
          isDrawerOpen={isDrawerOpen}
          onToggleDrawer={() => setIsDrawerOpen((prev) => !prev)}
        />

        <main className="app-main">
          <div className="view-container">
            {activeView === 'graph' && (
              <VendorGraphView
                selectedEntity={selectedEntity}
                onSelectEntity={handleSelectEntity}
              />
            )}

            {activeView === 'dashboard' && (
              <DashboardView
                vendors={VENDORS}
                anomalies={anomalies}
                documents={documents}
                selectedEntity={selectedEntity}
                onSelectEntity={handleSelectEntity}
                onNavigateGraph={handleInspectVendorInGraph}
                onNavigateView={setActiveView}
              />
            )}

            {activeView === 'pdf' && (
              <PdfIntelligenceView
                documents={documents}
                onUploadDocument={(doc) => setDocuments((prev) => [doc, ...prev])}
                vendors={VENDORS}
                onInspectVendorInGraph={handleInspectVendorInGraph}
                activeDocId={activeDocId}
                onSelectDocId={setActiveDocId}
              />
            )}

            {activeView === 'anomalies' && (
              <AnomalyDetectionView
                anomalies={anomalies}
                onUpdateAnomalyStatus={handleUpdateAnomalyStatus}
                vendors={VENDORS}
                onInspectVendorInGraph={handleInspectVendorInGraph}
                onOpenEvidenceDoc={(docId) => handleOpenEvidence(docId)}
                selectedAnomalyId={selectedAnomalyId}
                onSelectAnomalyId={setSelectedAnomalyId}
              />
            )}

            {activeView === 'reports' && (
              <ReportsView
                reports={reports}
                onUpdateReportNotes={handleUpdateReportNotes}
                onCreateReport={handleCreateReport}
                documents={documents}
                vendors={VENDORS}
                onInspectVendorInGraph={handleInspectVendorInGraph}
                onOpenEvidenceDoc={(docId) => handleOpenEvidence(docId)}
              />
            )}
          </div>
        </main>

        <Footer vendorCount={VENDORS.length} anomalyCount={openAnomalyCount} />
      </div>

      {/* Full-Height Docked Midnight-Indigo Inspector Drawer matching Reference Screenshot */}
      <RightInspectorDrawer
        entity={selectedEntity}
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        onViewProfile={() => setProfileModalOpen(true)}
        flaggedIds={flaggedIds}
        onToggleFlag={handleToggleFlag}
        watchlistGroups={watchlistGroups}
        onAddToGroup={handleAddToGroup}
        onOpenEvidence={handleOpenEvidence}
      />

      <GlobalSearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        vendors={VENDORS}
        documents={documents}
        anomalies={anomalies}
        onSelectVendor={handleInspectVendorInGraph}
        onSelectDoc={(doc) => {
          setActiveDocId(doc.id);
          setActiveView('pdf');
        }}
        onSelectAnomaly={(anom) => {
          setSelectedAnomalyId(anom.id);
          setActiveView('anomalies');
        }}
      />

      <EntityProfileModal
        entity={selectedEntity}
        isOpen={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
        anomalies={anomalies}
        onInspectGraph={handleInspectVendorInGraph}
        onOpenDoc={(docId) => handleOpenEvidence(docId)}
      />

      {helpModalOpen && (
        <div className="modal-backdrop" onClick={() => setHelpModalOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                padding: '14px 18px',
                borderBottom: '1px solid #262757',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <h3 style={{ margin: 0, fontSize: '15px', fontWeight: 600 }}>
                BidSleuth i-Score™ Explainable Methodology
              </h3>
              <button
                type="button"
                className="inspector-close-btn"
                onClick={() => setHelpModalOpen(false)}
              >
                <X size={16} />
              </button>
            </div>
            <div style={{ padding: '16px 18px', fontSize: '12.5px', color: '#cbd5e1', lineHeight: 1.6 }}>
              <p style={{ marginTop: 0 }}>
                BidSleuth AI computes a 0–100 <strong>Integrity i-Score™</strong> across five auditable
                procurement dimensions: <strong>Pricing</strong>, <strong>Ownership</strong>,{' '}
                <strong>Collusion</strong>, <strong>Timeline</strong>, and <strong>Compliance</strong>.
              </p>
              <ul style={{ paddingLeft: '18px', margin: '10px 0' }}>
                <li>
                  <strong style={{ color: '#f43f5e' }}>0–25 (EXTRM):</strong> Direct evidence of bid
                  rotation, metadata collisions, or tailored spec lockouts.
                </li>
                <li>
                  <strong style={{ color: '#f97316' }}>26–49 (HIGH):</strong> Threshold splitting,
                  phantom Tier-2 subcontracting, or UBO overlaps.
                </li>
                <li>
                  <strong style={{ color: '#eab308' }}>50–74 (MED):</strong> Moderate variation spikes
                  or geographic clustering requiring human review.
                </li>
                <li>
                  <strong style={{ color: '#10b981' }}>75–100 (LOW):</strong> Competitive pricing and
                  verified beneficial ownership.
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
