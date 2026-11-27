import React from 'react';
import { BaseEdge, getBezierPath } from '@xyflow/react';

export function ProcurementEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data,
}) {
  const [edgePath] = getBezierPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
    curvature: 0.24,
  });

  const isHighlighted = data?.isHighlighted;
  const isDimmed = data?.dimmed || data?.isMuted;

  return (
    <BaseEdge
      id={id}
      path={edgePath}
      style={{
        stroke: data?.color || '#eab308',
        strokeWidth: isHighlighted ? 1.8 : 0.85,
        strokeOpacity: isHighlighted ? 0.92 : isDimmed ? 0.08 : 0.42,
      }}
    />
  );
}
