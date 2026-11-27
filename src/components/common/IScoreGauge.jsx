import React from 'react';
import { getRiskColor, getRiskLevel } from '../../data/procurementData';
import { RiskBadge } from './RiskBadge';

export function IScoreGauge({ score = 10, level }) {
  const clamped = Math.max(0, Math.min(100, Number(score) || 0));
  const resolvedLevel = level || getRiskLevel(clamped);
  const strokeColor = getRiskColor(resolvedLevel);

  // SVG 240-degree arc geometry matching reference image
  const size = 166;
  const cx = size / 2;
  const cy = size / 2 + 4;
  const radius = 64;
  const startAngle = 150; // bottom-left
  const totalSweep = 240; // sweeps clockwise over top to bottom-right (390 deg)
  const endAngle = startAngle + totalSweep;

  const polarToCartesian = (angleDeg) => {
    const rad = (angleDeg * Math.PI) / 180;
    return {
      x: cx + radius * Math.cos(rad),
      y: cy + radius * Math.sin(rad),
    };
  };

  const describeArc = (start, end) => {
    const s = polarToCartesian(start);
    const e = polarToCartesian(end);
    const largeArc = end - start <= 180 ? '0' : '1';
    return `M ${s.x} ${s.y} A ${radius} ${radius} 0 ${largeArc} 1 ${e.x} ${e.y}`;
  };

  const progressSweep = Math.max(4, (clamped / 100) * totalSweep);
  const trackPath = describeArc(startAngle, endAngle);
  const valuePath = describeArc(startAngle, startAngle + progressSweep);

  const p0 = polarToCartesian(startAngle);
  const p100 = polarToCartesian(endAngle);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
      <svg width={size} height={142} viewBox={`0 0 ${size} 142`}>
        {/* Subtle dark background arc */}
        <path
          d={trackPath}
          fill="none"
          stroke="#23244a"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        {/* Active score arc */}
        <path
          d={valuePath}
          fill="none"
          stroke={strokeColor}
          strokeWidth="6.5"
          strokeLinecap="round"
          style={{
            filter: `drop-shadow(0 0 6px ${strokeColor}66)`,
            transition: 'all 0.35s ease',
          }}
        />
        {/* 0 and 100 endpoints */}
        <text
          x={p0.x + 2}
          y={p0.y + 16}
          textAnchor="middle"
          fill="#6e7485"
          fontSize="10"
          fontWeight="500"
        >
          0
        </text>
        <text
          x={p100.x - 4}
          y={p100.y + 16}
          textAnchor="middle"
          fill="#6e7485"
          fontSize="10"
          fontWeight="500"
        >
          100
        </text>

        {/* Center text */}
        <text
          x={cx}
          y={cy - 18}
          textAnchor="middle"
          fill="#a1a7b5"
          fontSize="10.5"
          fontWeight="500"
        >
          i-Score™
        </text>
        <text
          x={cx}
          y={cy + 20}
          textAnchor="middle"
          fill={strokeColor}
          fontSize="38"
          fontWeight="600"
          letterSpacing="-1"
        >
          {clamped}
        </text>
      </svg>
      <div style={{ marginTop: '-12px' }}>
        <RiskBadge level={resolvedLevel} />
      </div>
    </div>
  );
}
