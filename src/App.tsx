import { useState } from 'react';
import {
  navigationContent,
  heroContent,
  hiddenProblemContent,
  whatWeDoContent,
  whereWeFitInContent,
  whatWeWorkOnContent,
  processContent,
  ourWorksContent,
  fitContent,
  pricingContent,
  whatToExpectContent,
  insightsContent,
  footerContent
} from './contents';

// Import icons
import logoIcon from './assets/icons/logo.svg';
import bgLogoLarge from './assets/icons/bg-logo-large.svg';
import penToolIcon from './assets/icons/Frame 6.png';
import icon1 from './assets/icons/1.svg';
import icon2 from './assets/icons/2.svg';
import icon3 from './assets/icons/3.svg';

// Import images
import landing1 from './assets/images/landing-1.png';
import landing2 from './assets/images/landing-2.png';
import landing3 from './assets/images/landing-3.png';
import landing4 from './assets/images/landing-4.png';
import landing5 from './assets/images/landing-5.png';

import img1 from './assets/images/img-1.png';
import img2 from './assets/images/img-2.png';
import img3 from './assets/images/img-3.png';
import img4 from './assets/images/img-4.png';
import img5 from './assets/images/img-5.png';
import img6 from './assets/images/img-6.png';
import imgPortfolio1 from './assets/images/img.png';
import imgPortfolio2 from './assets/images/01.png';

