import { useEffect, useState } from 'react';

const emptyForm = { name: '', email: '', password: '', confirmPassword: '' };

export default function AuthModal({ open, onClose, onSuccess, user, onLogout }) {
  const [form, setForm] = useState(emptyForm);
  const [isRegistering, setIsRegistering] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) {
      setForm(emptyForm);
      setIsRegistering(false);
      setError('');
    }
  }, [open]);

  if (!open) return null;

  const submit = (event) => {
    event.preventDefault();
    setError('');
    const name = form.name.trim();
    const email = form.email.trim();
    if (!name || !email || !form.password) {
      setError('Please fill in all the fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    if (isRegistering && form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    onSuccess({ name, email });
    onClose();
  };

  return (
    <div className="modal" onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="modal-content" role="dialog" aria-modal="true" aria-labelledby="auth-title">
        <button className="close" type="button" onClick={onClose} aria-label="Close dialog">&times;</button>
        {user ? (
          <>
            <h2 id="auth-title">Your Account</h2>
            <p className="account-summary">Signed in as {user.email}</p>
            <button type="button" className="submit-btn" onClick={() => { onLogout(); onClose(); }}>Sign Out</button>
          </>
        ) : (
          <>
            <h2 id="auth-title">{isRegistering ? 'Create Account' : 'Login / Sign Up'}</h2>
            <form onSubmit={submit} noValidate>
              <div className="form-group">
                <label htmlFor="auth-name">Full Name</label>
                <input id="auth-name" autoComplete="name" required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Enter your name" />
              </div>
              <div className="form-group">
                <label htmlFor="auth-email">Email</label>
                <input id="auth-email" type="email" autoComplete="email" required value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="Enter your email" />
              </div>
              <div className="form-group">
                <label htmlFor="auth-password">Password</label>
                <input id="auth-password" type="password" autoComplete={isRegistering ? 'new-password' : 'current-password'} minLength="6" required value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} placeholder="Enter password" />
              </div>
              {isRegistering && (
                <div className="form-group">
                  <label htmlFor="auth-confirm-password">Confirm Password</label>
                  <input id="auth-confirm-password" type="password" autoComplete="new-password" required value={form.confirmPassword} onChange={(event) => setForm({ ...form, confirmPassword: event.target.value })} placeholder="Confirm password" />
                </div>
              )}
              {error && <p className="form-error" role="alert">{error}</p>}
              <button type="submit" className="submit-btn">{isRegistering ? 'Register' : 'Submit'}</button>
            </form>
            <p className="auth-switch">
              {isRegistering ? 'Already have an account?' : 'New to TheTinyLoops?'}{' '}
              <button type="button" onClick={() => { setIsRegistering(!isRegistering); setError(''); }}>
                {isRegistering ? 'Login' : 'Create account'}
              </button>
            </p>
          </>
        )}
      </section>
    </div>
  );
}
