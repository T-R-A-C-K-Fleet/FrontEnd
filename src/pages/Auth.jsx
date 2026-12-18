import { PublicNav } from '../components/Layout.jsx';
import ProviderLogo from '../components/ProviderLogo.jsx';

export default function Auth({ signup = false, go }) {
  const handleSubmit = (event) => {
    event.preventDefault();
    go(signup ? 'signin' : 'overview');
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
            ) : (
              <label>Organization Email<input type="email" name="email" placeholder="john.doe@track.org" required /></label>
            )}
            <label>Password<input type="password" name="password" placeholder={signup ? 'john.doe@track.org' : 'Password'} required /></label>
            <button className="button button-blue auth-submit" type="submit">{signup ? 'Sign up' : 'Login'}</button>
            <div className="social-separator"><span />{signup ? 'or Sign up with' : 'or Login with'}<span /></div>
            <div className="social-buttons">
              {['apple', 'google', 'microsoft'].map((provider) => (
                <button key={provider} type="button" className={'social ' + provider} aria-label={'Continue with ' + provider} onClick={() => go('overview')}>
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
