import React, { useState, useEffect } from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import MainView from './components/MainView';
import EntityGraph from './components/EntityGraph';
import { useWorldState } from './hooks/useWorldState';

function App() {
  const { world, addEntity, updateEntity, deleteEntity, addLink, removeLink } = useWorldState();
  const [selectedEntity, setSelectedEntity] = useState(null);
  const [viewMode, setViewMode] = useState('list');
  const [filterType, setFilterType] = useState('all');

  return (
    <div className="app">
      <Sidebar
        world={world}
        selectedEntity={selectedEntity}
        onSelectEntity={setSelectedEntity}
        filterType={filterType}
        onFilterChange={setFilterType}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />
      <div className="main-content">
        {viewMode === 'list' ? (
          <MainView
            selectedEntity={selectedEntity}
            onSelectEntity={setSelectedEntity}
            world={world}
            onAddEntity={addEntity}
            onUpdateEntity={updateEntity}
            onDeleteEntity={deleteEntity}
            onAddLink={addLink}
            onRemoveLink={removeLink}
          />
        ) : (
          <EntityGraph
            world={world}
            selectedEntity={selectedEntity}
            onSelectEntity={setSelectedEntity}
          />
        )}
      </div>
    </div>
  );
}

export default App;
