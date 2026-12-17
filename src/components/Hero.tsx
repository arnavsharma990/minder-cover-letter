import {
  ArrowDown,
  ArrowUpRight,
  Eye,
  Mail,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { links, stats, PDF_URL } from '../data/content';
import { ExtLink } from './ui';

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__glow" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="hero__eyebrow" data-hero="1">
            <span className="pulse-dot" aria-hidden="true" />
            LFX Mentorship · Winter 2027
            <span className="hero__eyebrow-sep" aria-hidden="true">
              /
            </span>
            <span className="hero__eyebrow-muted">Minder · Go · Security</span>
          </p>

          <p className="hero__byline" data-hero="2">
            Arnav Sharma <span aria-hidden="true">—</span> Application for
            Minder
          </p>

          <h1 className="hero__title" id="hero-title" data-hero="3">
            Local-first
            <br />
            <em>
              remediation<span className="hero__title-dot">.</span>
            </em>
          </h1>

          <p className="hero__lede" data-hero="4">
            Splitting remediation into a pure <strong>Render</strong> phase and
            an <strong>Apply</strong> phase lets the plan be reviewed, the
            token be short-lived and scoped to one repository, and rule authors
            iterate without shipping server code.
          </p>

          <div className="hero__actions" data-hero="5">
            <a className="button button--primary" href="#letter">
              Read the letter
              <ArrowDown size={16} strokeWidth={2} aria-hidden="true" />
            </a>
            <a className="button button--ghost" href="#plan">
              Explore the 12-week plan
              <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>

          <div className="hero__meta" data-hero="6">
            <div className="hero__meta-row">
              <span className="hero__meta-item">
                <MapPin size={14} strokeWidth={1.8} aria-hidden="true" />
                Delhi, India · IST (UTC+5:30)
              </span>
              <span className="hero__meta-sep" aria-hidden="true" />
              <ExtLink href={links.email} className="hero__meta-link">
                <Mail size={14} strokeWidth={1.8} aria-hidden="true" />
                2006arnavsharma@gmail.com
              </ExtLink>
            </div>
            <div className="hero__meta-row">
              <ExtLink href={links.github} className="hero__meta-link">
                github.com/arnavsharma990
              </ExtLink>
              <span className="hero__meta-sep" aria-hidden="true" />
              <ExtLink href={links.portfolio} className="hero__meta-link">
                Portfolio
              </ExtLink>
            </div>
          </div>
        </div>

        <div className="hero__visual" data-hero="4">
          <aside className="proposal" aria-label="The proposal at a glance">
            <div className="proposal__top">
              <span className="proposal__kicker">The proposal</span>
              <span className="proposal__badge">Prototype → production</span>
            </div>

            <h2 className="proposal__title">
              Two phases.
              <br />
              <em>One review gate.</em>
            </h2>

            <div className="flow">
              <div className="flow__step">
                <span className="flow__num">01</span>
                <div className="flow__content">
                  <div className="flow__name">
                    Render <span>pure</span>
                  </div>
                  <p>
                    Preview the exact REST call or pull request before anything
                    is touched.
                  </p>
                </div>
              </div>

              <div className="flow__connector" aria-hidden="true">
                <span />
              </div>

              <div className="flow__gate">
                <span className="flow__gate-icon" aria-hidden="true">
                  <Eye size={17} strokeWidth={1.8} />
                </span>
                <div>
                  <strong>Review</strong>
                  <span>You see the plan first · explicit confirmation</span>
                </div>
              </div>

              <div className="flow__connector" aria-hidden="true">
                <span />
              </div>

              <div className="flow__step">
                <span className="flow__num">02</span>
                <div className="flow__content">
                  <div className="flow__name">
                    Apply <span>scoped</span>
                  </div>
                  <p>
                    Run with a short-lived token, narrowly scoped to one
                    repository.
                  </p>
                </div>
              </div>
            </div>

            <div className="proposal__footer">
              <span className="proposal__trust">
                <ShieldCheck size={15} strokeWidth={1.8} aria-hidden="true" />
                Reuses Minder rule types, profiles &amp; templates
              </span>
              <ExtLink href={links.prototype} className="proposal__link">
                minder-remediator
              </ExtLink>
            </div>
          </aside>

          <a
            className="proposal-note"
            href={PDF_URL}
            download="Arnav_Sharma_Minder_lfx.pdf"
          >
            <span className="proposal-note__label">Original application</span>
            <span className="proposal-note__value">PDF · 2 pages</span>
          </a>
        </div>
      </div>

      <div className="container">
        <dl className="stat-strip" data-reveal>
          {stats.map((stat) => (
            <div className="stat" key={stat.label}>
              <dt className="stat__label">{stat.label}</dt>
              <dd className="stat__value">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
