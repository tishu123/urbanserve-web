import { Link } from '../router';
import { useStore } from '../store';
import { contentFor, formatINR, slugify } from '../catalog';
import { ErrorBox, Icon, Loading } from '../components/ui';

export default function Home() {
  const { categories, catError, loading, city } = useStore();

  return (
    <>
      <section className="home-hero">
        <div className="container">
          <h1>Home services you can trust, in <span className="hl">{city}</span></h1>
          <p className="lead">Deep cleaning, plumbing, electrical work and salon at home — by verified, top-rated professionals.</p>

          {loading && <Loading label="Loading services…" />}
          {catError && <ErrorBox message={catError} />}

          <div className="cat-grid">
            {categories.map((c) => {
              const ct = contentFor(c);
              return (
                <Link key={c.id} to={`/services/${slugify(c.name)}`} className="cat-tile" style={{ '--accent': ct.accent }}>
                  <span className="cat-icon"><Icon name={ct.icon} size={28} /></span>
                  <span className="cat-name">{c.name}</span>
                  <span className="cat-price">from {formatINR(c.basePrice)}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container section">
        <h2>Why UrbanServe</h2>
        <div className="why-grid">
          {[
            ['shield', 'Verified professionals', 'Background-checked and trained partners.'],
            ['star', 'Top-rated, auto-assigned', 'We match you with the highest-rated pro available.'],
            ['clock', 'Slots that suit you', 'Pick a day and a 2-hour arrival window.'],
            ['check', 'Track every booking', 'See status anytime using your phone number.'],
          ].map(([icon, t, d]) => (
            <div key={t} className="why-card">
              <span className="why-icon"><Icon name={icon} /></span>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
