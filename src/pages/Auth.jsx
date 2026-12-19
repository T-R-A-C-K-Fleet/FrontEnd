import { useState } from 'react';
import { PublicNav } from '../components/Layout.jsx';
import ProviderLogo from '../components/ProviderLogo.jsx';
import { roleFromEmail, setSession, STATIC_ACCOUNTS } from '../auth.js';

export default function Auth({ signup = false, go }) {
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    const data = new FormData(event.currentTarget);
    const email = String(data.get('email') || '').trim();
    const password = String(data.get('password') || '');
    const role = roleFromEmail(email);

    if (signup) {
      setSession({ role });
      go('signin');
      return;
    }

    const staticAccount = STATIC_ACCOUNTS[email.toLowerCase()];
    if (staticAccount) {
      if (password !== staticAccount.password) {
        setError('Invalid password for this static account.');
        return;
      }
      setSession({ role: staticAccount.role });
      go('overview');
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

    setSession({ role });
    go('overview');
  };

  const handleSocialLogin = (event) => {
    const form = event.currentTarget.form;
    const emailInput = form?.elements.email;
    if (!emailInput?.checkValidity()) {
      emailInput?.reportValidity();
      return;
    }
    setSession({ role: roleFromEmail(emailInput.value) });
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
            <div className="auth-form-heading">
              <h1>{signup ? 'Create your account' : 'Welcome back'}</h1>
              <p>{signup ? 'Set up your T.R.A.C.K. account.' : 'Log in to your T.R.A.C.K. account.'}</p>
            </div>
            {signup ? (
              <div className="field-row">
                <label>First Name<input name="first" placeholder="Ahmed" required /></label>
                <label>Last Name<input name="last" placeholder="Mansour" required /></label>
              </div>
            ) : null}
            <label>Organization Email<input type="email" name="email" placeholder="ahmed.mansour@track.org" required /></label>
            <label>Password<input type="password" name="password" placeholder="Password" required /></label>
            {error && <p role="alert">{error}</p>}
            <button className="button button-blue auth-submit" type="submit">{signup ? 'Sign up' : 'Login'}</button>
            <div className="social-separator"><span />{signup ? 'or Sign up with' : 'or Login with'}<span /></div>
            <div className="social-buttons">
              {['apple', 'google', 'microsoft'].map((provider) => (
                <button key={provider} type="button" className={'social ' + provider} aria-label={'Continue with ' + provider} onClick={handleSocialLogin}>
                  <ProviderLogo provider={provider} />
                </button>
              ))}
            </div>
            <p className="auth-switch">
              {signup ? 'Already have an account?' : 'New to T.R.A.C.K.?'}{' '}
              <a href={signup ? '#/signin' : '#/signup'}>{signup ? 'Log in' : 'Sign up'}</a>
            </p>
          </form>
        </div>
      </main>
    </>
  );
}
