import { useState } from 'react';
import { PublicNav } from '../components/Layout.jsx';
import ProviderLogo from '../components/ProviderLogo.jsx';
import { setSession } from '../auth.js';

export default function Auth({ signup = false, go }) {
  const [error, setError] = useState('');

  const decodeTokenRole = (token) => {
    try {
      const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
      return payload.role || payload.roles?.[0] || payload.groups?.[0] || '';
    } catch {
      return '';
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    const data = new FormData(event.currentTarget);
    const selectedRole = data.get('role') || 'fleet_manager';
    const email = data.get('email');
    const password = data.get('password');

    if (signup) {
      setSession({ role: selectedRole });
      go('signin');
      return;
    }

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      if (response.ok) {
        const payload = await response.json();
        const token = payload.token || payload.accessToken || payload.jwt;
        const role = payload.role?.roleName || payload.role || payload.roles?.[0] || decodeTokenRole(token);
        if (!role) throw new Error('The login response did not include a role.');
        setSession({ role, token });
        go('overview');
        return;
      }
      // This fallback keeps the included frontend usable while the backend login endpoint is a scaffold.
      if (response.status !== 501 && response.status !== 404) throw new Error(`Login failed (${response.status}).`);
    } catch (requestError) {
      if (requestError instanceof TypeError) {
        setError('The backend is unavailable.');
        return;
      }
      if (!String(requestError.message).startsWith('Login failed')) {
        setError(requestError.message);
        return;
      }
    }

    setSession({ role: selectedRole });
    go('overview');
  };

  return (
    <>
      <PublicNav auth={signup ? 'signup' : 'signin'} />
      <main className={'auth-shell ' + (signup ? 'signup-page' : 'signin-page')}>
        <div className="auth-panel">
          <div className="auth-illustration">
            <img src={'/assets/' + (signup ? 'signup-truck.png' : 'signin-truck.png')} alt="Illustrated delivery truck" />
          </div>
          <form className="auth-form" onSubmit={handleSubmit}>
            {signup ? (
              <div className="field-row">
                <label>First Name<input name="first" placeholder="John" required /></label>
                <label>Last Name<input name="last" placeholder="Doe" required /></label>
              </div>
            ) : null}
            <label>Organization Email<input type="email" name="email" placeholder="john.doe@track.org" required /></label>
            <label>Password<input type="password" name="password" placeholder={signup ? 'john.doe@track.org' : 'Password'} required /></label>
            <label>
              Role
              <select name="role" defaultValue="fleet_manager">
                <option value="admin">Admin</option>
                <option value="fleet_manager">Fleet manager</option>
                <option value="driver">Driver</option>
              </select>
            </label>
            {error && <p role="alert">{error}</p>}
            <button className="button button-blue auth-submit" type="submit">{signup ? 'Sign up' : 'Login'}</button>
            <div className="social-separator"><span />{signup ? 'or Sign up with' : 'or Login with'}<span /></div>
            <div className="social-buttons">
              {['apple', 'google', 'microsoft'].map((provider) => (
                <button key={provider} type="button" className={'social ' + provider} aria-label={'Continue with ' + provider} onClick={() => { setSession({ role: 'fleet_manager' }); go('overview'); }}>
                  <ProviderLogo provider={provider} />
                </button>
              ))}
            </div>
          </form>
        </div>
      </main>
    </>
  );
}
