import React from 'react';
import './Sidebar.css';

function Sidebar({
  world,
  selectedEntity,
  onSelectEntity,
  filterType,
  onFilterChange,
  viewMode,
  onViewModeChange,
}) {
  const filteredEntities = filterType === 'all'
    ? world.entities
    : world.entities.filter(e => e.type === filterType);

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h1>🌑 ShadowForge</h1>
      </div>

      <div className="view-controls">
        <button
          className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
          onClick={() => onViewModeChange('list')}
          title="List View"
        >
          ☰
        </button>
        <button
          className={`view-btn ${viewMode === 'graph' ? 'active' : ''}`}
          onClick={() => onViewModeChange('graph')}
          title="Graph View"
        >
          🔗
        </button>
      </div>

      <div className="filter-controls">
        <label>Filter by Type:</label>
        <select value={filterType} onChange={(e) => onFilterChange(e.target.value)}>
          <option value="all">All Entities</option>
          <option value="location">Locations</option>
          <option value="character">Characters</option>
          <option value="faction">Factions</option>
          <option value="magic">Magic Systems</option>
          <option value="event">Events</option>
          <option value="item">Items</option>
        </select>
      </div>

      <div className="entities-list">
        <h3>Entities ({filteredEntities.length})</h3>
        <div className="entities-scroll">
          {filteredEntities.map(entity => (
            <div
              key={entity.id}
              className={`entity-item ${selectedEntity?.id === entity.id ? 'selected' : ''}`}
              onClick={() => onSelectEntity(entity)}
            >
              <div className="entity-type">{entity.type[0].toUpperCase()}</div>
              <div className="entity-name">{entity.name}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
