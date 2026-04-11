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
          <div className="profile-trigger">
            <div className="profile-icon">👤</div>
            <span>Profile</span>
            
            {/* Professional Dropdown Menu */}
            <div className="profile-dropdown glass-card">
              <div className="dropdown-header">
                <div className="user-avatar">{user?.displayName?.[0] || 'A'}</div>
                <div className="user-meta">
                  <strong>{user?.displayName || 'Admin User'}</strong>
                  <span>{user?.email}</span>
                </div>
              </div>
              <div className="dropdown-divider"></div>
              <button className="dropdown-item logout-item" onClick={handleLogout}>
                <span className="icon">🚀</span> Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="tab-container">
        {activeTab === 'monitoring' && (
          <div className="tab-pane home-pane fade-in">
            <div className="home-central-stage">
              <div className={`main-gauge-container ${!fridgeData.tempSafe ? 'temp-alert' : 'temp-safe'}`}>
                <div className="gauge-background-ring"></div>
                <div className="gauge-outer">
                  <div className="gauge-inner glass-card">
                    <span className="label">Live Temp</span>
                    <div className="value-group">
                      <span className="current-value">{fridgeData.temp}</span>
                      <span className="unit">°C</span>
                    </div>
                    <div className="status-badge">
                      <span className="pulse-dot"></span>
                      <span>{fridgeData.tempSafe ? 'SYSTEM OPTIMIZED' : 'CRITICAL WARNING'}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Vitals Horizontal Dock */}
              <div className="vitals-dock">
                {/* Door Vital */}
                <div className={`vital-capsule glass-card ${fridgeData.doorOpen ? 'warning' : 'safe'} ${fridgeData.doorAlarm ? 'emergency' : ''}`}>
                  <div className="capsule-icon">{fridgeData.doorOpen ? '🔓' : '🔒'}</div>
                  <div className="capsule-label">DOOR: {fridgeData.doorOpen ? 'OPEN' : 'SECURED'}</div>
                  <div className="capsule-wave"><span></span><span></span><span></span></div>
                </div>

                {/* Power Vital */}
                <div className="vital-capsule glass-card safe">
                  <div className="capsule-icon health-beat">⚡</div>
                  <div className="capsule-label">POWER: NOMINAL</div>
                  <div className="capsule-wave"><span></span><span></span><span></span></div>
                </div>

                {/* Sync Vital */}
                <div className="vital-capsule glass-card secondary">
                  <div className="capsule-icon rotating">⚙️</div>
                  <div className="capsule-label">DATA: SYNCED</div>
                  <div className="capsule-wave"><span></span><span></span><span></span></div>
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
