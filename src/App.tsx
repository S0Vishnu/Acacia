import { useState, useEffect } from 'react';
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
  specializedEngagementContent,
  insightsContent,
  footerContent,
  worksPageContent
} from './contents';

// Import icons
import logoIcon from './assets/icons/logo.svg';
import bgLogoLarge from './assets/icons/bg-logo-large.svg';
import penToolIcon from './assets/icons/Frame 6.png';
import icon1 from './assets/icons/1.svg';
import icon2 from './assets/icons/2.svg';
import icon3 from './assets/icons/3.svg';
import expectIcon1 from './assets/icons/expect-1.svg';
import expectIcon2 from './assets/icons/expect-2.svg';
import expectIcon3 from './assets/icons/expect-3.svg';
import expectIcon4 from './assets/icons/expect-4.svg';
import expectIcon5 from './assets/icons/expect-5.svg';
import expectIcon6 from './assets/icons/expect-6.svg';
import specializedIcon1 from './assets/icons/specialized-1.svg';
import specializedIcon2 from './assets/icons/specialized-2.svg';
import specializedIcon3 from './assets/icons/specialized-3.svg';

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
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  const [selectedCategory, setSelectedCategory] = useState("All Works");

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    // If we route to landing page and there is a hash, scroll to the respective element
    if (currentPath === '/' && window.location.hash) {
      setTimeout(() => {
        const element = document.getElementById(window.location.hash.substring(1));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, [currentPath]);

  const nextProject = () => {
    setActiveProjectIdx((prev) => (prev + 1) % ourWorksContent.projects.length);
  };
  const prevProject = () => {
    setActiveProjectIdx((prev) => (prev - 1 + ourWorksContent.projects.length) % ourWorksContent.projects.length);
  };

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

  const getExpectIcon = (idx: number) => {
    switch (idx) {
      case 0: return expectIcon1;
      case 1: return expectIcon2;
      case 2: return expectIcon3;
      case 3: return expectIcon4;
      case 4: return expectIcon5;
      case 5: return expectIcon6;
    }
  };

  const getSpecializedIcon = (idx: number) => {
    switch (idx) {
      case 0: return specializedIcon1;
      case 1: return specializedIcon2;
      case 2: return specializedIcon3;
      default: return '';
    }
  };

  const filteredProjects = selectedCategory === 'All Works'
    ? worksPageContent.projects
    : worksPageContent.projects.filter(project => project.category === selectedCategory);

  const handleNavLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href === '/works') {
      e.preventDefault();
      window.history.pushState({}, '', '/works');
      window.dispatchEvent(new PopStateEvent('popstate'));
    } else if (href.startsWith('#')) {
      if (currentPath !== '/') {
        e.preventDefault();
        window.history.pushState({}, '', '/' + href);
        window.dispatchEvent(new PopStateEvent('popstate'));
      } else {
        e.preventDefault();
        window.location.hash = href;
        const el = document.getElementById(href.substring(1));
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  if (currentPath === '/works') {
    return (
      <div className="works-page">
        {/* Background glow filters */}
        <div className="glow-bg-1" />
        <div className="glow-bg-2" />
        <div className="glow-bg-3" />

        {/* Header */}
        <header className="header-wrapper">
          <div className="header-container">
            <div
              className="logo"
              onClick={() => {
                window.history.pushState({}, '', '/');
                window.dispatchEvent(new PopStateEvent('popstate'));
              }}
              style={{ cursor: 'pointer' }}
            >
              <img src={logoIcon} alt="Acacia Logo" className="logo-img" />
            </div>

            <div className="header-action">
              <nav className="nav-links">
                {navigationContent.links.map((link, idx) => {
                  const isActive = (link.href === '/works' && currentPath === '/works') ||
                    (link.href === '#pricing' && window.location.hash === '#pricing');
                  return (
                    <a
                      key={idx}
                      href={link.href}
                      className={`nav-link ${isActive ? 'active' : ''}`}
                      onClick={(e) => handleNavLinkClick(e, link.href)}
                    >
                      {link.label}
                    </a>
                  );
                })}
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

        {/* Works Hero */}
        <section className="section works-hero-section">
          <span className="works-hero-tag">{worksPageContent.subheading}</span>
          <h1 className="works-hero-title">{worksPageContent.heading}</h1>
          <p className="works-hero-desc">{worksPageContent.description}</p>

          {/* Metrics grid */}
          <div className="works-metrics-grid">
            {worksPageContent.metrics.map((metric, idx) => (
              <div className="works-metric-card" key={idx}>
                <span className="works-metric-val">{metric.value}</span>
                <span className="works-metric-label">{metric.label}</span>
              </div>
            ))}
          </div>

          {/* Category Filter Tabs */}
          <div className="works-filter-bar">
            {worksPageContent.categories.map((category, idx) => (
              <button
                key={idx}
                className={`works-filter-tab ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="works-projects-grid">
            {filteredProjects.map((project, idx) => (
              <div className="works-project-card" key={idx}>
                <div
                  className="works-project-image"
                  style={{ backgroundImage: `url(${getPortfolioImage(project.imageName)})` }}
                />
                <div className="works-project-info">
                  <span className="works-project-category">{project.category}</span>
                  <h3 className="works-project-title">{project.title}</h3>
                  <p className="works-project-desc">{project.description}</p>
                  <div className="works-project-tags">
                    {project.tags.map((tag, tagIdx) => (
                      <span className="works-project-tag" key={tagIdx}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Reused Footer Section */}
        <CommonFooter />
      </div>
    );
  }

  return (
    <div className="landing-page">
      {/* Background glow filters */}
      <div className="glow-bg-1" />
      <div className="glow-bg-2" />
      <div className="glow-bg-3" />

      {/* Header */}
      <header className="header-wrapper">
        <div className="header-container">
          <div
            className="logo"
            onClick={() => {
              window.history.pushState({}, '', '/');
              window.dispatchEvent(new PopStateEvent('popstate'));
            }}
            style={{ cursor: 'pointer' }}
          >
            <img src={logoIcon} alt="Acacia Logo" className="logo-img" />
          </div>

          <div className="header-action">
            <nav className="nav-links">
              {navigationContent.links.map((link, idx) => {
                const isActive = (link.href === '/works' && currentPath === '/works') ||
                  (link.href === '#pricing' && currentPath === '/' && window.location.hash === '#pricing');
                return (
                  <a
                    key={idx}
                    href={link.href}
                    className={`nav-link ${isActive ? 'active' : ''}`}
                    onClick={(e) => handleNavLinkClick(e, link.href)}
                  >
                    {link.label}
                  </a>
                );
              })}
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

        <div className="video-card-placeholder" />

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
        <div className="portfolio-slider-container">
          <div className="portfolio-info-card">
            <span className="portfolio-info-subheading">{ourWorksContent.subheading}</span>
            <h2 className="portfolio-info-title">{ourWorksContent.heading}</h2>
            <p className="portfolio-info-desc">{ourWorksContent.description}</p>

            <div className="portfolio-arrows">
              <button className="portfolio-arrow-btn prev" onClick={prevProject} aria-label="Previous Project">
                <svg width="17" height="29" viewBox="0 0 17 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M14.5 2.5L2.5 14.5L14.5 26.5" stroke="#35EBAF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button className="portfolio-arrow-btn next" onClick={nextProject} aria-label="Next Project">
                <svg width="17" height="29" viewBox="0 0 17 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2.5 2.5L14.5 14.5L2.5 26.5" stroke="#38CBFB" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>

            <a
              href="/works"
              className="portfolio-view-all-link"
              onClick={(e) => handleNavLinkClick(e, '/works')}
            >
              View Full Portfolio
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#35EDAD" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
          </div>

          <div className="portfolio-deck-wrapper">
            <div className="portfolio-deck-cards">
              {ourWorksContent.projects.map((project, idx) => {
                // Calculate position relative to active idx
                const totalProjects = ourWorksContent.projects.length;
                const relativeIdx = (idx - activeProjectIdx + totalProjects) % totalProjects;

                let cardClass = "portfolio-deck-card";
                if (relativeIdx === 0) cardClass += " active";
                else if (relativeIdx === 1) cardClass += " next-1";
                else if (relativeIdx === 2) cardClass += " next-2";
                else cardClass += " hidden";

                return (
                  <div className={cardClass} key={idx} style={{ zIndex: totalProjects - relativeIdx }}>
                    <div
                      className="portfolio-deck-image"
                      style={{ backgroundImage: `url(${getPortfolioImage(project.imageName)})` }}
                    />
                    <div className="portfolio-deck-overlay">
                      <div className="portfolio-deck-meta">
                        <span className="portfolio-deck-date">{project.date}</span>
                        <h3 className="portfolio-deck-title">{project.title}</h3>
                        <div className="portfolio-deck-tags">
                          {project.tags.map((tag, tagIdx) => (
                            <span className="portfolio-deck-tag" key={tagIdx}>{tag}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="portfolio-dots">
              {ourWorksContent.projects.map((_, idx) => (
                <button
                  className={`portfolio-dot ${idx === activeProjectIdx ? 'active' : ''}`}
                  key={idx}
                  onClick={() => setActiveProjectIdx(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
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
                  <div className="not-fit-icon">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1.5 1.5L12.5 12.5M1.5 12.5L12.5 1.5" stroke="#FF5A5A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="not-fit-title">{item.title}</h4>
                    <p className="not-fit-desc">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="raise-box">
            <h3 className="raise-title">{fitContent.engagementBox.title}</h3>
            <p className="raise-desc">{fitContent.engagementBox.description}</p>
            <a href="#talk" className="raise-link">
              {fitContent.engagementBox.buttonText}
              <svg width="18" height="14" viewBox="0 0 18 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 7H17M17 7L11 1M17 7L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Section 9: Pricing */}
      <section className="section" id="pricing">
        <span className="section-subheading">{pricingContent.subheading}</span>
        <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '20px' }}>
          {pricingContent.heading}
        </h2>
        <p className="pricing-subtitle-desc">
          {pricingContent.description}
        </p>

        <div className="pricing-notice-box">
          {pricingContent.notice}
        </div>

        <div className="pricing-grid">
          {pricingContent.tiers.map((tier, idx) => (
            <div className={`pricing-card ${tier.isFeatured ? 'featured' : ''}`} key={idx}>
              {tier.isFeatured && <div className="popular-badge">POPULAR</div>}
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
      <section className="section" id="expect">
        <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '60px' }}>
          {whatToExpectContent.title}
        </h2>

        <div className="expect-grid">
          {whatToExpectContent.items.map((item, idx) => (
            <div className="expect-card" key={idx}>
              <div className="expect-header">
                <div className="expect-icon">
                  <img src={getExpectIcon(idx)} alt="" className="expect-icon-img" />
                </div>
                <h3 className="expect-title">{item.title}</h3>
              </div>
              <p className="expect-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 10.5: Specialized Engagement */}
      <section className="section" id="specialized">
        <div className="specialized-container">
          <div className="specialized-left">
            <span className="specialized-tag">{specializedEngagementContent.tag}</span>
            <h2 className="specialized-title">{specializedEngagementContent.heading}</h2>
            <div className="specialized-quote-box">
              <p className="specialized-quote-text">{specializedEngagementContent.subheading}</p>
            </div>
            <p className="specialized-desc">{specializedEngagementContent.description}</p>
            <button className="specialized-btn">
              {specializedEngagementContent.buttonText}
            </button>
          </div>
          <div className="specialized-right">
            {specializedEngagementContent.items.map((item, idx) => (
              <div className="specialized-card" key={idx}>
                <div className="specialized-card-icon-box">
                  <img src={getSpecializedIcon(idx)} alt="" className="specialized-card-icon" />
                </div>
                <div className="specialized-card-info">
                  <h3 className="specialized-card-title">{item.title}</h3>
                  <p className="specialized-card-desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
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
              <p className="insight-desc">{article.desc}</p>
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

      {/* Reused Footer Section */}
      <CommonFooter />
    </div>
  );
}

function CommonFooter() {
  return (
    <>
      {/* Section 12: Footer Call to Action */}
      <div className="footer-cta-card">
        <h2 className="footer-cta-title">{footerContent.cta.heading}</h2>
        <p className="footer-cta-desc">{footerContent.cta.description}</p>
        <span className="footer-cta-notice">{footerContent.cta.notice}</span>
        <button className="footer-cta-btn">{footerContent.cta.buttonText}</button>
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-brand">
          <div className="footer-brand-logo">
            <span className="footer-logo-text">{footerContent.logoText}</span>
          </div>
          <p className="footer-brand-desc">{footerContent.desc}</p>
          <div className="footer-socials">
            <a href="#" className="footer-social-btn">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" /><path d="M19 10v1a7 7 0 0 1-14 0v-1" /><line x1="12" y1="19" x2="12" y2="23" /></svg>
            </a>
            <a href="#" className="footer-social-btn">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="23 7 16 12 23 17 23 7" /><rect x="1" y="5" width="15" height="14" rx="2" ry="2" /></svg>
            </a>
            <a href="#" className="footer-social-btn">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
            </a>
          </div>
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
          <ul className="footer-links-list">
            {footerContent.navCol2.links.map((link, idx) => (
              <li key={idx}>
                <a href={link.href} className="footer-link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-contact-card">
          <h4 className="footer-contact-card-title">{footerContent.card.title}</h4>
          <p className="footer-contact-card-desc">{footerContent.card.desc}</p>
          <a href={footerContent.card.linkHref} className="footer-contact-card-link">
            {footerContent.card.linkText}
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
        </div>
      </footer>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <span>{footerContent.copyright}</span>
        <div className="footer-bottom-links">
          <a href="#" className="footer-link">{footerContent.privacy}</a>
          <a href="#" className="footer-link">{footerContent.terms}</a>
        </div>
      </div>
    </>
  );
}

export default App;
