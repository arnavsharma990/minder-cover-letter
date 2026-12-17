import type { CSSProperties, ReactNode } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  GitPullRequest,
  Layers3,
} from 'lucide-react';
import { links } from '../data/content';
import { Code, SectionIntro } from './ui';

function WorkLink({
  href,
  children,
  variant = 'default',
}: {
  href: string;
  children: ReactNode;
  variant?: 'default' | 'light';
}) {
  return (
    <a
      className={`work-link work-link--${variant}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span>{children}</span>
      <ArrowUpRight size={16} strokeWidth={1.9} aria-hidden="true" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

type IssueItem = {
  href: string;
  id: string;
  label: ReactNode;
  status?: 'Merged' | 'Open';
};

function IssueList({ items }: { items: IssueItem[] }) {
  return (
    <ul className="work-issue-list">
      {items.map((item) => (
        <li key={item.href}>
          <a href={item.href} target="_blank" rel="noopener noreferrer">
            <span className="work-issue__id">{item.id}</span>
            <span className="work-issue__label">{item.label}</span>
            {item.status && (
              <span
                className={`work-status work-status--${item.status.toLowerCase()}`}
              >
                {item.status}
              </span>
            )}
            <ArrowUpRight
              className="work-issue__arrow"
              size={14}
              strokeWidth={1.9}
              aria-hidden="true"
            />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function TrackRecord() {
  const stagger = (index: number) =>
    ({ '--reveal-delay': `${index * 70}ms` }) as CSSProperties;

  return (
    <section
      id="track-record"
      className="section work-section"
      aria-labelledby="work-heading"
    >
      <div className="container">
        <SectionIntro
          index="03"
          label="Track record"
          titleId="work-heading"
          title={
            <>
              Proof, <em>linked.</em>
            </>
          }
          aside="A visual index of the work referenced in the letter — from Minder PRs to upstream NuttX reports. Every card opens the original thread."
        />

        <div className="work-grid">
          <article
            className="work-card work-card--forest work-card--span-7 work-card--feature"
            data-reveal
            style={stagger(0)}
          >
            <div className="work-card__top">
              <span className="work-card__eyebrow">
                <GitPullRequest size={14} strokeWidth={1.9} aria-hidden="true" />
                Minder · Go
              </span>
              <span className="work-card__tag">Featured PR</span>
            </div>

            <div className="work-feature">
              <div className="work-feature__stat" aria-label="3,521 lines removed">
                <span className="work-feature__number">-3,521</span>
                <span className="work-feature__caption">lines removed</span>
                <span className="work-feature__sub">across 52 files</span>
              </div>
              <div className="work-feature__copy">
                <h3>Removing mindpak &amp; marketplace</h3>
                <p>
                  Removed the mindpak and marketplace code, implemented after a
                  meet with maintainers. A follow-up meet on 17 December 2026
                  discussed the future of the removal; the remaining work will
                  land in phases.
                </p>
              </div>
            </div>

            <div className="work-card__foot">
              <span className="work-card__foot-note">
                <Layers3 size={15} strokeWidth={1.8} aria-hidden="true" />
                Phased, reviewable follow-ups
              </span>
              <WorkLink href={links.minderPr7438} variant="light">
                View PR #7438
              </WorkLink>
            </div>
          </article>

          <article
            className="work-card work-card--cream work-card--span-5"
            data-reveal
            style={stagger(1)}
          >
            <div className="work-card__top">
              <span className="work-card__eyebrow">
                <Code2 size={14} strokeWidth={1.9} aria-hidden="true" />
                Minder · Go
              </span>
              <span className="work-card__tag">Coordination</span>
            </div>

            <h3>Exception CLI coordination</h3>
            <p className="work-card__lede">
              Coordinated four overlapping Exception CLI PRs so they do not
              duplicate entity-lookup code.
            </p>

            <div className="work-math" aria-label="Four overlapping PRs, one shared lookup path">
              <span className="work-math__big">4 → 1</span>
              <span className="work-math__text">
                overlapping PRs
                <br />
                one shared lookup path
              </span>
            </div>

            <p className="work-card__note">
              Agreeing where shared code lives before several changes diverge —
              the same problem as defining a shared remediation package
              boundary that the server and the CLI both use.
            </p>

            <div className="work-card__foot">
              <WorkLink href={links.minderIssue7500}>
                View issue #7500
              </WorkLink>
            </div>
          </article>

          <article
            className="work-card work-card--sage work-card--span-7"
            data-reveal
            style={stagger(2)}
          >
            <div className="work-card__top">
              <span className="work-card__eyebrow">
                <Code2 size={14} strokeWidth={1.9} aria-hidden="true" />
                Prototype · Go
              </span>
              <span className="work-card__tag">Working end to end</span>
            </div>

            <div className="work-remediator">
              <div>
                <h3>minder-remediator</h3>
                <p>
                  A render/apply split that previews the exact REST call or
                  pull request before anything is touched, then applies it with
                  the user&apos;s own short-lived, narrowly scoped token.
                </p>
              </div>
              <div className="work-remediator__flow" aria-label="Render, review, apply">
                <span>Render</span>
                <ArrowRight size={14} strokeWidth={1.9} aria-hidden="true" />
                <span>Review</span>
                <ArrowRight size={14} strokeWidth={1.9} aria-hidden="true" />
                <span>Apply</span>
              </div>
            </div>

            <div className="work-chips" aria-label="Prototype capabilities">
              {[
                'rest',
                'pull_request',
                'gh_branch_protection',
                'Plan export / import',
                'Loopback-only review UI',
                'Per-file diffs',
                'Explicit confirmation',
                'Path-traversal protection',
                'Symlink protection',
                'External-host safety gate',
                'Idempotent PR creation',
              ].map((chip) => (
                <span className="work-chip" key={chip}>
                  {chip}
                </span>
              ))}
            </div>

            <div className="work-card__foot">
              <span className="work-card__foot-note">
                Reuses Minder rule types, profiles &amp; templates
              </span>
              <WorkLink href={links.prototype}>
                github.com/arnavsharma990/minder-remediator
              </WorkLink>
            </div>
          </article>

          <article
            className="work-card work-card--cream work-card--span-5"
            data-reveal
            style={stagger(3)}
          >
            <div className="work-card__top">
              <span className="work-card__eyebrow">
                <Code2 size={14} strokeWidth={1.9} aria-hidden="true" />
                Apache NuttX · C
              </span>
              <span className="work-card__tag">Upstream reports</span>
            </div>

            <h3>Memory-safety, traced to root cause</h3>
            <p className="work-card__lede">
              Memory-safety and filesystem-lifecycle defect reports with
              root-cause analysis, several fixed upstream. NuttX consumes about
              50% more CI than any other Apache project and risks losing
              access, so I started a multi-project effort to move builds into
              contributor forks and mirror results upstream.
            </p>

            <IssueList
              items={[
                {
                  href: links.nuttx20166,
                  id: '#20166',
                  label: (
                    <>
                      Use-after-free in{' '}
                      <Code>mtdconfig_unregister_by_path</Code>
                    </>
                  ),
                },
                {
                  href: links.nuttx20145,
                  id: '#20145',
                  label: (
                    <>
                      Fetch-watchdog UAF when <Code>close()</Code> races an
                      armed poll timer
                    </>
                  ),
                },
                {
                  href: links.nuttx21390,
                  id: '#21390',
                  label: 'Compile-time read-only FAT',
                },
                {
                  href: links.nuttx23406,
                  id: '#23406',
                  label: 'Moving builds into contributor forks',
                },
              ]}
            />
          </article>

          <article
            className="work-card work-card--sand work-card--span-4"
            data-reveal
            style={stagger(4)}
          >
            <div className="work-card__top">
              <span className="work-card__eyebrow">
                <Code2 size={14} strokeWidth={1.9} aria-hidden="true" />
                LLM4S · Scala
              </span>
            </div>

            <h3>Typed errors, database &amp; CI</h3>
            <p className="work-card__lede">
              Typed error handling, database performance, CI enforcement and
              docs.
            </p>

            <IssueList
              items={[
                {
                  href: links.llm680,
                  id: '#680',
                  label: (
                    <>
                      <Code>streamComplete</Code> threw{' '}
                      <Code>RuntimeException</Code>, not typed{' '}
                      <Code>LLMError</Code>
                    </>
                  ),
                },
                {
                  href: links.llm577,
                  id: '#577',
                  label: (
                    <>
                      Row-by-row deletes in <Code>SQLiteMemoryStore</Code>
                    </>
                  ),
                },
                {
                  href: links.llm581,
                  id: '#581',
                  label: 'Missing coverage enforcement in CI',
                },
              ]}
            />

            <div className="work-card__foot">
              <span className="work-card__foot-note">3 linked reports</span>
              <WorkLink href={links.llm680}>View issue #680</WorkLink>
            </div>
          </article>

          <article
            className="work-card work-card--cream work-card--span-4"
            data-reveal
            style={stagger(5)}
          >
            <div className="work-card__top">
              <span className="work-card__eyebrow">
                <Code2 size={14} strokeWidth={1.9} aria-hidden="true" />
                Minder · Go
              </span>
            </div>

            <h3>Bug fixes across the stack</h3>
            <p className="work-card__lede">
              Merged fixes and open investigations referenced in the letter.
            </p>

            <IssueList
              items={[
                {
                  href: links.minderPr7378,
                  id: '#7378',
                  label: (
                    <>
                      quickstart <Code>--policy-url</Code> treated HTTP
                      resource URLs as Git repositories
                    </>
                  ),
                  status: 'Merged',
                },
                {
                  href: links.minderPr7306,
                  id: '#7306',
                  label: 'Percent-encoded package names broke artifact lookup',
                  status: 'Merged',
                },
                {
                  href: links.minderPr7296,
                  id: '#7296',
                  label: 'Package version pagination double-escaped the name',
                  status: 'Merged',
                },
                {
                  href: links.minderPr7376,
                  id: '#7376',
                  label: 'REST datasource retried non-idempotent requests',
                  status: 'Open',
                },
                {
                  href: links.minderIssue7308,
                  id: '#7308',
                  label: 'Mindpak bundle verification bug',
                  status: 'Open',
                },
              ]}
            />
          </article>

          <article
            className="work-card work-card--forest work-card--span-4 work-card--more"
            data-reveal
            style={stagger(6)}
          >
            <div className="work-card__top">
              <span className="work-card__eyebrow">
                <Layers3 size={14} strokeWidth={1.9} aria-hidden="true" />
                Also in the letter
              </span>
            </div>

            <h3>Website &amp; side projects</h3>

            <div className="work-mini">
              <span className="work-mini__label">Minder website</span>
              <h4>Landing page redesign</h4>
              <p>Redesigned the landing page UI.</p>
              <div className="work-mini__links">
                <WorkLink href={links.websiteIssue12} variant="light">
                  Issue #12
                </WorkLink>
                <WorkLink href={links.website} variant="light">
                  mindersec/website
                </WorkLink>
              </div>
            </div>

            <div className="work-mini">
              <span className="work-mini__label">IssueCheck</span>
              <h4>Fewer duplicate issue reports</h4>
              <p>
                A small static site that searches GitHub for similar issues and
                ranks matches locally by text similarity before a new issue is
                opened.
              </p>
              <div className="work-mini__links">
                <WorkLink href={links.issueCheck} variant="light">
                  privateer-issue-check.vercel.app
                </WorkLink>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
