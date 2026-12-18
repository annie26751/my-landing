import { content } from './content.js'
import Waitlist from './components/Waitlist.jsx'
import './App.css'

function BrandMark() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <path d="M7 20h26c-.8 8-5.8 13-13 13S7.8 28 7 20Z" />
      <path d="M11 16c2.3-2.2 4.7-2.2 7 0s4.7 2.2 7 0 4.7-2.2 7 0" />
      <path d="M14 11c1.2-1.6 1.2-3.1 0-4.5M21 11c1.2-1.6 1.2-3.1 0-4.5M28 11c1.2-1.6 1.2-3.1 0-4.5" />
    </svg>
  )
}

function DecorativePlate() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="art-sun" />
      <div className="art-card art-card-back">
        <span className="art-card-line" />
        <span className="art-card-line art-card-line-short" />
        <span className="art-card-dot" />
      </div>
      <div className="plate">
        <div className="plate-food">
          <span className="food-leaf food-leaf-one" />
          <span className="food-leaf food-leaf-two" />
          <span className="food-tomato" />
          <span className="food-grain food-grain-one" />
          <span className="food-grain food-grain-two" />
          <span className="food-grain food-grain-three" />
        </div>
      </div>
      <span className="art-spark art-spark-one" />
      <span className="art-spark art-spark-two" />
      <span className="art-spark art-spark-three" />
    </div>
  )
}

function SectionHeading({ title, description }) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

function App() {
  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#top" aria-label={content.brand}>
            <span className="brand-mark">
              <BrandMark />
            </span>
            <span>{content.brand}</span>
          </a>
          <nav aria-label={content.navigationLabel}>
            <ul className="navigation">
              {content.navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero section-shell" id="top">
          <div className="hero-copy">
            <p className="eyebrow">{content.hero.eyebrow}</p>
            <h1>
              {content.hero.titleLead}
              <span>{content.hero.titleAccent}</span>
            </h1>
            <p className="hero-description">{content.hero.description}</p>
            <a className="hero-cta" href="#waitlist">
              {content.waitlist.heroButton}
            </a>
          </div>
          <DecorativePlate />
        </section>

        <section className="problem section-shell" id="problem">
          <SectionHeading title={content.problem.title} />
          <div className="two-card-grid">
            {content.problem.cards.map((card, index) => (
              <article className={`info-card problem-card problem-card-${index + 1}`} key={card.title}>
                <span className="card-icon" aria-hidden="true">
                  {index === 0 ? (
                    <svg viewBox="0 0 48 48">
                      <circle cx="24" cy="16" r="8" />
                      <path d="M9 42c1-10 6-15 15-15s14 5 15 15M8 13l-3 3 3 3M40 13l3 3-3 3" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 48 48">
                      <path d="M8 21h32c-1 11-7 18-16 18S9 32 8 21ZM12 16c3-3 6-3 9 0s6 3 9 0 6-3 9 0M16 9l-2-4m10 4V4m10 5 2-4" />
                    </svg>
                  )}
                </span>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="how section-shell" id="how-it-works">
          <SectionHeading title={content.how.title} />
          <ol className="steps">
            {content.how.steps.map((step, index) => (
              <li className="step-card" key={step.title}>
                <span className="step-number">{String(index + 1).padStart(2, '0')}</span>
                <span className="step-connector" aria-hidden="true" />
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="faq section-shell" id="faq">
          <SectionHeading title={content.faq.title} />
          <div className="faq-list">
            {content.faq.items.map((item) => (
              <details className="faq-item" key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="benefits section-shell" id="benefits">
          <SectionHeading title={content.benefits.title} />
          <div className="two-card-grid">
            {content.benefits.cards.map((card, index) => (
              <article className={`benefit-card benefit-card-${index + 1}`} key={card.title}>
                <div className="benefit-card-top">
                  <span>{card.audience}</span>
                  <span className="benefit-symbol" aria-hidden="true">
                    {index === 0 ? '01' : '02'}
                  </span>
                </div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <span className="benefit-decoration" aria-hidden="true" />
              </article>
            ))}
          </div>
        </section>

        <section className="updates section-shell" id="updates">
          <div className="updates-mark" aria-hidden="true">
            <BrandMark />
          </div>
          <SectionHeading
            title={content.updates.title}
            description={content.updates.description}
          />
        </section>

        <Waitlist />
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#top">
          <span className="brand-mark">
            <BrandMark />
          </span>
          <span>{content.brand}</span>
        </a>
        <p>{content.footer}</p>
      </footer>
    </>
  )
}

export default App
