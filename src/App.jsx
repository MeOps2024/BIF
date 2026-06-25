import { useState, useEffect } from 'react'
import logoImg from './assets/logo.jpeg'
import fondatriceImg from './assets/fondatrice.jpeg'
import './App.css'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [selectedDonation, setSelectedDonation] = useState(30)
  const [customDonation, setCustomDonation] = useState('')
  const [donationImpact, setDonationImpact] = useState('')
  const [activeFormTab, setActiveFormTab] = useState('contact') // 'contact' or 'volunteer'
  const [isDonateModalOpen, setIsDonateModalOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  // Form states
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [volunteerForm, setVolunteerForm] = useState({ name: '', email: '', skills: '', motivation: '' })
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false)

  // Donation impact helper
  useEffect(() => {
    const amount = customDonation ? parseFloat(customDonation) : selectedDonation
    if (!amount || amount <= 0) {
      setDonationImpact("Veuillez choisir ou saisir un montant pour voir l'impact de votre don.")
      return
    }

    if (amount <= 15) {
      setDonationImpact(`Un don de <strong>${amount} €</strong> permet d'offrir 1 kit d'hygiène complet pour une personne vulnérable en situation de précarité.`)
    } else if (amount <= 40) {
      setDonationImpact(`Un don de <strong>${amount} €</strong> permet de financer les fournitures scolaires d'un enfant pour toute une année scolaire.`)
    } else if (amount <= 80) {
      setDonationImpact(`Un don de <strong>${amount} €</strong> permet de réaliser une consultation médicale complète et d'assurer des soins de base pour une personne au Cameroun.`)
    } else if (amount <= 150) {
      setDonationImpact(`Un don de <strong>${amount} €</strong> permet d'accompagner un jeune en insertion avec 6 mois de mentorat personnalisé et de formation.`)
    } else {
      setDonationImpact(`Un don généreux de <strong>${amount} €</strong> finance directement nos projets prioritaires et renforce notre présence médicale sur le terrain.`)
    }
  }, [selectedDonation, customDonation])

  // Simple scroll spy
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'vision', 'pillars', 'founder', 'donate', 'contact']
      const scrollPosition = window.scrollY + 200

      for (const section of sections) {
        const el = document.getElementById(section)
        if (el) {
          const top = el.offsetTop
          const height = el.offsetHeight
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleContactSubmit = (e) => {
    e.preventDefault()
    setFormSubmitted(true)
    setTimeout(() => {
      setFormSubmitted(false)
      setContactForm({ name: '', email: '', subject: '', message: '' })
    }, 4000)
  }

  const handleVolunteerSubmit = (e) => {
    e.preventDefault()
    setFormSubmitted(true)
    setTimeout(() => {
      setFormSubmitted(false)
      setVolunteerForm({ name: '', email: '', skills: '', motivation: '' })
    }, 4000)
  }

  const handleNewsletterSubmit = (e) => {
    e.preventDefault()
    if (newsletterEmail) {
      setNewsletterSubmitted(true)
      setTimeout(() => {
        setNewsletterSubmitted(false)
        setNewsletterEmail('')
      }, 4000)
    }
  }

  const triggerDonationSuccess = () => {
    alert(`Merci infiniment ! Votre promesse de don a été simulée avec succès. Dans un environnement de production, vous seriez redirigé vers une plateforme sécurisée comme HelloAsso ou Stripe.`)
    setIsDonateModalOpen(false)
  }

  return (
    <>
      {/* Navigation */}
      <nav className="navbar" id="navbar-nav">
        <div className="nav-brand">
          <img src={logoImg} alt="B.I.F. Logo" className="nav-logo" />
          <h2 className="nav-title">B.I.<span>F.</span></h2>
        </div>
        
        <button 
          className="menu-toggle" 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
          id="menu-toggle-btn"
        >
          {isMenuOpen ? '✕' : '☰'}
        </button>

        <ul className={`nav-links ${isMenuOpen ? 'open' : ''}`} id="nav-links-menu">
          <li>
            <a 
              href="#home" 
              className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Accueil
            </a>
          </li>
          <li>
            <a 
              href="#vision" 
              className={`nav-link ${activeSection === 'vision' ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Notre Vision
            </a>
          </li>
          <li>
            <a 
              href="#pillars" 
              className={`nav-link ${activeSection === 'pillars' ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Piliers d'Action
            </a>
          </li>
          <li>
            <a 
              href="#founder" 
              className={`nav-link ${activeSection === 'founder' ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              La Fondatrice
            </a>
          </li>
          <li>
            <a 
              href="#donate" 
              className={`nav-link ${activeSection === 'donate' ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Faire un Don
            </a>
          </li>
          <li>
            <a 
              href="#contact" 
              className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </a>
          </li>
          <li>
            <button className="nav-btn" onClick={() => setIsDonateModalOpen(true)} id="nav-donate-cta">
              Faire un Don ❤️
            </button>
          </li>
        </ul>
      </nav>

      {/* Hero Section */}
      <header className="hero-section" id="home">
        <div className="hero-container">
          <div className="hero-content">
            <span className="hero-badge">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
              Association Humanitaire et Citoyenne
            </span>
            <h1 className="hero-title" id="main-hero-title">
              BERIBELLE <br />
              <span className="highlight-orange">INTERNATIONALE</span> <br />
              <span className="highlight-turquoise">FOUNDATION</span>
            </h1>
            <p className="hero-tagline">
              Santé • Solidarité • Autonomie • Dignité humaine
            </p>
            <p className="hero-description">
              B.I.F. est engagée activement pour l'amélioration de la santé publique, la lutte contre la précarité, l'autonomie socio-professionnelle des jeunes et le soutien inconditionnel aux personnes vulnérables en France, au Cameroun, et à l'international.
            </p>
            <div className="hero-actions">
              <a href="#donate" className="btn-primary" id="hero-primary-cta">
                Faire un Don 
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </a>
              <a href="#vision" className="btn-secondary" id="hero-secondary-cta">
                Découvrir Notre Vision
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-blob"></div>
            <div className="hero-card-stack">
              <div className="hero-card hero-card-1">
                <div className="card-icon">🧡</div>
                <div>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Solidarité Active</h3>
                  <p className="card-desc">Chaque jour, nous agissons pour recréer du lien social intergénérationnel et apporter un soutien de proximité.</p>
                </div>
                <div className="card-amount" style={{ color: 'var(--color-orange)' }}>France • Cameroun</div>
              </div>
              <div className="hero-card hero-card-2">
                <div className="card-icon">🩺</div>
                <div>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '8px', color: '#fff' }}>Santé & Prévention</h3>
                  <p className="card-desc">Nous facilitons l'accès aux soins de base et menons des campagnes de sensibilisation médicale.</p>
                </div>
                <div className="card-amount">12K+</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Vision Section */}
      <section className="section vision-section" id="vision">
        <div className="container-wide">
          <div className="section-header">
            <span className="section-subtitle">Notre Vision</span>
            <h2 className="section-title" id="vision-title">Pour une société plus juste et digne</h2>
            <p className="section-desc">
              Nous croyons fermement qu'une société plus équitable se construit lorsque la santé, l'éducation, la solidarité et la dignité humaine deviennent enfin accessibles à tous.
            </p>
          </div>
          <div className="vision-grid">
            <div className="vision-card">
              <div className="vision-icon-box">🩺</div>
              <h3 className="vision-card-title">Prévention & Santé</h3>
              <p className="vision-card-text">
                Faciliter l'accès aux soins fondamentaux, mettre en place des bilans de prévention et veiller au bien-être physique et psychologique des populations fragiles.
              </p>
            </div>
            <div className="vision-card">
              <div className="vision-icon-box">🤝</div>
              <h3 className="vision-card-title">Solidarité Active</h3>
              <p className="vision-card-text">
                Construire un filet de sécurité pour les plus isolés, lutter au quotidien contre la grande précarité et rapprocher les générations par des actions d'entraide.
              </p>
            </div>
            <div className="vision-card">
              <div className="vision-icon-box">🌱</div>
              <h3 className="vision-card-title">Autonomie Durable</h3>
              <p className="vision-card-text">
                Accompagner les jeunes vers l'émancipation en leur offrant des opportunités de formation, de mentorat professionnel et de développement personnel.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars Section */}
      <section className="section pillars-section" id="pillars">
        <div className="container-wide">
          <div className="section-header">
            <span className="section-subtitle">Piliers d'Action</span>
            <h2 className="section-title" id="pillars-title">Nos champs d'intervention prioritaires</h2>
            <p className="section-desc">
              Nos actions concrètes s'articulent autour de 4 piliers majeurs pour soutenir le développement local et accompagner chaque individu vers l'autonomie.
            </p>
          </div>
          <div className="pillars-grid">
            <div className="pillar-item">
              <div className="pillar-num">01</div>
              <div className="pillar-details">
                <h3 className="pillar-title">Santé & Bien-être</h3>
                <p className="pillar-desc">
                  Sensibilisation aux questions d'hygiène, campagnes de prévention des maladies chroniques et appui matériel aux structures de santé locales partenaires.
                </p>
                <div className="pillar-tags">
                  <span className="pillar-tag">Prévention</span>
                  <span className="pillar-tag">Soins</span>
                  <span className="pillar-tag">Éducation</span>
                </div>
              </div>
            </div>
            
            <div className="pillar-item">
              <div className="pillar-num">02</div>
              <div className="pillar-details">
                <h3 className="pillar-title">Lutte contre la Précarité</h3>
                <p className="pillar-desc">
                  Collecte et distribution de denrées alimentaires, de vêtements et de kits de première nécessité pour les familles et personnes isolées en difficulté.
                </p>
                <div className="pillar-tags">
                  <span className="pillar-tag">Urgence</span>
                  <span className="pillar-tag">Partage</span>
                  <span className="pillar-tag">Distribution</span>
                </div>
              </div>
            </div>

            <div className="pillar-item">
              <div className="pillar-num">03</div>
              <div className="pillar-details">
                <h3 className="pillar-title">Autonomie des Jeunes</h3>
                <p className="pillar-desc">
                  Ateliers d'insertion, aide à la recherche de stages et d'emplois, bourses d'études et mentorat par des professionnels qualifiés pour favoriser l'emploi.
                </p>
                <div className="pillar-tags">
                  <span className="pillar-tag">Insertion</span>
                  <span className="pillar-tag">Mentorat</span>
                  <span className="pillar-tag">Avenir</span>
                </div>
              </div>
            </div>

            <div className="pillar-item">
              <div className="pillar-num">04</div>
              <div className="pillar-details">
                <h3 className="pillar-title">Lien Social & Inclusion</h3>
                <p className="pillar-desc">
                  Lutte contre l'isolement des aînés à travers des visites conviviales, des sorties culturelles et la mise en place de chantiers de solidarité intergénérationnelle.
                </p>
                <div className="pillar-tags">
                  <span className="pillar-tag">Aînés</span>
                  <span className="pillar-tag">Partage</span>
                  <span className="pillar-tag">Intergénération</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="section founder-section" id="founder">
        <div className="container-wide">
          <div className="founder-grid">
            <div className="founder-img-wrapper">
              <div className="founder-img-frame"></div>
              <img src={fondatriceImg} alt="Beribelle Loulon" className="founder-img" />
              <div className="founder-quote-badge">B.I.F. Depuis 2024</div>
            </div>
            <div className="founder-content">
              <div className="founder-header">
                <h2 className="founder-name" id="founder-name">Beribelle Loulon</h2>
                <span className="founder-title">Présidente Fondatrice</span>
              </div>
              <div className="founder-bio">
                <p>
                  L'engagement de Beribelle Loulon repose sur une conviction profonde : la solidarité, la prévention et l'éducation sont des leviers indispensables pour restaurer la dignité et bâtir une société plus juste.
                </p>
                <p>
                  À travers la <strong>Beribelle Internationale Foundation (B.I.F.)</strong>, elle mobilise des bénévoles, des partenaires et des citoyens autour d'initiatives humanitaires et solidaires à fort impact.
                </p>
                <p>
                  Son ambition ultime est de faire du B.I.F. un acteur durable et structurant de la solidarité humaine en France, au Cameroun, et d'étendre progressivement ses actions à l'échelle internationale.
                </p>
                <blockquote className="founder-quote">
                  "Connectons nos cœurs pour transformer des vies"
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-grid">
          <div className="stat-item">
            <span className="stat-number">12 000+</span>
            <span className="stat-label">Bénéficiaires</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">80+</span>
            <span className="stat-label">Bénévoles</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">3</span>
            <span className="stat-label">Pays d'intervention</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">25+</span>
            <span className="stat-label">Projets Réalisés</span>
          </div>
        </div>
      </section>

      {/* Donation Interactive Section */}
      <section className="section donation-section" id="donate">
        <div className="container-wide">
          <div className="section-header">
            <span className="section-subtitle">Chaque geste compte</span>
            <h2 className="section-title" id="donation-title">Soutenez nos actions humanitaires</h2>
            <p className="section-desc">
              Votre contribution financière directe permet d'assurer la continuité des soins de santé et de fournir une aide alimentaire précieuse aux personnes vulnérables.
            </p>
          </div>
          
          <div className="donation-wrapper">
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', textAlign: 'center' }}>
              Choisissez le montant de votre don :
            </h3>
            
            <div className="donation-grid">
              {[10, 30, 50, 100].map((amount) => (
                <button
                  key={amount}
                  className={`donation-btn ${selectedDonation === amount && !customDonation ? 'active' : ''}`}
                  onClick={() => {
                    setSelectedDonation(amount)
                    setCustomDonation('')
                  }}
                  id={`donate-btn-${amount}`}
                >
                  {amount} €
                </button>
              ))}
            </div>

            <div className="custom-donation">
              <span>€</span>
              <input
                type="number"
                placeholder="Autre montant libre"
                value={customDonation}
                onChange={(e) => setCustomDonation(e.target.value)}
                min="1"
                id="custom-donation-input"
              />
            </div>

            <div className="donation-impact" dangerouslySetInnerHTML={{ __html: donationImpact }}></div>

            <button 
              className="btn-primary donate-submit" 
              onClick={triggerDonationSuccess}
              id="donate-submit-action"
            >
              Faire ce don maintenant
            </button>
          </div>
        </div>
      </section>

      {/* Contact & Volunteer Section */}
      <section className="section contact-section" id="contact">
        <div className="container-wide">
          <div className="section-header">
            <span className="section-subtitle">Rejoignez l'aventure</span>
            <h2 className="section-title" id="contact-title">Contactez-nous ou devenez bénévole</h2>
            <p className="section-desc">
              Vous avez des questions, des propositions de partenariats ou souhaitez offrir de votre temps libre ? Écrivez-nous dès maintenant.
            </p>
          </div>

          <div className="contact-grid">
            <div className="info-box">
              <div className="info-card">
                <div className="info-icon">📍</div>
                <div className="info-details">
                  <h4>Notre Siège Social</h4>
                  <p>Paris, France (Actions en France & Cameroun)</p>
                </div>
              </div>
              
              <div className="info-card">
                <div className="info-icon">✉️</div>
                <div className="info-details">
                  <h4>Adresse Email</h4>
                  <p>contact@bif-humanitaire.org</p>
                </div>
              </div>

              <div className="info-card">
                <div className="info-icon">📞</div>
                <div className="info-details">
                  <h4>Téléphone & WhatsApp</h4>
                  <p>+33 (0)6 00 00 00 00</p>
                </div>
              </div>
            </div>

            <div className="form-wrapper">
              <div className="form-tabs">
                <button
                  className={`form-tab ${activeFormTab === 'contact' ? 'active' : ''}`}
                  onClick={() => {
                    setActiveFormTab('contact')
                    setFormSubmitted(false)
                  }}
                  id="tab-contact-btn"
                >
                  Nous Contacter
                </button>
                <button
                  className={`form-tab ${activeFormTab === 'volunteer' ? 'active' : ''}`}
                  onClick={() => {
                    setActiveFormTab('volunteer')
                    setFormSubmitted(false)
                  }}
                  id="tab-volunteer-btn"
                >
                  Devenir Bénévole
                </button>
              </div>

              {formSubmitted && (
                <div className="form-success-msg" id="form-success-alert">
                  Merci ! Votre message a bien été envoyé. Nous vous répondrons dans les plus brefs délais.
                </div>
              )}

              {activeFormTab === 'contact' ? (
                <form onSubmit={handleContactSubmit} id="contact-form">
                  <div className="form-group">
                    <label htmlFor="c-name">Nom complet</label>
                    <input
                      type="text"
                      id="c-name"
                      required
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="c-email">Adresse Email</label>
                    <input
                      type="email"
                      id="c-email"
                      required
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="c-subject">Sujet de votre message</label>
                    <input
                      type="text"
                      id="c-subject"
                      required
                      value={contactForm.subject}
                      onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="c-msg">Message</label>
                    <textarea
                      id="c-msg"
                      rows="4"
                      required
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    ></textarea>
                  </div>
                  <button type="submit" className="form-submit-btn" id="contact-submit-btn">
                    Envoyer le message
                  </button>
                </form>
              ) : (
                <form onSubmit={handleVolunteerSubmit} id="volunteer-form">
                  <div className="form-group">
                    <label htmlFor="v-name">Nom complet</label>
                    <input
                      type="text"
                      id="v-name"
                      required
                      value={volunteerForm.name}
                      onChange={(e) => setVolunteerForm({ ...volunteerForm, name: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="v-email">Adresse Email</label>
                    <input
                      type="email"
                      id="v-email"
                      required
                      value={volunteerForm.email}
                      onChange={(e) => setVolunteerForm({ ...volunteerForm, email: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="v-skills">Vos domaines de compétences</label>
                    <select
                      id="v-skills"
                      required
                      value={volunteerForm.skills}
                      onChange={(e) => setVolunteerForm({ ...volunteerForm, skills: e.target.value })}
                    >
                      <option value="">Sélectionnez une catégorie...</option>
                      <option value="sante">Santé & Médical</option>
                      <option value="logistique">Logistique & Distribution</option>
                      <option value="education">Éducation & Formation</option>
                      <option value="admin">Administration & Communication</option>
                      <option value="autre">Autre compétence</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="v-motivation">Pourquoi souhaitez-vous rejoindre le B.I.F. ?</label>
                    <textarea
                      id="v-motivation"
                      rows="4"
                      required
                      placeholder="Parlez-nous de vos motivations..."
                      value={volunteerForm.motivation}
                      onChange={(e) => setVolunteerForm({ ...volunteerForm, motivation: e.target.value })}
                    ></textarea>
                  </div>
                  <button type="submit" className="form-submit-btn" id="volunteer-submit-btn">
                    Poser ma candidature
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Partners Logos */}
      <section className="partners-section">
        <div className="container-wide text-center" style={{ textAlign: 'center', marginBottom: '20px' }}>
          <h4 style={{ color: 'var(--text-light)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '2px' }}>
            Ils nous soutiennent & nous font confiance
          </h4>
        </div>
        <div className="partner-logos">
          <span style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--text-light)' }}>PARTENAIRE HUMANITAIRE 1</span>
          <span style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--text-light)' }}>ORGANISATION SANTÉ CAMEROUN</span>
          <span style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--text-light)' }}>ALLIANCE SOLIDARITÉ FRANCE</span>
          <span style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--text-light)' }}>SOCIÉTÉ CIVILE ENGAGÉE</span>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer" id="footer-section">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo-box">
              <img src={logoImg} alt="B.I.F. Logo" className="footer-logo" />
              <h3 className="footer-brand-title">B.I.<span>F.</span></h3>
            </div>
            <p className="footer-desc">
              Beribelle Internationale Foundation est une association humanitaire qui œuvre sans relâche pour redonner espoir et dignité aux populations les plus défavorisées en France et à l'étranger.
            </p>
            <div className="footer-socials">
              <a href="#" className="footer-social-icon" aria-label="Facebook">🔵</a>
              <a href="#" className="footer-social-icon" aria-label="LinkedIn">💼</a>
              <a href="#" className="footer-social-icon" aria-label="Instagram">📸</a>
              <a href="#" className="footer-social-icon" aria-label="Twitter">🐦</a>
            </div>
          </div>

          <div className="footer-nav">
            <h4 className="footer-title">Liens Rapides</h4>
            <ul className="footer-links">
              <li><a href="#home">Accueil</a></li>
              <li><a href="#vision">Notre Vision</a></li>
              <li><a href="#pillars">Nos Piliers d'Action</a></li>
              <li><a href="#founder">La Présidente Fondatrice</a></li>
              <li><a href="#donate">Faire un Don</a></li>
              <li><a href="#contact">Contact & Bénévolat</a></li>
            </ul>
          </div>

          <div className="footer-newsletter">
            <h4 className="footer-title">Newsletter</h4>
            <p className="footer-desc">
              Inscrivez-vous pour recevoir les dernières nouvelles de nos actions sur le terrain en France et au Cameroun.
            </p>
            {newsletterSubmitted ? (
              <div className="form-success-msg" style={{ padding: '10px' }} id="newsletter-success-alert">
                Inscription réussie ! Merci.
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="newsletter-form" id="newsletter-form">
                <input
                  type="email"
                  placeholder="Votre adresse email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  aria-label="Newsletter email"
                />
                <button type="submit" id="newsletter-submit-btn">S'inscrire</button>
              </form>
            )}
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Beribelle Internationale Foundation (B.I.F.). Tous droits réservés.</p>
          <div className="footer-bottom-links">
            <a href="#">Mentions Légales</a>
            <a href="#">Politique de Confidentialité</a>
          </div>
        </div>
      </footer>

      {/* Floating Donation Button */}
      <button 
        className="floating-donate-btn" 
        onClick={() => setIsDonateModalOpen(true)}
        aria-label="Ouvrir le formulaire de don"
        id="floating-donate-cta"
      >
        ❤️
      </button>

      {/* Donation Modal overlay */}
      <div className={`modal-overlay ${isDonateModalOpen ? 'open' : ''}`} onClick={() => setIsDonateModalOpen(false)} id="donation-modal-overlay">
        <div className="modal-content" onClick={(e) => e.stopPropagation()} id="donation-modal-content">
          <button className="modal-close" onClick={() => setIsDonateModalOpen(false)} aria-label="Close modal">
            ✕
          </button>
          <h2 style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)', marginBottom: '15px' }}>
            Faire un Don à B.I.<span>F.</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
            En faisant un don aujourd'hui, vous nous donnez les moyens directs d'acheter des médicaments de base, de distribuer des colis alimentaires d'urgence et d'offrir des bourses scolaires.
          </p>
          
          <div className="donation-wrapper" style={{ boxShadow: 'none', padding: 0, border: 'none', background: 'none' }}>
            <div className="donation-grid" style={{ marginBottom: '15px' }}>
              {[10, 30, 50, 100].map((amount) => (
                <button
                  key={`modal-${amount}`}
                  className={`donation-btn ${selectedDonation === amount && !customDonation ? 'active' : ''}`}
                  onClick={() => {
                    setSelectedDonation(amount)
                    setCustomDonation('')
                  }}
                  id={`modal-donate-btn-${amount}`}
                >
                  {amount} €
                </button>
              ))}
            </div>

            <div className="custom-donation" style={{ marginBottom: '15px' }}>
              <span>€</span>
              <input
                type="number"
                placeholder="Autre montant libre"
                value={customDonation}
                onChange={(e) => setCustomDonation(e.target.value)}
                min="1"
                id="modal-custom-donation-input"
              />
            </div>

            <div className="donation-impact" style={{ marginBottom: '20px' }} dangerouslySetInnerHTML={{ __html: donationImpact }}></div>

            <button 
              className="btn-primary donate-submit" 
              onClick={triggerDonationSuccess}
              id="modal-donate-submit-action"
            >
              Confirmer le don de {customDonation ? `${customDonation} €` : `${selectedDonation} €`}
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
