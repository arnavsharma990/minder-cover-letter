import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpenCheck,
  Boxes,
  CalendarDays,
  GitPullRequestArrow,
  Layers3,
  PackageCheck,
  PenLine,
  Search,
  ShieldCheck,
  SquareTerminal,
  TimerReset,
  type LucideIcon,
} from 'lucide-react';
import { planSteps, risks, type PlanIcon } from '../data/content';
import { SectionIntro } from './ui';

const planIcons: Record<PlanIcon, LucideIcon> = {
  search: Search,
  pen: PenLine,
  boxes: Boxes,
  terminal: SquareTerminal,
  book: BookOpenCheck,
  layers: Layers3,
};

const riskIcons: LucideIcon[] = [
  GitPullRequestArrow,
  ShieldCheck,
  TimerReset,
  Layers3,
];

export function Plan() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const tabListRef = useRef<HTMLDivElement | null>(null);
  const step = planSteps[activeIndex];
  const StepIcon = planIcons[step.icon];

  // On narrow screens the tabs scroll horizontally; keep the active tab in view
  // when the user advances with the next/previous buttons.
  useEffect(() => {
    const tab = tabRefs.current[activeIndex];
    const list = tabListRef.current;
    if (!tab || !list || list.scrollWidth <= list.clientWidth + 1) return;

    const tabRect = tab.getBoundingClientRect();
    const listRect = list.getBoundingClientRect();

    if (tabRect.left < listRect.left + 20) {
      list.scrollBy({
        left: tabRect.left - listRect.left - 20,
        behavior: 'smooth',
      });
    } else if (tabRect.right > listRect.right - 20) {
      list.scrollBy({
        left: tabRect.right - listRect.right + 20,
        behavior: 'smooth',
      });
    }
  }, [activeIndex]);

  const selectStep = (index: number, focusTab = false) => {
    const nextIndex = (index + planSteps.length) % planSteps.length;
    setActiveIndex(nextIndex);
    if (focusTab) tabRefs.current[nextIndex]?.focus();
  };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowRight':
        event.preventDefault();
        selectStep(index + 1, true);
        break;
      case 'ArrowUp':
      case 'ArrowLeft':
        event.preventDefault();
        selectStep(index - 1, true);
        break;
      case 'Home':
        event.preventDefault();
        selectStep(0, true);
        break;
      case 'End':
        event.preventDefault();
        selectStep(planSteps.length - 1, true);
        break;
      default:
        break;
    }
  };

  return (
    <section
      id="plan"
      className="section plan-section"
      aria-labelledby="plan-heading"
    >
      <div className="container">
        <SectionIntro
          index="02"
          label="Execution plan"
          titleId="plan-heading"
          title={
            <>
              Twelve weeks, <em>step by step.</em>
            </>
          }
          aside="A working prototype and upstream PRs are the starting line. Every phase below has a concrete deliverable and links to the work it builds on."
        />

        <div className="plan-layout" data-reveal>
          <div
            ref={tabListRef}
            className="plan-tabs"
            role="tablist"
            aria-label="Execution plan steps"
          >
            {planSteps.map((item, index) => {
              const Icon = planIcons[item.icon];
              const isActive = index === activeIndex;
              return (
                <button
                  key={item.id}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`plan-tab-${item.id}`}
                  aria-selected={isActive}
                  aria-controls="plan-panel"
                  tabIndex={isActive ? 0 : -1}
                  className={`plan-tab${isActive ? ' is-active' : ''}`}
                  onClick={() => selectStep(index)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                >
                  <span className="plan-tab__icon" aria-hidden="true">
                    <Icon size={18} strokeWidth={1.8} />
                  </span>
                  <span className="plan-tab__text">
                    <span className="plan-tab__weeks">{item.weeks}</span>
                    <span className="plan-tab__title">{item.title}</span>
                  </span>
                  <span className="plan-tab__index" aria-hidden="true">
                    {item.index}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className="plan-panel"
            id="plan-panel"
            role="tabpanel"
            aria-labelledby={`plan-tab-${step.id}`}
          >
            <div className="plan-panel__inner" key={step.id}>
              <span className="plan-panel__watermark" aria-hidden="true">
                {step.index}
              </span>

              <div className="plan-panel__top">
                <span className="plan-panel__weeks">
                  <CalendarDays size={15} strokeWidth={1.8} aria-hidden="true" />
                  {step.weeks}
                </span>
                <span className="plan-panel__count">
                  Step {step.index} <span>/ {String(planSteps.length).padStart(2, '0')}</span>
                </span>
              </div>

              <span className="plan-panel__icon" aria-hidden="true">
                <StepIcon size={25} strokeWidth={1.7} />
              </span>

              <h3 className="plan-panel__title">{step.title}</h3>
              <p className="plan-panel__body">{step.body}</p>

              <div className="plan-deliverable">
                <span className="plan-deliverable__label">
                  <PackageCheck size={16} strokeWidth={1.8} aria-hidden="true" />
                  Deliverable
                </span>
                <p>{step.deliverable}</p>
              </div>

              <div className="plan-links">
                <p className="plan-links__label">Linked work</p>
                <div className="plan-links__list">
                  {step.links.map((link) => (
                    <a
                      key={`${step.id}-${link.href}`}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="plan-link"
                    >
                      <span className="plan-link__text">
                        <strong>{link.label}</strong>
                        {link.note && <small>{link.note}</small>}
                      </span>
                      <ArrowUpRight
                        size={17}
                        strokeWidth={1.9}
                        aria-hidden="true"
                      />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="plan-panel__nav">
                <span className="plan-panel__hint">
                  Use <kbd>←</kbd> <kbd>→</kbd> to move between steps
                </span>
                <div className="plan-panel__nav-buttons">
                  <button
                    type="button"
                    className="plan-nav-button plan-nav-button--icon"
                    onClick={() => selectStep(activeIndex - 1)}
                    disabled={activeIndex === 0}
                    aria-label="Previous step"
                  >
                    <ArrowLeft size={17} strokeWidth={1.9} aria-hidden="true" />
                  </button>
                  {activeIndex < planSteps.length - 1 ? (
                    <button
                      type="button"
                      className="plan-nav-button plan-nav-button--next"
                      onClick={() => selectStep(activeIndex + 1)}
                    >
                      <span>Next: {planSteps[activeIndex + 1].title}</span>
                      <ArrowRight size={16} strokeWidth={1.9} aria-hidden="true" />
                    </button>
                  ) : (
                    <a className="plan-nav-button plan-nav-button--next" href="#track-record">
                      <span>See the track record</span>
                      <ArrowRight size={16} strokeWidth={1.9} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="risks">
          <div className="risks__head" data-reveal>
            <p className="micro-label">Risks &amp; fallback</p>
            <h3>What could change, and how it gets handled.</h3>
          </div>

          <div className="risks__grid">
            {risks.map((risk, index) => {
              const Icon = riskIcons[index] ?? ShieldCheck;
              return (
                <article
                  key={risk.id}
                  className="risk-card"
                  data-reveal
                  style={{ '--reveal-delay': `${index * 70}ms` } as CSSProperties}
                >
                  <div className="risk-card__top">
                    <span className="risk-card__icon" aria-hidden="true">
                      <Icon size={19} strokeWidth={1.8} />
                    </span>
                    <span className="risk-card__index" aria-hidden="true">
                      {risk.index}
                    </span>
                  </div>
                  <h4>{risk.title}</h4>
                  <p>{risk.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
