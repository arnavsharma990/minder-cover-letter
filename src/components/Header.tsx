import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { navItems, PDF_URL, links, type SectionId } from '../data/content';

type HeaderProps = {
  activeSection: SectionId;
  scrolled: boolean;
  progress: number;
};

export function Header({ activeSection, scrolled, progress }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 900) setMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <header
      className={`site-header${scrolled ? ' is-scrolled' : ''}${
        menuOpen ? ' is-menu-open' : ''
      }`}
    >
      <div className="reading-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>

      <div className="container site-header__inner">
        <a
          href="#top"
          className="brand"
          aria-label="Arnav Sharma — back to top"
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand__mark" aria-hidden="true">
            AS
          </span>
          <span className="brand__text">
            <strong>Arnav Sharma</strong>
            <span>Minder · LFX 2027</span>
          </span>
        </a>

        <nav className="site-nav" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeSection === item.id ? 'is-active' : ''}
              aria-current={activeSection === item.id ? 'location' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="site-header__actions">
          <a
            className="header-pdf"
            href={PDF_URL}
            download="Arnav_Sharma_Minder_lfx.pdf"
            aria-label="Download the original application PDF"
          >
            <Download size={15} strokeWidth={1.9} aria-hidden="true" />
            <span>PDF</span>
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <X size={20} aria-hidden="true" />
            ) : (
              <Menu size={20} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-menu" className="mobile-menu">
          <nav className="mobile-menu__nav" aria-label="Mobile">
            {navItems.map((item, index) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeSection === item.id ? 'is-active' : ''}
                onClick={() => setMenuOpen(false)}
              >
                <span className="mobile-menu__num">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mobile-menu__footer">
            <a
              className="button button--primary"
              href={PDF_URL}
              download="Arnav_Sharma_Minder_lfx.pdf"
            >
              <Download size={16} aria-hidden="true" />
              Download the PDF
            </a>
            <div className="mobile-menu__links">
              <a href={links.email}>Email</a>
              <a href={links.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a
                href={links.portfolio}
                target="_blank"
                rel="noopener noreferrer"
              >
                Portfolio
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
