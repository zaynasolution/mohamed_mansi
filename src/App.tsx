import { useEffect, useLayoutEffect, useState } from 'react'
import { MotionConfig, motion, useReducedMotion, useScroll } from 'motion/react'
import { content, LANGUAGE_STORAGE_KEY, profile, type Language } from './data/portfolio'
import { structuredData } from './lib/seo'
import { Header } from './components/Header'
import { Icon } from './components/Icon'
import { Reveal } from './components/Reveal'
import { ContactForm } from './components/ContactForm'

function initialLanguage(): Language {
  try { return localStorage.getItem(LANGUAGE_STORAGE_KEY) === 'ar' ? 'ar' : 'en' } catch { return 'en' }
}

function PageProgress() {
  const { scrollYProgress } = useScroll()
  const reducedMotion = useReducedMotion()
  return reducedMotion ? null : <motion.div className="page-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
}

export default function App() {
  const [language, setLanguage] = useState<Language>(initialLanguage)
  const text = content[language]

  useLayoutEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
    document.title = text.meta.title
    const metadata: Record<string, string> = {
      'name:description': text.meta.description,
      'property:og:title': text.meta.title,
      'property:og:description': text.meta.description,
      'property:og:locale': text.meta.locale,
      'property:og:locale:alternate': content[language === 'en' ? 'ar' : 'en'].meta.locale,
      'property:og:site_name': text.name,
      'property:og:image:alt': text.meta.imageAlt,
      'name:twitter:title': text.meta.title,
      'name:twitter:description': text.meta.description,
      'name:twitter:image:alt': text.meta.imageAlt,
    }
    for (const [key, value] of Object.entries(metadata)) {
      const [attribute, ...name] = key.split(':')
      document.querySelector(`meta[${attribute}="${name.join(':')}"]`)?.setAttribute('content', value)
    }
    const socialImage = new URL(`${import.meta.env.BASE_URL}social-preview-${language}.png`, window.location.href).href
    document.querySelector('meta[property="og:image"]')?.setAttribute('content', socialImage)
    document.querySelector('meta[name="twitter:image"]')?.setAttribute('content', socialImage)
    const schema = document.getElementById('portfolio-schema')
    if (schema) schema.textContent = JSON.stringify(structuredData(language))
  }, [language, text.meta])

  useEffect(() => {
    try { localStorage.setItem(LANGUAGE_STORAGE_KEY, language) } catch { /* Browsing remains functional when storage is disabled. */ }
  }, [language])

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main-content">{text.a11y.skip}</a>
      <PageProgress />
      <Header language={language} setLanguage={setLanguage} />
      <main id="main-content" tabIndex={-1}>
        <section id="home" className="hero" aria-labelledby="hero-title">
          <div className="container">
            <div className="hero-topline"><p className="eyebrow">{text.hero.eyebrow}</p><p className="location"><Icon name="pin" />{text.location}</p></div>
            <div className="hero-grid">
              <div className="hero-copy">
                <h1 id="hero-title"><span>{text.nameLines[0]}</span><span>{text.nameLines[1]}<span className="name-period" aria-hidden="true">.</span></span></h1>
                <p className="hero-role">{text.roles[0]}<span aria-hidden="true" className="role-separator" />{text.roles[1]}</p>
                <p className="hero-description">{text.hero.introduction}</p>
                <div className="hero-actions"><a className="button button-primary" href="#services">{text.hero.services}</a><a className="button button-secondary" href="#contact"><Icon name="mail" />{text.hero.contact}</a></div>
              </div>
              <figure className="hero-figure">
                <div className="hero-image-frame"><img src={`${import.meta.env.BASE_URL}${profile.heroImage}`} width="360" height="400" alt={text.hero.imageAlt} fetchPriority="high" /></div>
                <figcaption>{text.hero.imageCaption}</figcaption>
              </figure>
            </div>
            <div className="hero-bottom">{text.hero.pillars.map((pillar) => <span key={pillar}>{pillar}</span>)}</div>
          </div>
        </section>

        <section id="about" className="about section-space" aria-labelledby="about-title">
          <div className="container">
            <div className="about-grid">
              <Reveal><p className="eyebrow">{text.about.eyebrow}</p><h2 id="about-title">{text.about.title}</h2></Reveal>
              <Reveal className="about-copy" delay={0.06}>{text.about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<div className="principle"><span className="principle-mark" aria-hidden="true" /><div><p className="principle-label">{text.about.principleLabel}</p><p className="principle-text">{text.about.principle}</p></div></div></Reveal>
            </div>
            <div className="industries" aria-labelledby="industries-title">
              <h3 id="industries-title" className="eyebrow">{text.industries.eyebrow}</h3>
              <div className="industry-grid">{text.industries.items.map((industry) => <Reveal key={industry.name}><div className="industry-item"><Icon name={industry.icon} /><span>{industry.name}</span></div></Reveal>)}</div>
            </div>
          </div>
        </section>

        <section id="services" className="services section-space" aria-labelledby="services-title">
          <div className="container services-grid">
            <Reveal className="services-intro"><p className="eyebrow">{text.services.eyebrow}</p><h2 id="services-title">{text.services.title}</h2><p className="section-intro">{text.services.introduction}</p><a className="button button-primary" href="#contact">{text.services.action}</a></Reveal>
            <ul className="service-list">{text.services.items.map((service) => <li key={service.title}><Reveal className="service-item"><Icon name={service.icon} /><h3>{service.title}</h3></Reveal></li>)}</ul>
          </div>
        </section>

        <section id="expertise" className="expertise section-space" aria-labelledby="expertise-title">
          <div className="container">
            <Reveal className="section-heading"><div><p className="eyebrow">{text.expertise.eyebrow}</p><h2 id="expertise-title">{text.expertise.title}</h2></div><p className="section-intro">{text.expertise.introduction}</p></Reveal>
            <div className="expertise-grid">{text.expertise.items.map((item, index) => <Reveal key={item.title} delay={(index % 4) * 0.035}><article className="expertise-item"><Icon name={item.icon} /><h3>{item.title}</h3><p>{item.description}</p></article></Reveal>)}</div>
          </div>
        </section>

        <section id="courses" className="courses section-space" aria-labelledby="courses-title">
          <div className="container">
            <Reveal className="section-heading"><div><p className="eyebrow">{text.courses.eyebrow}</p><h2 id="courses-title">{text.courses.title}</h2></div><p className="section-intro">{text.courses.introduction}</p></Reveal>
            <div className="course-grid">{text.courses.items.map((course) => <Reveal key={course.title}><article className="course-card"><div className="course-topline"><Icon name={course.icon} /><span>{course.category}</span></div><h3>{course.title}</h3><p>{course.description}</p><a className="button button-secondary" href={`mailto:${profile.email}?subject=${encodeURIComponent(`${text.courses.subject}: ${course.title}`)}`} aria-label={`${text.courses.action}: ${course.title}`}><Icon name="mail" />{text.courses.action}</a></article></Reveal>)}</div>
          </div>
        </section>

        <section id="tools" className="tools section-space" aria-labelledby="tools-title">
          <div className="container tools-grid"><Reveal><p className="eyebrow">{text.tools.eyebrow}</p><h2 id="tools-title">{text.tools.title}</h2><p className="section-intro">{text.tools.introduction}</p></Reveal><Reveal><ul className="tool-list">{text.tools.items.map((tool) => <li key={tool}>{tool}</li>)}</ul></Reveal></div>
        </section>

        <section id="education" className="education section-space" aria-labelledby="education-title">
          <div className="container">
            <Reveal><p className="eyebrow">{text.education.eyebrow}</p><h2 id="education-title">{text.education.title}</h2></Reveal>
            <div className="education-grid"><Reveal><article className="degree-card"><Icon name="education" /><p className="eyebrow">{text.education.degreeLabel}</p><h3>{text.education.degree}</h3><p className="university">{text.education.university}</p><p className="degree-location">{text.education.location}</p></article></Reveal><div className="development"><h3 className="development-label">{text.education.developmentLabel}</h3>{text.education.items.map((item) => <Reveal key={item.title}><article className="development-item"><div className="development-topline"><h4>{item.title}</h4><span>{item.category}</span></div><p>{item.description}</p></article></Reveal>)}</div></div>
          </div>
        </section>

        <section id="contact" className="contact section-space" aria-labelledby="contact-title">
          <div className="container contact-grid">
            <Reveal className="contact-overview">
              <p className="eyebrow">{text.contact.eyebrow}</p>
              <h2 id="contact-title">{text.contact.title}</h2>
              <p className="section-intro">{text.contact.introduction}</p>
              <div className="contact-details">
                <div className="contact-item">
                  <Icon name="mail" />
                  <div><p className="contact-label">{text.contact.emailLabel}</p><a href={`mailto:${profile.email}`} aria-label={`${text.a11y.email}: ${profile.email}`} className="email-link"><bdi dir="ltr">{profile.email}</bdi></a></div>
                </div>
                <div className="contact-item">
                  <Icon name="phone" />
                  <div><p className="contact-label">{text.contact.phoneLabel}</p><div className="phone-links">{profile.phones.map((phone) => <a key={phone.href} href={`tel:${phone.href}`} aria-label={`${text.a11y.phone} ${phone.display}`}><bdi dir="ltr">{phone.display}</bdi></a>)}</div></div>
                </div>
                <div className="contact-item">
                  <Icon name="pin" />
                  <div><p className="contact-label">{text.contact.locationLabel}</p><p>{text.location}</p></div>
                </div>
              </div>
            </Reveal>
            <Reveal><ContactForm language={language} /></Reveal>
          </div>
        </section>
      </main>
      <footer className="site-footer"><div className="container footer-top"><a className="brand" href="#home" aria-label={text.a11y.home}><span className="monogram" aria-hidden="true">{text.monogram}</span><span>{text.name}</span></a><p>{text.footer.descriptor}</p><a className="back-to-top" href="#home" aria-label={text.a11y.backToTop}>{text.footer.backToTop}</a></div><div className="container footer-bottom"><small>© {new Date().getFullYear()} {text.name}. {text.footer.copyright}</small><span>{text.roles.join(' · ')}</span></div></footer>
    </MotionConfig>
  )
}
