import React from 'react';

const AuthPage = ({ 
  mode, 
  setMode, 
  name,
  setName,
  email, 
  setEmail, 
  password, 
  setPassword, 
  handleAuth, 
  error, 
  loading, 
  onBack 
}) => {
  return (
    <div className="auth-container fade-in">
      <button className="back-btn" onClick={onBack}>← Back to Home</button>
      
      <div className="auth-card glass-card">
        <div className="auth-header">
          <div className="dot"></div>
          <h1>{mode === 'login' ? 'Admin Portal Login' : 'Admin Portal Registration'}</h1>
          <p>Secure access for blood bank personnel</p>
        </div>

        {error && <div className="error-msg">{error}</div>}

        <form className="auth-form" onSubmit={handleAuth}>
          {mode === 'signup' && (
            <div className="input-group">
              <label>Full Name</label>
              <input type="text" placeholder="John Doe" value={name} onChange={e => setName(e.target.value)} required />
            </div>
          )}
          <div className="input-group">
            <label>Email Address</label>
            <input type="email" placeholder="admin@bankblood.com" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required />
          </div>
          <button type="submit" className="btn-primary auth-submit" disabled={loading}>
            {loading ? 'Authenticating...' : (mode === 'login' ? 'Login to Dashboard' : 'Register')}
          </button>
        </form>
        
        <div className="auth-toggle" style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.9rem' }}>
          {mode === 'login' ? (
            <p>Don't have an account? <span onClick={() => setMode('signup')} style={{ color: 'var(--primary)', cursor: 'pointer', fontWeight: 'bold' }}>Register</span></p>
          ) : (
            <p>Already have an account? <span onClick={() => setMode('login')} style={{ color: 'var(--primary)', cursor: 'pointer', fontWeight: 'bold' }}>Login</span></p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
