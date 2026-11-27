import React from 'react';

export function RiskBadge({ level }) {
  const normalized = (level || 'LOW').toUpperCase();
  return <span className={`risk-badge ${normalized}`}>{normalized}</span>;
}
