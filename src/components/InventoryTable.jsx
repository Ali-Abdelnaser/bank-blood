import React from 'react';

const InventoryTable = ({ inventory, onDispense, onEdit }) => {
  return (
    <section className="table-section glass-card">
      <div className="table-header">
        <h3>Available Stock ({inventory.length} units)</h3>
      </div>
      <div className="table-wrapper">
        <table className="inventory-table">
          <thead>
            <tr>
              <th>Donor</th>
              <th>Type</th>
              <th>Expiry Date</th>
              <th>Status Condition</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {inventory.map(bag => {
              const daysLeft = Math.ceil((new Date(bag.expiryDate) - new Date()) / (1000 * 60 * 60 * 24));
              return (
                <tr key={bag.id}>
                  <td>
                    <div className="donor-info">
                      <strong>{bag.donorName}</strong>
                      <span>{bag.donorPhone} • {bag.donorAge}y • {bag.donorGender}</span>
                    </div>
                  </td>
                  <td><span className={`blood-badge ${bag.bloodType.replace('+', 'pos').replace('-', 'neg')}`}>{bag.bloodType}</span></td>
                  <td>{bag.expiryDate}</td>
                  <td>
                    <span className={`status-pill ${daysLeft < 7 ? 'urgent' : 'safe-stock'}`}>
                      {daysLeft <= 0 ? 'EXPIRED' : `${daysLeft} Days Left`}
                    </span>
                  </td>
                  <td>
                    <div className="action-btns">
                      <button className="btn-edit" onClick={() => onEdit(bag)}>Edit</button>
                      <button className="btn-delete" onClick={() => onDispense(bag.id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              );
            })}
            {inventory.length === 0 && <tr><td colSpan="5" className="empty-row">No records found. Click add to start.</td></tr>}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default InventoryTable;
