import React, { useState } from 'react';
import { SlidersHorizontal, Search, Maximize2, X } from 'lucide-react';

export function GraphBottomBar({
  filterPanelOpen,
  onToggleFilterPanel,
  searchTerm,
  onSearchChange,
  onFitView,
}) {
  const [searchExpanded, setSearchExpanded] = useState(false);

  return (
    <div className="graph-bottom-bar">
      <button
        type="button"
        className={`graph-bottom-btn ${filterPanelOpen ? 'active' : ''}`}
        onClick={onToggleFilterPanel}
        title="Toggle Graph Filters"
      >
        <SlidersHorizontal size={14} />
      </button>

      <div className="graph-bottom-divider" />

      {!searchExpanded && !searchTerm ? (
        <button
          type="button"
          className="graph-bottom-btn"
          onClick={() => setSearchExpanded(true)}
        >
          <Search size={14} />
          <span>Search</span>
        </button>
      ) : (
        <div className="graph-search-input-wrap">
          <Search size={14} color="#9ca3af" />
          <input
            autoFocus
            className="graph-search-input"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Find vendor in graph..."
          />
          <button
            type="button"
            onClick={() => {
              onSearchChange('');
              setSearchExpanded(false);
            }}
            style={{ color: '#9ca3af', display: 'flex' }}
            title="Clear search"
          >
            <X size={13} />
          </button>
        </div>
      )}

      <div className="graph-bottom-divider" />

      <button
        type="button"
        className="graph-bottom-btn"
        onClick={onFitView}
        title="Fit Graph to Viewport"
      >
        <Maximize2 size={13} />
      </button>
    </div>
  );
}
