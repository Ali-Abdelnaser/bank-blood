import React from 'react';

const CustomAlert = ({ show, title, message, type, onConfirm, onCancel, confirmText, cancelText }) => {
  if (!show) return null;

  return (
    <div className="modal-overlay alert-overlay fade-in">
      <div className="modal-content alert-content scale-in">
        <div className={`alert-icon ${type}`}>
          {type === 'success' && '✅'}
          {type === 'warning' && '⚠️'}
          {type === 'danger' && '🚨'}
          {type === 'info' && 'ℹ️'}
        </div>
        
        <h2>{title}</h2>
        <p>{message}</p>

        <div className="alert-actions">
          {onCancel && (
            <button className="btn-secondary" onClick={onCancel}>
              {cancelText || 'Cancel'}
            </button>
          )}
          <button className={`btn-primary ${type === 'danger' ? 'btn-red' : ''}`} onClick={onConfirm}>
            {confirmText || 'OK'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomAlert;
