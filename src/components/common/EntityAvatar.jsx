import React from 'react';

export function EntityAvatar({ initials = 'BS', color }) {
  return (
    <div
      className="entity-avatar"
      style={
        color
          ? {
              border: `2px solid ${color}`,
            }
          : undefined
      }
    >
      <span>{initials}</span>
    </div>
  );
}
