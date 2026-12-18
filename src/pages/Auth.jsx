import { PublicNav } from '../components/Layout.jsx';
import ProviderLogo from '../components/ProviderLogo.jsx';

export default function Auth({ signup = false, go }) {
  const handleSubmit = (event) => {
    event.preventDefault();
    go(signup ? 'signin' : 'overview');
  };

  return (
    <>
      <PublicNav auth />
      <main className="auth-shell">
        <div className="auth-panel">
          <div className="auth-copy">
            <span className="eyebrow">{signup ? 'Create your workspace' : 'Welcome back'}</span>
            <h1>{signup ? 'Start your fleet journey.' : 'Good to see you again.'}</h1>
            <p>{signup ? 'Create an organization account to connect your vehicles.' : 'Sign in to see what’s happening across your fleet.'}</p>
          </div>
          <form className="auth-form" onSubmit={handleSubmit}>
            {signup && (
              <div className="field-row">
                <label>First name<input name="first" placeholder="Alex" required /></label>
                <label>Last name<input name="last" placeholder="Rivera" required /></label>
              </div>
            )}
            <label>Organization Email<input type="email" name="email" placeholder="john.doe@track.org" required /></label>
            {signup && <label>Organization name<input name="organization" placeholder="Acme Logistics" required /></label>}
            <label>Password<input type="password" name="password" placeholder="Password" minLength={8} required /></label>
            <button className="button button-blue auth-submit" type="submit">{signup ? 'Create account' : 'Login'}</button>
            <div className="social-separator"><span />{signup ? 'or sign up with' : 'or Login with'}<span /></div>
            <div className="social-buttons">
              <button type="button" className="social apple" aria-label="Continue with Apple"><ProviderLogo provider="apple" /></button>
              <button type="button" className="social google" aria-label="Continue with Google"><ProviderLogo provider="google" /></button>
              <button type="button" className="social microsoft" aria-label="Continue with Microsoft"><ProviderLogo provider="microsoft" /></button>
            </div>
            <p className="auth-switch">
              {signup ? 'Already have an account?' : 'New to T.R.A.C.K.?'}{' '}
              <a href={`#/${signup ? 'signin' : 'signup'}`}>{signup ? 'Sign in' : 'Create an account'}</a>
            </p>
          </form>
          <div className="auth-illustration">
            <img src="assets/truck-cargo.png" alt="T.R.A.C.K. delivery truck illustration" />
          </div>
        </div>
      </main>
    </>
  );
}
