import Icon from '../components/Icon.jsx';
import { PublicNav } from '../components/Layout.jsx';

const features = [
  ['activity', 'Live telemetry', 'Engine health, oil level and fuel efficiency from every vehicle, plus GPS tracking.'],
  ['trend', 'Predictive maintenance', 'Remaining useful life estimates flag faults before they become roadside repairs.'],
  ['bell', 'Alerts for every role', 'Visual and audio fault alerts, with dashboards for fleet managers, drivers and admins.'],
];

export default function Landing() {
  return (
    <>
      <PublicNav />
      <main className="landing-main">
        <section className="hero-copy">
          <span className="eyebrow badge-blue">Fleet management for road vehicles</span>
          <h1>Know your fleet before<br />it breaks down.</h1>
          <p>T.R.A.C.K. connects road vehicles to live telemetry, GPS tracking and predictive maintenance, so repairs happen before breakdowns do.</p>
          <div className="hero-actions">
            <a className="button button-blue" href="#/signup">Get started</a>
            <a className="button button-outline" href="#/home#about">See how it works</a>
          </div>
          <div className="compatibility">OBD-II <span>·</span> CAN <span>·</span> GPS <span>·</span> Cellular</div>
        </section>
        <figure className="hero-art">
          <img src="/assets/hero-truck.png" alt="Illustration of a connected cargo truck" />
        </figure>
        <section className="feature-grid" id="about">
          {features.map(([icon, title, text]) => (
            <article className="feature-card" key={title}>
              <span className="feature-icon"><Icon name={icon} size={24} /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </section>
      </main>
    </>
  );
}
