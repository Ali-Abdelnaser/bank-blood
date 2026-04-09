import React, { useState } from 'react';
import { SensorCard } from '../components/DashboardComponents';
import InventoryTable from '../components/InventoryTable';
import AddBagModal from '../components/AddBagModal';

const Dashboard = ({ 
  user, 
  handleLogout, 
  activeTab, 
  setActiveTab, 
  fridgeData, 
  simulateDeviceData, 
  inventory, 
  stockCounts,
  searchTerm,
  setSearchTerm,
  filterType,
  setFilterType,
  handleDispense, 
  handleEditOpen,
  handleAddBag, 
  newBag, 
  setNewBag, 
  loading,
  showAddModal,
  setShowAddModal,
  editingBag,
  setEditingBag
}) => {
  const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  return (
    <div className="dashboard-container fade-in">
      <nav className="dashboard-nav glass-card">
        <div className="logo">
          <span className="dot"></span>
          Bank<span>Blood</span>
        </div>
        <div className="tab-switcher">
          <button className={activeTab === 'monitoring' ? 'active' : ''} onClick={() => setActiveTab('monitoring')}>Home</button>
          <button className={activeTab === 'inventory' ? 'active' : ''} onClick={() => setActiveTab('inventory')}>Inventory</button>
        </div>
        <div className="user-profile">
          <span>{user?.email}</span>
          <button className="btn-logout" onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <div className="tab-container">
        {activeTab === 'monitoring' && (
          <div className="tab-pane home-pane fade-in">
            <div className="home-hero-stage">
              {/* Main Temperature Gauge */}
              <div className={`main-gauge-container ${!fridgeData.tempSafe ? 'temp-alert' : ''}`}>
                <div className="gauge-outer">
                  <div className="gauge-inner glass-card">
                    <span className="label">Live Temp</span>
                    <div className="value-group">
                      <span className="current-value">{fridgeData.temp}</span>
                      <span className="unit">°C</span>
                    </div>
                    <div className="status-badge">
                      <span className="pulse-dot"></span>
                      {fridgeData.tempSafe ? 'SYSTEM OPTIMIZED' : 'CRITICAL WARNING'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Secondary Telemetry Grid */}
              <div className="side-telemetry">
                <div className={`status-display glass-card ${fridgeData.doorOpen ? 'door-warning' : ''} ${fridgeData.doorAlarm ? 'emergency-blink' : ''}`}>
                  <div className="st-icon">{fridgeData.doorOpen ? '🔓' : '🔒'}</div>
                  <div className="st-info">
                    <label>DOOR STATUS</label>
                    <h3>{fridgeData.doorOpen ? 'OPEN' : 'SECURED'}</h3>
                  </div>
                </div>

                <div className="status-display glass-card">
                  <div className="st-icon health-beat">⚡</div>
                  <div className="st-info">
                    <label>POWER FEED</label>
                    <h3 className="text-success">STABLE</h3>
                  </div>
                </div>

                <div className="status-display glass-card">
                  <div className="st-icon rotating">⚙️</div>
                  <div className="st-info">
                    <label>SYNC STATUS</label>
                    <h3 className="text-secondary">ACTIVE</h3>
                  </div>
                </div>
              </div>
            </div>

            <div className="simulation-dock">
              <section className="simulation-tool glass-card">
                <div className="sim-header">
                  <h3>Hardware Control Simulator</h3>
                  <button className="btn-primary" onClick={simulateDeviceData}>Generate IoT Telemetry</button>
                </div>
              </section>
            </div>
          </div>
        )}

        {activeTab === 'inventory' && (
          <div className="tab-pane fade-in">
            <header className="dashboard-header inventory-header">
              <div>
                <h1>Blood Inventory</h1>
                <p>Manage and track stored blood units</p>
              </div>
              <button className="btn-primary add-trigger" onClick={() => setShowAddModal(true)}>
                + Register New Unit
              </button>
            </header>

            {/* Stock Summary Bar */}
            <section className="stock-summary-bar glass-card fade-in">
              {bloodTypes.map(type => (
                <div key={type} className={`stock-item ${stockCounts[type] > 0 ? 'has-stock' : 'empty'}`}>
                  <span className="type-label">{type}</span>
                  <span className="count-val">{stockCounts[type] || 0}</span>
                </div>
              ))}
            </section>

            {/* Search and Filters */}
            <div className="inventory-controls fade-in">
              <div className="search-box glass-card">
                <span className="search-icon">🔍</span>
                <input 
                  type="text" 
                  placeholder="Search by donor name or phone..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="filter-box glass-card">
                <label>Filter by:</label>
                <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
                  <option value="All">All Blood Types</option>
                  {bloodTypes.map(type => <option key={type} value={type}>{type}</option>)}
                </select>
              </div>
            </div>

            <div className="inventory-layout-full">
              <InventoryTable 
                inventory={inventory} 
                onDispense={handleDispense} 
                onEdit={handleEditOpen}
              />
            </div>
          </div>
        )}
      </div>

      <AddBagModal 
        show={showAddModal}
        onClose={() => {
          setShowAddModal(false);
          setEditingBag(null);
          setNewBag({ donorName: '', donorPhone: '', donorAge: '', donorGender: 'Male', bloodType: 'A+' });
        }}
        onAdd={handleAddBag}
        newBag={newBag}
        setNewBag={setNewBag}
        loading={loading}
        isEdit={!!editingBag}
      />
    </div>
  );
};

export default Dashboard;
