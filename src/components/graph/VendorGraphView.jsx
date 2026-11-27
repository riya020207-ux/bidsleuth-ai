import React, { useState, useMemo, useCallback, useEffect } from 'react';
import {
  ReactFlow,
  ReactFlowProvider,
  useNodesState,
  useEdgesState,
  useReactFlow,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { buildGraphTopology, AUTHORITY_HUB } from '../../data/procurementData';
import {
  HubNode,
  FocalVendorNode,
  VendorClusterNode,
  OrbitalNode,
  TierLabelNode,
} from './CustomNodes';
import { ProcurementEdge } from './CustomEdges';
import { GraphFilterPanel } from './GraphFilterPanel';
import { GraphBottomBar } from './GraphBottomBar';

const nodeTypes = {
  hubNode: HubNode,
  focalVendorNode: FocalVendorNode,
  vendorClusterNode: VendorClusterNode,
  orbitalNode: OrbitalNode,
  tierLabelNode: TierLabelNode,
};

const edgeTypes = {
  procurementEdge: ProcurementEdge,
};

const GRAPH_MODES = [
  { id: 'supplier-buyer', label: 'Supplier-Buyer', subtitle: 'Supplier-Buyer' },
  { id: 'co-bidding', label: 'Co-Bidding Rings', subtitle: 'Co-Bidding Network' },
  { id: 'ownership', label: 'Beneficial Ownership', subtitle: 'UBO & Shell Links' },
];

function VendorGraphCanvas({ selectedEntity, onSelectEntity }) {
  const [graphMode, setGraphMode] = useState('supplier-buyer');
  const [filterPanelOpen, setFilterPanelOpen] = useState(false);
  const [maxScore, setMaxScore] = useState(100);
  const [enabledRisks, setEnabledRisks] = useState(['EXTRM', 'HIGH', 'MED', 'LOW']);
  const [showOrbitalRings, setShowOrbitalRings] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const { fitView, setCenter } = useReactFlow();

  const baseTopology = useMemo(() => buildGraphTopology(graphMode), [graphMode]);
  const [nodes, setNodes, onNodesChange] = useNodesState(baseTopology.nodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(baseTopology.edges);

  // Sync topology when mode changes
  useEffect(() => {
    setNodes(baseTopology.nodes);
    setEdges(baseTopology.edges);
  }, [baseTopology, setNodes, setEdges]);

  // Compute filtered & highlighted nodes/edges
  const { displayNodes, displayEdges, visibleCount } = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    const activeId = selectedEntity?.id;

    // Identify connected neighbors of selected entity
    const connectedIds = new Set();
    if (activeId) {
      connectedIds.add(activeId);
      edges.forEach((e) => {
        if (e.source === activeId) connectedIds.add(e.target);
        if (e.target === activeId) connectedIds.add(e.source);
      });
    }

    const filteredNodes = nodes
      .filter((node) => {
        if (node.type === 'orbitalNode' || node.type === 'tierLabelNode') {
          return showOrbitalRings;
        }
        if (node.type === 'hubNode') return true;

        const entity = node.data?.entity;
        if (!entity) return true;
        if (entity.iScore > maxScore) return false;
        if (!enabledRisks.includes(entity.riskLevel)) return false;
        return true;
      })
      .map((node) => {
        const entity = node.data?.entity;
        const matchesSearch =
          !query ||
          (entity?.name && entity.name.toLowerCase().includes(query)) ||
          (node.data?.label && node.data.label.toLowerCase().includes(query));

        const isSelected = activeId && node.id === activeId;
        const isNeighbor = activeId && connectedIds.has(node.id);
        const isDimmed =
          (query && !matchesSearch && node.type !== 'hubNode') ||
          (!query && activeId && activeId !== AUTHORITY_HUB.id && !isSelected && !isNeighbor && node.type !== 'tierLabelNode');

        return {
          ...node,
          data: {
            ...node.data,
            isSelected,
            isActive: isSelected,
            isDimmed: Boolean(isDimmed),
          },
        };
      });

    const visibleNodeIds = new Set(filteredNodes.map((n) => n.id));
    const styledEdges = edges
      .filter((e) => visibleNodeIds.has(e.source) && visibleNodeIds.has(e.target))
      .map((edge) => {
        const touchesSelected = activeId && (edge.source === activeId || edge.target === activeId);
        return {
          ...edge,
          data: {
            ...edge.data,
            isHighlighted: Boolean(touchesSelected),
            isMuted: Boolean(activeId && !touchesSelected),
          },
        };
      });

    return {
      displayNodes: filteredNodes,
      displayEdges: styledEdges,
      visibleCount: filteredNodes.filter((n) => n.type !== 'tierLabelNode').length,
    };
  }, [nodes, edges, selectedEntity, searchTerm, maxScore, enabledRisks, showOrbitalRings]);

  // Center camera onto searched node when single clear match appears
  useEffect(() => {
    const q = searchTerm.trim().toLowerCase();
    if (q.length < 2) return;
    const match = nodes.find((n) => n.data?.entity?.name?.toLowerCase().includes(q));
    if (match) {
      setCenter(match.position.x + 12, match.position.y + 12, { zoom: 1.35, duration: 450 });
    }
  }, [searchTerm, nodes, setCenter]);

  const handleNodeClick = useCallback(
    (_, node) => {
      if (node.data?.entity) {
        onSelectEntity(node.data.entity);
      }
    },
    [onSelectEntity]
  );

  const handleToggleRisk = (riskKey) => {
    setEnabledRisks((prev) =>
      prev.includes(riskKey) ? prev.filter((k) => k !== riskKey) : [...prev, riskKey]
    );
  };

  const handleResetFilters = () => {
    setMaxScore(100);
    setEnabledRisks(['EXTRM', 'HIGH', 'MED', 'LOW']);
    setShowOrbitalRings(true);
    setSearchTerm('');
    setTimeout(() => fitView({ padding: 0.16, duration: 400 }), 40);
  };

  const activeModeObj = GRAPH_MODES.find((m) => m.id === graphMode) || GRAPH_MODES[0];

  return (
    <div className="graph-canvas-wrapper">
      {/* Top-left Title Block matching Reference Screenshot */}
      <div className="graph-title-overlay">
        <h1>Relationships</h1>
        <div className="subtitle-row">
          <span className="subtitle">{activeModeObj.subtitle}</span>
        </div>
        <div className="graph-mode-pills">
          {GRAPH_MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              className={`graph-mode-pill ${graphMode === m.id ? 'active' : ''}`}
              onClick={() => setGraphMode(m.id)}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <ReactFlow
        nodes={displayNodes}
        edges={displayEdges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={handleNodeClick}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        fitView
        fitViewOptions={{ padding: 0.24 }}
        minZoom={0.45}
        maxZoom={2.5}
        proOptions={{ hideAttribution: true }}
      />

      <GraphFilterPanel
        isOpen={filterPanelOpen}
        maxScore={maxScore}
        onMaxScoreChange={setMaxScore}
        enabledRisks={enabledRisks}
        onToggleRisk={handleToggleRisk}
        showOrbitalRings={showOrbitalRings}
        onToggleOrbitalRings={setShowOrbitalRings}
        visibleNodeCount={visibleCount}
        onResetFilters={handleResetFilters}
      />

      <GraphBottomBar
        filterPanelOpen={filterPanelOpen}
        onToggleFilterPanel={() => setFilterPanelOpen((prev) => !prev)}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onFitView={() => fitView({ padding: 0.24, duration: 400 })}
      />
    </div>
  );
}

export function VendorGraphView({ selectedEntity, onSelectEntity }) {
  return (
    <ReactFlowProvider>
      <VendorGraphCanvas selectedEntity={selectedEntity} onSelectEntity={onSelectEntity} />
    </ReactFlowProvider>
  );
}
