import React from 'react';

const AuthPage = ({ 
  mode, 
  setMode, 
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
          <h1>{mode === 'login' ? 'Admin Login' : 'Secure Register'}</h1>
          <p>{mode === 'login' ? 'Enter your credentials to access the dashboard' : 'Create a new admin account for the system'}</p>
        </div>

        {error && <div className="error-msg">{error}</div>}

        <form className="auth-form" onSubmit={handleAuth}>
          <div className="input-group">
            <label>Email Address</label>
            <input type="email" placeholder="admin@bankblood.com" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required />
          </div>
          <button type="submit" className="btn-primary auth-submit" disabled={loading}>
            {loading ? 'Authenticating...' : (mode === 'login' ? 'Login to System' : 'Create Account')}
          </button>
        </form>

        <div className="auth-footer">
          {mode === 'login' ? (
            <p>New admin? <span onClick={() => setMode('register')}>Create account</span></p>
          ) : (
            <p>Have account? <span onClick={() => setMode('login')}>Login here</span></p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
