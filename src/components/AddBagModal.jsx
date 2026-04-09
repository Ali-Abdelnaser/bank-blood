import React from 'react';

const AddBagModal = ({ show, onClose, onAdd, newBag, setNewBag, loading, isEdit }) => {
  if (!show) return null;

  return (
    <div className="modal-overlay fade-in" onClick={onClose}>
      <div className="modal-content scale-in" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{isEdit ? 'Edit Blood Unit' : 'Register Blood Unit'}</h3>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>
        <form onSubmit={onAdd} className="bag-form">
          <div className="form-group">
            <label>Donor Full Name</label>
            <input className="glass-input" type="text" placeholder="e.g. Ahmed Ali" value={newBag.donorName} onChange={e => setNewBag({...newBag, donorName: e.target.value})} required />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Age</label>
              <input className="glass-input" type="number" placeholder="25" value={newBag.donorAge} onChange={e => setNewBag({...newBag, donorAge: e.target.value})} required />
            </div>
            <div className="form-group">
              <label>Gender</label>
              <select className="glass-input" value={newBag.donorGender} onChange={e => setNewBag({...newBag, donorGender: e.target.value})}>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label>Phone Number</label>
            <input className="glass-input" type="tel" placeholder="01xxxxxxxxx" value={newBag.donorPhone} onChange={e => setNewBag({...newBag, donorPhone: e.target.value})} required />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Blood Group</label>
              <select className="glass-input" value={newBag.bloodType} onChange={e => setNewBag({...newBag, bloodType: e.target.value})}>
                {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Auto-Expiry (42 Days)</label>
              <div className="auto-val glass-input">
                {(() => {
                  const d = new Date();
                  d.setDate(d.getDate() + 42);
                  return d.toLocaleDateString();
                })()}
              </div>
            </div>
          </div>
          <button type="submit" className="btn-primary auth-submit" disabled={loading}>
            {loading ? 'Processing...' : (isEdit ? 'Update Record' : 'Add to Inventory')}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddBagModal;