function App() {
  const [checkedItems, setCheckedItems] = useState<boolean[]>([true, true, true, false, false]);

  const toggleCheckbox = (idx: number) => {
    const updated = [...checkedItems];
    updated[idx] = !updated[idx];
    setCheckedItems(updated);
  };

  const checkedCount = checkedItems.filter(Boolean).length;

  const getHeroCardImage = (name: string) => {
    switch (name) {
      case 'landing-1.png': return landing1;
      case 'landing-2.png': return landing2;
      case 'landing-3.png': return landing3;
      case 'landing-4.png': return landing4;
      case 'landing-5.png': return landing5;
      default: return '';
    }
  };

  const getWorkOnImage = (name: string) => {
    switch (name) {
      case 'img-3.png': return img3;
      case 'img-4.png': return img4;
      case 'img-5.png': return img5;
      case 'img-6.png': return img6;
      default: return '';
    }
  };

  const getProblemCardImage = (name: string) => {
    switch (name) {
      case 'img-1.png': return img1;
      case 'img-2.png': return img2;
      case 'img-3.png': return img3;
      default: return '';
    }
  };

  const getTimelineIcon = (name: string) => {
    switch (name) {
      case '1.svg': return icon1;
      case '2.svg': return icon2;
      case '3.svg': return icon3;
      default: return '';
    }
  };

  const getPortfolioImage = (name: string) => {
    switch (name) {
      case 'img.png': return imgPortfolio1;
      case '01.png': return imgPortfolio2;
      default: return '';
    }
  };

  return (
    <div className="landing-page">
      {/* Background glow filters */}
      <div className="glow-bg-1" />
      <div className="glow-bg-2" />
      <div className="glow-bg-3" />

      {/* Header */}
      <header className="header-wrapper">
        <div className="header-container">
          <div className="logo">
            <img src={logoIcon} alt="Acacia Logo" className="logo-img" />
          </div>

          <div className="header-action">
            <nav className="nav-links">
              {navigationContent.links.map((link, idx) => (
                <a key={idx} href={link.href} className="nav-link">
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="action-buttons">
              <a href={navigationContent.buttons.login.href}>
                <button className="btn-login">
                  {navigationContent.buttons.login.label}
                </button>
              </a>
              <a href={navigationContent.buttons.talk.href}>
                <button className="btn-talk">
                  {navigationContent.buttons.talk.label}
                </button>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <img src={bgLogoLarge} className="hero-bg-logo" alt="" />
        <div className="hero-text-container">
          <h1 className="hero-title">{heroContent.title}</h1>
          <p className="hero-subtitle">{heroContent.subtitle}</p>
        </div>

        <a href={heroContent.ctaButton.href}>
          <button className="hero-cta">{heroContent.ctaButton.label}</button>
        </a>

        {/* Fanned out landing cards */}
        <div className="hero-images-container">
          <div className="hero-card center" style={{ backgroundImage: `url(${getHeroCardImage('landing-1.png')})` }} />
          <div className="hero-card right-1" style={{ backgroundImage: `url(${getHeroCardImage('landing-2.png')})` }} />
          <div className="hero-card left-1" style={{ backgroundImage: `url(${getHeroCardImage('landing-3.png')})` }} />
          <div className="hero-card right-2" style={{ backgroundImage: `url(${getHeroCardImage('landing-4.png')})` }} />
          <div className="hero-card left-2" style={{ backgroundImage: `url(${getHeroCardImage('landing-5.png')})` }} />
          <div className="pen-tool-badge" style={{ backgroundImage: `url(${penToolIcon})` }} />
        </div>
      </section>

      {/* Section 2: The Hidden Problem */}
      <section className="section" id="problem">
        <div className="section-heading-row">
          <div className="section-heading-col">
            <span className="section-subheading">{hiddenProblemContent.subheading}</span>
            <h2 className="section-title">{hiddenProblemContent.heading}</h2>
          </div>
          <p className="section-desc">{hiddenProblemContent.description}</p>
        </div>

        <div className="cards-grid-three">
          {hiddenProblemContent.cards.map((card, idx) => (
            <div className="glass-card-landing" key={idx}>
              <div className="card-tag-wrapper">
                <span className="card-tag">{card.tag}</span>
              </div>
              <div>
                <h3 className="card-h3">{card.title}</h3>
                <p className="card-para">{card.description}</p>
              </div>
              <div
                className="card-image-box"
                style={{ backgroundImage: `url(${getProblemCardImage(card.imageName)})` }}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: What We Do */}
      <section className="section timeline-section" id="what-we-do">
        <span className="section-subheading">{whatWeDoContent.subheading}</span>
        <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '80px', maxWidth: '873px' }}>
          {whatWeDoContent.heading}
        </h2>

        <div className="timeline-container">
          {/* Decorative wavy connecting line */}
          <svg className="timeline-svg-bg" viewBox="0 0 1440 200" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M -100 150 C 150 150, 200 50, 360 50 C 520 50, 560 150, 720 150 C 880 150, 920 50, 1080 50 C 1240 50, 1290 150, 1540 150" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="4" strokeDasharray="8 8" />
            <path d="M -100 150 C 150 150, 200 50, 360 50 C 520 50, 560 150, 720 150 C 880 150, 920 50, 1080 50 C 1240 50, 1290 150, 1540 150" stroke="url(#timeline-grad)" strokeWidth="4" />
            <defs>
              <linearGradient id="timeline-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#35EDAD" />
                <stop offset="50%" stopColor="#36DAD7" />
                <stop offset="100%" stopColor="#37CFF3" />
              </linearGradient>
            </defs>
          </svg>

          {/* Step 1 */}
          <div className="timeline-step step-1">
            <div className="timeline-watermark-num">{whatWeDoContent.steps[0].number}</div>
            <div className="timeline-icon-box">
              <img src={getTimelineIcon(whatWeDoContent.steps[0].iconName)} alt="" className="timeline-icon-img" />
            </div>
            <div className="timeline-dot" />
            <div className="timeline-text-content">
              <h4 className="timeline-h4">{whatWeDoContent.steps[0].title}</h4>
              <p className="timeline-para">{whatWeDoContent.steps[0].description}</p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="timeline-step step-2">
            <div className="timeline-watermark-num">{whatWeDoContent.steps[1].number}</div>
            <div className="timeline-text-content">
              <h4 className="timeline-h4">{whatWeDoContent.steps[1].title}</h4>
              <p className="timeline-para">{whatWeDoContent.steps[1].description}</p>
            </div>
            <div className="timeline-dot" />
            <div className="timeline-icon-box">
              <img src={getTimelineIcon(whatWeDoContent.steps[1].iconName)} alt="" className="timeline-icon-img" />
            </div>
          </div>

          {/* Step 3 */}
          <div className="timeline-step step-3">
            <div className="timeline-watermark-num">{whatWeDoContent.steps[2].number}</div>
            <div className="timeline-icon-box">
              <img src={getTimelineIcon(whatWeDoContent.steps[2].iconName)} alt="" className="timeline-icon-img" />
            </div>
            <div className="timeline-dot" />
            <div className="timeline-text-content">
              <h4 className="timeline-h4">{whatWeDoContent.steps[2].title}</h4>
              <p className="timeline-para">{whatWeDoContent.steps[2].description}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Does Acacia fit inside your team? */}
      <section className="section" id="fit">
        <div className="fit-container">
          <div className="fit-left">
            <span className="section-subheading">{whereWeFitInContent.subheading}</span>
            <h2 className="section-title">{whereWeFitInContent.heading}</h2>
            <p className="section-desc" style={{ maxWidth: '444px' }}>
              {whereWeFitInContent.description}
            </p>

            <div className="match-score-card">
              <div className="match-score-num-box">
                <span className="match-score-num"><span className='count'>{checkedCount}</span>/5</span>
              </div>
              <div className="match-score-divider" />
              <div className="match-score-details">
                <h4 className="match-score-title">Requirements Met</h4>
                <div className="match-score-bar">
                  <div className="match-score-fill" style={{ width: `${(checkedCount / 5) * 100}%` }} />
                </div>
                <span className="match-score-label">
                  {checkedCount === 0 ? 'no match' :
                    checkedCount <= 2 ? 'weak match for growing brands' :
                      checkedCount <= 4 ? 'strong match for growing brands' :
                        'perfect match for growing brands'}
                </span>
              </div>
            </div>
          </div>

          <div className="fit-right">
            {whereWeFitInContent.checklist.map((item, idx) => (
              <div className="fit-checklist-item" key={idx} onClick={() => toggleCheckbox(idx)} style={{ cursor: 'pointer' }}>
                <div className={`fit-checkbox ${checkedItems[idx] ? 'checked' : ''}`}>
                  {checkedItems[idx] && (
                    <svg width="12" height="10" viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1.5 5L4.5 8L10.5 2" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
                <p className="fit-checklist-text">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: What We Work On */}
      <section className="section work-on-section" id="work-on">
        <div className="work-on-header">
          <span className="section-subheading">{whatWeWorkOnContent.subheading}</span>
          <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '60px' }}>
            {whatWeWorkOnContent.heading}
          </h2>
        </div>

        <div className="work-on-scroll-container">
          {whatWeWorkOnContent.cards.map((card, idx) => [
            <div className="work-on-card" key={`card-${idx}`}>
              <div className="work-on-img-box">
                <img src={getWorkOnImage(card.imageName || '')} alt="" className="work-on-img" />
              </div>
              <h3 className="work-on-title">{card.title}</h3>
              <p className="work-on-desc">{card.description}</p>
            </div>,
            idx < whatWeWorkOnContent.cards.length - 1 ? (
              <div className="work-on-flow-arrow" key={`arrow-${idx}`}>
                <svg width="18" height="32" viewBox="0 0 18 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 2L16 16L2 30" stroke="#35EDAD" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            ) : null
          ])}
        </div>
      </section>

      {/* Section 6: Process */}
      <section className="section" id="process">
        <div className="section-heading-row">
          <div className="section-heading-col">
            <span className="section-subheading">{processContent.subheading}</span>
            <h2 className="section-title">{processContent.heading}</h2>
          </div>
          <p className="section-desc">{processContent.description}</p>
        </div>

        <div className="process-grid">
          {processContent.steps.map((step, idx) => (
            <div className="process-item" key={idx}>
              <span className="process-num">0{idx + 1}</span>
              <h3 className="process-h3">{step.title}</h3>
              <p className="process-desc">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 7: Our Works */}
      <section className="section" id="works">
        <div className="section-heading-row">
          <div className="section-heading-col">
            <span className="section-subheading">{ourWorksContent.subheading}</span>
            <h2 className="section-title">{ourWorksContent.heading}</h2>
          </div>
          <p className="section-desc">{ourWorksContent.description}</p>
        </div>

        <div className="portfolio-container">
          {ourWorksContent.projects.map((project, idx) => (
            <div className="portfolio-card" key={idx}>
              <div
                className="portfolio-image"
                style={{ backgroundImage: `url(${getPortfolioImage(project.imageName)})` }}
              />
              <div className="portfolio-meta">
                <span className="portfolio-subtitle">{project.subtitle}</span>
                <h3 className="portfolio-title">{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 8: Not a Fit & Raise Sprint */}
      <section className="section">
        <div className="fit-raise-grid">
          <div className="not-fit-left">
            <span className="section-subheading">{fitContent.subheading}</span>
            <h2 className="section-title" style={{ marginBottom: '40px' }}>{fitContent.heading}</h2>

            <div className="not-fit-list">
              {fitContent.items.map((item, idx) => (
                <div className="not-fit-item" key={idx}>
                  <h4 className="not-fit-title">{item.title}</h4>
                  <p className="not-fit-desc">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="raise-box">
            <span className="section-subheading">{fitContent.engagementBox.subheading}</span>
            <h3>{fitContent.engagementBox.title}</h3>
            <h4>{fitContent.engagementBox.subtitle}</h4>
            <p>{fitContent.engagementBox.description}</p>

            <div className="raise-points">
              {fitContent.engagementBox.points.map((pt, idx) => (
                <div className="raise-point-item" key={idx}>
                  <span className="raise-point-title">{pt.title}</span>
                  <span className="raise-point-desc">{pt.desc}</span>
                </div>
              ))}
            </div>

            <button className="raise-btn">
              {fitContent.engagementBox.buttonText}
            </button>
          </div>
        </div>
      </section>

      {/* Section 9: Pricing */}
      <section className="section" id="pricing">
        <span className="section-subheading">{pricingContent.subheading}</span>
        <h2 className="section-title" style={{ textAlign: 'center', maxWidth: '800px', marginBottom: '16px' }}>
          {pricingContent.heading}
        </h2>
        <p className="section-desc" style={{ textAlign: 'center', maxWidth: '600px', marginBottom: '60px' }}>
          {pricingContent.notice}
        </p>

        <div className="pricing-grid">
          {pricingContent.tiers.map((tier, idx) => (
            <div className={`pricing-card ${tier.isFeatured ? 'featured' : ''}`} key={idx}>
              <div>
                <h3 className="pricing-name">{tier.name}</h3>
                <div className="pricing-price-box">
                  <span className="pricing-price">{tier.price}</span>
                  <span className="pricing-period">{tier.period}</span>
                </div>
                <p className="pricing-desc">{tier.desc}</p>
              </div>

              <div className="pricing-divider" />

              <ul className="pricing-features">
                {tier.features.map((feat, fidx) => (
                  <li className="pricing-feature-item" key={fidx}>
                    {feat}
                  </li>
                ))}
              </ul>

              <button className="pricing-btn">{tier.buttonText}</button>
            </div>
          ))}
        </div>
      </section>

      {/* Section 10: What to Expect */}
      <section className="section">
        <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '60px' }}>
          {whatToExpectContent.title}
        </h2>

        <div className="expect-grid">
          {whatToExpectContent.items.map((item, idx) => (
            <div className="expect-card" key={idx}>
              <span className="expect-num">0{item.number}</span>
              <h3 className="expect-title">{item.title}</h3>
              <p className="expect-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 11: Insights */}
      <section className="section" id="insights">
        <div className="section-heading-row" style={{ justifyContent: 'center', textAlign: 'center' }}>
          <div>
            <span className="section-subheading">{insightsContent.subheading}</span>
            <h2 className="section-title" style={{ marginBottom: '8px' }}>{insightsContent.heading}</h2>
            <p className="section-desc" style={{ maxWidth: '600px' }}>{insightsContent.description}</p>
          </div>
        </div>

        <div className="insights-grid">
          {insightsContent.articles.map((article, idx) => (
            <div className="insight-card" key={idx}>
              <span className="insight-category">{article.category}</span>
              <h3 className="insight-title">{article.title}</h3>
              <a href={article.link} className="insight-link">
                Read Article
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Section 12: Footer Call to Action */}
      <div className="footer-cta-card">
        <h2 className="footer-cta-title">{footerContent.cta.heading}</h2>
        <p className="footer-cta-desc">{footerContent.cta.description}</p>
        <button className="footer-cta-btn">{footerContent.cta.buttonText}</button>
        <span className="footer-cta-notice">{footerContent.cta.notice}</span>
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-brand">
          <div className="footer-brand-logo">
            <img src={logoIcon} alt="Acacia Logo" className="footer-logo-img" />
          </div>
          <p className="footer-brand-desc">{footerContent.desc}</p>
        </div>

        <div>
          <h4 className="footer-col-title">{footerContent.navCol1.title}</h4>
          <ul className="footer-links-list">
            {footerContent.navCol1.links.map((link, idx) => (
              <li key={idx}>
                <a href={link.href} className="footer-link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="footer-col-title">{footerContent.navCol2.title}</h4>
          <p className="footer-contact-text">{footerContent.navCol2.desc}</p>
          <a href={`mailto:${footerContent.navCol2.email}`} className="footer-email">
            {footerContent.navCol2.email}
          </a>
        </div>

        <div>
          <h4 className="footer-col-title">{footerContent.location.title}</h4>
          <p className="footer-location-text">{footerContent.location.text}</p>
        </div>
      </footer>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <span>{footerContent.copyright}</span>
        <div className="footer-bottom-links">
          <a href="#" className="footer-link">{footerContent.terms}</a>
          <a href="#" className="footer-link">{footerContent.privacy}</a>
        </div>
      </div>
    </div>
  );
}

export default App;
