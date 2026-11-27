import React from 'react';
import { Handle, Position } from '@xyflow/react';

const hiddenHandleStyle = {
  opacity: 0,
  width: 6,
  height: 6,
  border: 'none',
  background: 'transparent',
  pointerEvents: 'none',
};

export function HubNode({ data, selected }) {
  return (
    <div className={`rf-hub-node ${selected || data.isActive ? 'selected' : ''}`} title={data.entity?.name}>
      <Handle type="target" position={Position.Left} style={hiddenHandleStyle} />
      <Handle type="source" position={Position.Right} style={hiddenHandleStyle} />
      <span>{data.label || 'MTA'}</span>
    </div>
  );
}

export function FocalVendorNode({ data, selected }) {
  const entity = data.entity;
  const isHighlighted = data.isSelected || selected;

  return (
    <div className="rf-focal-vendor">
      <span className="rf-focal-label">{entity.name}</span>
      <div
        className={`rf-circle-node ${isHighlighted ? 'selected' : ''} ${data.isDimmed ? 'dimmed' : ''}`}
        style={{
          width: entity.nodeSize || 18,
          height: entity.nodeSize || 18,
          backgroundColor: entity.nodeColor || '#ef4461',
          boxShadow: isHighlighted
            ? '0 0 0 2.5px #ffffff, 0 0 18px rgba(239, 68, 97, 0.7)'
            : '0 0 12px rgba(239, 68, 97, 0.45)',
        }}
      >
        <div className="rf-node-hover-tag">
          {entity.name} · i-Score {entity.iScore} ({entity.riskLevel})
        </div>
      </div>
      <Handle type="target" position={Position.Left} style={hiddenHandleStyle} />
      <Handle type="source" position={Position.Right} style={hiddenHandleStyle} />
    </div>
  );
}

export function VendorClusterNode({ data, selected }) {
  const entity = data.entity;
  const size = data.size || 15;
  const isHighlighted = data.isSelected || selected;

  return (
    <div
      className={`rf-circle-node ${isHighlighted ? 'selected' : ''} ${data.isDimmed ? 'dimmed' : ''}`}
      style={{
        width: size,
        height: size,
        backgroundColor: data.color || '#f3a833',
        border: '1px solid rgba(255,255,255,0.16)',
      }}
    >
      <Handle type="target" position={Position.Left} style={hiddenHandleStyle} />
      <Handle type="source" position={Position.Right} style={hiddenHandleStyle} />
      <div className="rf-node-hover-tag">
        {entity.name} · i-Score {entity.iScore} ({entity.riskLevel})
      </div>
    </div>
  );
}

export function OrbitalNode({ data }) {
  const size = data.size || 12;
  return (
    <div
      className="rf-circle-node"
      style={{
        width: size,
        height: size,
        backgroundColor: data.fill || '#3c174a',
        border: `1px solid ${data.stroke || '#64247a'}`,
        opacity: data.isDimmed ? 0.14 : 0.9,
      }}
    >
      <div className="rf-node-hover-tag">{data.label}</div>
    </div>
  );
}

export function TierLabelNode({ data }) {
  return (
    <div className="rf-tier-annotation">
      <div className="rf-tier-title">{data.title}</div>
      <div className="rf-tier-count">{data.count}</div>
    </div>
  );
}
