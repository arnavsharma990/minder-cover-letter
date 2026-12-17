import {
  ArrowUp,
  ArrowUpRight,
  Download,
  Mail,
  Quote,
} from 'lucide-react';
import { links, PDF_URL } from '../data/content';

export function Closing() {
  return (
    <section id="contact" className="closing" aria-labelledby="closing-heading">
      <div className="closing__glow" aria-hidden="true" />
      <div className="container">
        <div className="closing__meta" data-reveal>
          <span className="section-intro__index">04</span>
          <span className="section-intro__dash" aria-hidden="true" />
          <span className="section-intro__label">Contact</span>
        </div>

        <div className="closing__grid">
          <div className="closing__copy" data-reveal>
            <h2 className="closing__title" id="closing-heading">
              Ready to build the <em>shared boundary.</em>
            </h2>
            <p className="closing__lede">
              I can commit the full ~175 hours across the 12-week term, with
              extra time during breaks. Based in IST (UTC+5:30) — overlapping
              the European workday in my afternoon and evening.
            </p>
          </div>

          <blockquote className="closing__quote" data-reveal>
            <Quote
              className="closing__quote-icon"
              size={28}
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <p>
              I am not applying to finish a term and leave; I want to be a
              Minder contributor the maintainers can rely on long after it
              ends.
            </p>
            <footer>
              <span aria-hidden="true" />
              <cite>Arnav Sharma · Motivation &amp; Interest</cite>
            </footer>
          </blockquote>
        </div>

        <div className="closing__contact" data-reveal>
          <div className="closing__identity">
            <p className="micro-label">Let&apos;s talk</p>
            <h3>Arnav Sharma</h3>
            <p>Delhi, India · IST (UTC+5:30)</p>
          </div>

          <div className="closing__actions">
            <a className="button button--cream" href={links.email}>
              <Mail size={16} strokeWidth={1.9} aria-hidden="true" />
              Email Arnav
            </a>
            <a
              className="button button--outline-light"
              href={PDF_URL}
              download="Arnav_Sharma_Minder_lfx.pdf"
            >
              <Download size={16} strokeWidth={1.9} aria-hidden="true" />
              Download PDF
            </a>
          </div>

          <div className="closing__links">
            <a href={links.github} target="_blank" rel="noopener noreferrer">
              GitHub
              <ArrowUpRight size={15} strokeWidth={1.9} aria-hidden="true" />
            </a>
            <a href={links.portfolio} target="_blank" rel="noopener noreferrer">
              Portfolio
              <ArrowUpRight size={15} strokeWidth={1.9} aria-hidden="true" />
            </a>
            <a href={links.prototype} target="_blank" rel="noopener noreferrer">
              minder-remediator
              <ArrowUpRight size={15} strokeWidth={1.9} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <footer className="site-footer">
        <div className="container site-footer__inner">
          <div className="site-footer__brand">
            <span className="brand__mark brand__mark--footer" aria-hidden="true">
              AS
            </span>
            <p>
              Web edition of the LFX Mentorship, Winter 2027 application for
              Minder.
            </p>
          </div>
          <div className="site-footer__meta">
            <span>© 2026 Arnav Sharma</span>
            <span>Set in Newsreader, Manrope &amp; JetBrains Mono</span>
            <a href="#top">
              Back to top
              <ArrowUp size={14} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </section>
  );
}
