import type { ReactNode } from 'react';
import { Download, Eye, FileText } from 'lucide-react';
import {
  letterSections,
  links,
  PDF_URL,
} from '../data/content';
import { useActiveLetterSection } from '../hooks/useScroll';
import { Code, ExtLink, SectionIntro } from './ui';

function LetterSection({
  id,
  number,
  title,
  children,
}: {
  id: string;
  number: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="letter-section" id={id} data-letter-section={id}>
      <div className="letter-section__heading">
        <span className="letter-section__num">{number}.</span>
        <h3>{title}</h3>
      </div>
      <div className="letter-section__body">{children}</div>
    </section>
  );
}

export function Letter() {
  const activeSection = useActiveLetterSection();

  return (
    <section
      id="letter"
      className="section letter-block"
      aria-labelledby="letter-page-heading"
    >
      <div className="container">
        <SectionIntro
          index="01"
          label="The letter"
          titleId="letter-page-heading"
          title={
            <>
              The application, <em>in full.</em>
            </>
          }
          aside={
            <>
              The complete text from the submitted PDF, with every reference
              linked. Prefer the original?{' '}
              <a
                href={PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                Visualize the PDF
                <span className="sr-only"> (opens in a new tab)</span>
              </a>{' '}
              or{' '}
              <ExtLink
                href={PDF_URL}
                download="Arnav_Sharma_Minder_lfx.pdf"
                className="inline-link"
              >
                download it
              </ExtLink>
              .
            </>
          }
        />

        <div className="letter-layout">
          <aside className="letter-toc" aria-label="Letter contents">
            <div className="letter-toc__sticky">
              <p className="micro-label">In this letter</p>
              <nav className="letter-toc__nav" aria-label="Letter sections">
                {letterSections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className={
                      activeSection === section.id ? 'is-active' : ''
                    }
                    aria-current={
                      activeSection === section.id ? 'location' : undefined
                    }
                  >
                    <span className="letter-toc__num">{section.number}</span>
                    <span>{section.label}</span>
                  </a>
                ))}
              </nav>

              <div className="toc-card">
                <div className="toc-card__head">
                  <span className="toc-card__icon" aria-hidden="true">
                    <FileText size={17} strokeWidth={1.8} />
                  </span>
                  <div>
                    <strong>Original PDF</strong>
                    <span>2 pages · submitted application</span>
                  </div>
                </div>
                <div className="toc-card__links">
                  <a
                    className="toc-card__link toc-card__link--view"
                    href={PDF_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visualize the PDF
                    <span className="toc-card__link-end">
                      <Eye size={15} strokeWidth={1.9} aria-hidden="true" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </span>
                  </a>
                  <a
                    className="toc-card__link"
                    href={PDF_URL}
                    download="Arnav_Sharma_Minder_lfx.pdf"
                  >
                    Download PDF
                    <Download size={15} strokeWidth={1.9} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </aside>

          <article className="letter-paper" aria-label="Cover letter">
            <header className="letter-masthead">
              <div className="letter-masthead__identity">
                <p className="letter-masthead__name">Arnav Sharma</p>
                <p>
                  Delhi, India (IST, UTC+5:30) <span aria-hidden="true">|</span>{' '}
                  <ExtLink href={links.email}>2006arnavsharma@gmail.com</ExtLink>
                </p>
                <p>
                  GitHub:{' '}
                  <ExtLink href={links.github}>
                    github.com/arnavsharma990
                  </ExtLink>{' '}
                  <span aria-hidden="true">|</span> Portfolio:{' '}
                  <ExtLink href={links.portfolio}>
                    arnavsharmawork.netlify.app
                  </ExtLink>
                </p>
                <p>
                  B.Tech Computer Science and Engineering, Guru Gobind Singh
                  Indraprastha University, Delhi (2024 - 2028)
                </p>
              </div>

              <div className="letter-masthead__role">
                <p className="letter-masthead__app">Application for Minder:</p>
                <p
                  className="letter-masthead__title"
                  id="letter-page-title"
                >
                  Local-First Remediation
                </p>
                <p className="letter-masthead__term">
                  LFX Mentorship, Winter 2027
                </p>
              </div>
            </header>

            <div className="letter-rule" aria-hidden="true" />

            <LetterSection
              id="letter-motivation"
              number="1"
              title="Motivation & Interest"
            >
              <p>
                <strong>One sentence stopped me.</strong> I found this project
                on the LFX Mentorship platform, and its problem statement
                describes remediation that runs inside the server, with the
                server&apos;s credentials, so{' '}
                <strong>
                  the person whose repository changes never sees it first
                </strong>
                . A GitHub App installation token can write to every repository
                the app is installed on. That is a lot of trust to hand to a
                background process, and I could not leave it alone. Splitting
                remediation into a pure <strong>Render</strong> phase and an{' '}
                <strong>Apply</strong> phase lets the plan be reviewed, the
                token be short-lived and scoped to one repository, and rule
                authors iterate without shipping server code. I wanted to know
                if the idea would hold up, so I built{' '}
                <ExtLink href={links.prototype}>minder-remediator</ExtLink> and
                ran it against Minder&apos;s own rule types. It works end to
                end, and I want to take it from a prototype to something every
                Minder user can run.
              </p>

              <p>
                <strong>I like the work most people skip.</strong> Where most
                people want to add a new feature and new code, I like to
                optimize what already exists, secure the old code, and remove
                what is unused so the codebase stays lean. It is the work I
                keep choosing: I removed Minder&apos;s mindpak and marketplace
                code (<ExtLink href={links.minderPr7438}>#7438</ExtLink>,
                -3,521 lines), and after a maintainer meet on 17 December 2026
                we will continue that removal <strong>in phases</strong>. In
                NuttX I trace memory-safety bugs to their root cause, and in
                LLM4S I flagged row-by-row database deletes and missing CI
                coverage enforcement. Less code means less to secure, review
                and maintain, and a remediation path that is smaller,
                reviewable and tightly scoped is the same instinct applied to
                security.
              </p>

              <p>
                <strong>Working in the open.</strong> When a surge of
                contributions strained Minder&apos;s shared CI/API quota, I
                proposed a standardized local validation system to maintainer
                Evan Anderson. He pointed out the real costs: proving a local
                environment is pristine and reproducible on other machines, and
                budgeting for ongoing maintenance, not just launch. We agreed
                to revisit CI changes in mid-January if pressure persists. I
                enjoyed being challenged like that, and it sent me to prior art
                such as NuttX&apos;s manual CI. I am still exploring existing
                approaches and their trade-offs, and building small tools that
                make contributing easier for everyone.
              </p>

              <p>
                <strong>What I hope to gain.</strong> The mentorship gives me
                the judgment that is hard to learn alone: where a package
                boundary should sit in Minder&apos;s codebase, how to land a
                breaking refactor as reviewable PRs, and how maintainers weigh
                plan compatibility, token scoping and long-term maintenance. I
                want to help shape the shared <Code>pkg/remediation</Code>{' '}
                boundary, the plan format and the CLI workflow. I am not
                applying to finish a term and leave; I want to be a Minder
                contributor the maintainers can rely on long after it ends.
              </p>
            </LetterSection>

            <LetterSection
              id="letter-experience"
              number="2"
              title="Relevant Experience & Open-Source Track Record"
            >
              <h4 className="letter-subhead">
                Featured contributions to Minder (Go)
              </h4>

              <div className="letter-featured">
                <p className="letter-featured__title">
                  <strong>Mindpak and marketplace removal:</strong>{' '}
                  <ExtLink href={links.minderPr7438}>
                    github.com/mindersec/minder/pull/7438
                  </ExtLink>
                </p>
                <ul className="letter-list letter-list--dash">
                  <li>
                    <strong>What:</strong> removed the mindpak and marketplace
                    code, <strong>-3,521 lines across 52 files</strong>,
                    implemented after a meet with maintainers.
                  </li>
                  <li>
                    <strong>Next:</strong> a follow-up meet with maintainers on
                    17 December 2026 discussed the future of the removal; the
                    remaining work will land in phases.
                  </li>
                </ul>
              </div>

              <div className="letter-featured">
                <p className="letter-featured__title">
                  <strong>Exception CLI coordination:</strong>{' '}
                  <ExtLink href={links.minderIssue7500}>
                    github.com/mindersec/minder/issues/7500
                  </ExtLink>
                </p>
                <ul className="letter-list letter-list--dash">
                  <li>
                    <strong>What:</strong> coordinated four overlapping
                    Exception CLI PRs so they do not duplicate entity-lookup
                    code.
                  </li>
                  <li>
                    <strong>Relevance:</strong> agreeing where shared code
                    lives before several changes diverge is the same problem as
                    defining a shared remediation package boundary that the
                    server and the CLI both use.
                  </li>
                </ul>
              </div>

              <h4 className="letter-subhead">Other contributions and projects</h4>

              <ul className="letter-list letter-list--projects">
                <li>
                  <p>
                    <strong>Minder (Go), bug fixes.</strong> <em>Merged:</em>{' '}
                    quickstart <Code>--policy-url</Code> treated HTTP resource
                    URLs as Git repositories (
                    <ExtLink href={links.minderPr7378}>#7378</ExtLink>);
                    percent-encoded package names broke artifact lookup (
                    <ExtLink href={links.minderPr7306}>#7306</ExtLink>);
                    package version pagination double-escaped the name (
                    <ExtLink href={links.minderPr7296}>#7296</ExtLink>).{' '}
                    <em>Open:</em> REST datasource retried non-idempotent
                    requests after transport errors (
                    <ExtLink href={links.minderPr7376}>#7376</ExtLink>);
                    Mindpak bundle verification bug (
                    <ExtLink href={links.minderIssue7308}>#7308</ExtLink>).
                  </p>
                </li>
                <li>
                  <p>
                    <strong>Minder website.</strong> Redesigned the landing
                    page UI (
                    <ExtLink href={links.websiteIssue12}>#12</ExtLink>,{' '}
                    <ExtLink href={links.website}>mindersec/website</ExtLink>).
                  </p>
                </li>
                <li>
                  <p>
                    <ExtLink href={links.prototype}>
                      <strong>minder-remediator</strong>
                    </ExtLink>{' '}
                    <strong>(prototype).</strong> This project&apos;s shape end
                    to end: a render/apply split that{' '}
                    <strong>
                      previews the exact REST call or pull request before
                      anything is touched
                    </strong>
                    , then applies it with the user&apos;s own short-lived,
                    narrowly scoped token. Reuses Minder&apos;s rule types,
                    profiles and templates; covers <Code>rest</Code>,{' '}
                    <Code>pull_request</Code> (<Code>minder.content</Code>,{' '}
                    <Code>minder.delete</Code>) and{' '}
                    <Code>gh_branch_protection</Code>. Includes plan
                    export/import, a loopback-only review UI (per-file diffs,
                    explicit confirmation), Minder-compatible branch naming,
                    path-traversal and symlink protection, an external-host
                    safety gate and idempotent PR creation.
                  </p>
                </li>
                <li>
                  <p>
                    <strong>Apache NuttX (C).</strong> Memory-safety and
                    filesystem-lifecycle defect reports with root-cause
                    analysis, several fixed upstream: a use-after-free in{' '}
                    <Code>mtdconfig_unregister_by_path</Code> (
                    <ExtLink href={links.nuttx20166}>#20166</ExtLink>), a
                    fetch-watchdog UAF when <Code>close()</Code> races an armed
                    poll timer (
                    <ExtLink href={links.nuttx20145}>#20145</ExtLink>), and an
                    open proposal for compile-time read-only FAT (
                    <ExtLink href={links.nuttx21390}>#21390</ExtLink>). NuttX
                    consumes about 50% more CI than any other Apache project
                    and risks losing access, so I started a multi-project
                    effort to move builds into contributor forks and mirror
                    results upstream (
                    <ExtLink href={links.nuttx23406}>#23406</ExtLink>); design
                    discussion is ongoing with maintainers Alan and Xiong.
                  </p>
                </li>
                <li>
                  <p>
                    <strong>LLM4S (Scala).</strong> Typed error handling,
                    database performance, CI enforcement and docs:{' '}
                    <Code>streamComplete</Code> threw{' '}
                    <Code>RuntimeException</Code> instead of a typed{' '}
                    <Code>LLMError</Code> (
                    <ExtLink href={links.llm680}>#680</ExtLink>); row-by-row
                    deletes in <Code>SQLiteMemoryStore</Code> (
                    <ExtLink href={links.llm577}>#577</ExtLink>); missing
                    coverage enforcement in CI (
                    <ExtLink href={links.llm581}>#581</ExtLink>).
                  </p>
                </li>
                <li>
                  <p>
                    <ExtLink href={links.issueCheck}>
                      <strong>IssueCheck</strong>
                    </ExtLink>
                    . A small static site that cuts duplicate issue reports
                    across the projects I contribute to: it searches GitHub for
                    similar issues and ranks matches locally by text similarity
                    before a new issue is opened.
                  </p>
                </li>
              </ul>
            </LetterSection>

            <LetterSection
              id="letter-plan"
              number="3"
              title="Technical Approach & Execution Plan"
            >
              <p>
                The plan builds on my working prototype and upstream PRs. I
                expect the design to be <strong>revised, not adopted</strong>,
                with parity checks and a working implementation at every
                review.
              </p>

              <ol className="letter-list letter-list--steps">
                <li>
                  <p>
                    <strong>Weeks 1-2: Setup and audit.</strong> Run the full
                    local stack and map Minder&apos;s remediation engine and
                    existing types against the prototype.{' '}
                    <em>Deliverable:</em> a parity matrix (rule type by
                    remediation method) with the questions it raises.
                  </p>
                </li>
                <li>
                  <p>
                    <strong>Weeks 3-4: Design, two review rounds.</strong> Write
                    an RFC covering the <Code>pkg/remediation</Code> boundary
                    (pure Render vs Apply), plan format and versioning, token
                    and credential model, and CLI workflow.{' '}
                    <em>Deliverable:</em> an agreed scope. A smaller change I
                    can defend beats a larger one I cannot explain.
                  </p>
                </li>
                <li>
                  <p>
                    <strong>Weeks 5-8: Extract the core.</strong> Move shared
                    rendering into <Code>pkg/remediation</Code> in small PRs
                    with no change to server behaviour.{' '}
                    <em>Deliverable:</em> parity tests that prove rendered
                    output matches before and after each step.
                  </p>
                </li>
                <li>
                  <p>
                    <strong>Weeks 9-10: Wire into the CLI.</strong> Expose
                    render, review and apply through the Minder CLI, with plan
                    export/import and explicit confirmation.{' '}
                    <em>Deliverable:</em> CLI commands with tests.
                  </p>
                </li>
                <li>
                  <p>
                    <strong>Weeks 11-12: Remaining methods and docs.</strong>{' '}
                    Add the remaining remediation methods on the same boundary,
                    finish docs and a maintenance guide, and present the
                    result. <em>Deliverable:</em> merged methods, documentation
                    and a final presentation.
                  </p>
                </li>
                <li>
                  <p>
                    <strong>Ongoing: phased mindpak removal.</strong> Continue
                    the removal agreed with maintainers on 17 December, one
                    small reviewable phase at a time, alongside the main track.
                  </p>
                </li>
              </ol>

              <h4 className="letter-subhead">Risks and fallback</h4>
              <ul className="letter-list letter-list--risks">
                <li>
                  <p>
                    <strong>Design changes in review.</strong> The RFC and two
                    review rounds come before any extraction, and scope is cut
                    to what maintainers accept.
                  </p>
                </li>
                <li>
                  <p>
                    <strong>Breaking refactor.</strong> Small PRs with parity
                    tests at every step, so each change can be reviewed or
                    reverted on its own.
                  </p>
                </li>
                <li>
                  <p>
                    <strong>Running short of time.</strong> The fallback is to
                    ship render, review and apply for <Code>rest</Code> and{' '}
                    <Code>pull_request</Code> on the shared boundary, and
                    document <Code>gh_branch_protection</Code> and any other
                    methods as scoped follow-ups in the maintenance guide.
                  </p>
                </li>
                <li>
                  <p>
                    <strong>Competing work.</strong> The mindpak phases stay
                    small so they never block the main track.
                  </p>
                </li>
              </ul>
            </LetterSection>

            <LetterSection
              id="letter-availability"
              number="4"
              title="Availability & Commitment"
            >
              <p>
                I can commit the full{' '}
                <strong>
                  ~175 hours across the 12-week term (about 15 hours per week)
                </strong>
                , with extra time during breaks. I am in IST (UTC+5:30), which
                overlaps the European workday in my afternoon and evening, so
                syncs and reviews can happen live. My end-semester exams fall
                at the end of June, after the term. I intend to keep
                contributing afterwards: my open PRs (
                <ExtLink href={links.minderPr7376}>#7376</ExtLink>,{' '}
                <ExtLink href={links.minderPr7438}>#7438</ExtLink>), issue{' '}
                <ExtLink href={links.minderIssue7500}>#7500</ExtLink>, the
                phased mindpak removal and the prototype are a backlog I want
                to see through.
              </p>
            </LetterSection>

            <footer className="letter-signoff">
              <div>
                <p className="letter-signoff__name">Arnav Sharma</p>
                <p className="letter-signoff__meta">
                  Delhi, India · IST (UTC+5:30)
                </p>
              </div>
              <ExtLink href={links.email} className="letter-signoff__mail">
                2006arnavsharma@gmail.com
              </ExtLink>
            </footer>
          </article>
        </div>
      </div>
    </section>
  );
}
