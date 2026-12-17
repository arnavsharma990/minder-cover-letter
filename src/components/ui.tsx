import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';

type ExtLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  download?: boolean | string;
  title?: string;
};

/** Anchor that treats http(s) links as external and everything else as local. */
export function ExtLink({
  href,
  children,
  className = '',
  download,
  title,
}: ExtLinkProps) {
  const isExternal = href.startsWith('http');
  return (
    <a
      href={href}
      className={`ext-link ${className}`.trim()}
      title={title}
      {...(isExternal
        ? { target: '_blank', rel: 'noopener noreferrer' }
        : {})}
      {...(download ? { download } : {})}
    >
      <span>{children}</span>
      {isExternal && (
        <ArrowUpRight
          className="ext-link__icon"
          size={14}
          strokeWidth={1.8}
          aria-hidden="true"
        />
      )}
      {isExternal && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}

export function Code({ children }: { children: ReactNode }) {
  return <code className="code-inline">{children}</code>;
}

type SectionIntroProps = {
  index: string;
  label: string;
  title: ReactNode;
  titleId?: string;
  aside?: ReactNode;
  tone?: 'light' | 'dark';
};

export function SectionIntro({
  index,
  label,
  title,
  titleId,
  aside,
  tone = 'light',
}: SectionIntroProps) {
  return (
    <header className={`section-intro section-intro--${tone}`} data-reveal>
      <div className="section-intro__meta">
        <span className="section-intro__index">{index}</span>
        <span className="section-intro__dash" aria-hidden="true" />
        <span className="section-intro__label">{label}</span>
      </div>
      <div className="section-intro__grid">
        <h2 className="section-intro__title" id={titleId}>
          {title}
        </h2>
        {aside && <p className="section-intro__aside">{aside}</p>}
      </div>
    </header>
  );
}
