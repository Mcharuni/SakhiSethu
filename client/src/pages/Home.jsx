import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Scale,
  Landmark,
  PhoneCall,
  HeartHandshake,
  ArrowRight,
  ShieldCheck,
  LockOpen,
  Headphones,
  Sparkles
} from 'lucide-react';
import heroWoman from '../assets/hero-woman.jpg';
import RevealOnScroll from '../components/RevealOnScroll';
import InitiativeCard from '../components/InitiativeCard';

const ROTATING_WORDS = ['Awareness', 'Support', 'Strength', 'Dignity'];

const CATEGORY_OVERVIEW = [
  {
    index: '01',
    key: 'Rights',
    label: "Women's Rights",
    emoji: '⚖️',
    subtitle: 'Verified Indian legal protections, workplace safety laws & free legal aid rights.',
    tags: ['PWDVA 2005', 'POSH Act', 'Free Legal Aid'],
    className: 'bento-rights',
    icon: Scale,
    iconColor: '#60365F'
  },
  {
    index: '02',
    key: 'Scheme',
    label: 'Government Schemes',
    emoji: '🏛️',
    subtitle: 'Central welfare, maternity benefits, shelter & women entrepreneurship programs.',
    tags: ['Mission Shakti', 'PMMVY', 'PMUY'],
    className: 'bento-schemes',
    icon: Landmark,
    iconColor: '#9E5D28'
  },
  {
    index: '03',
    key: 'Helpline',
    label: '24x7 Helplines',
    emoji: '📞',
    subtitle: 'Verified toll-free crisis, police, cyber safety & mental health emergency lines.',
    tags: ['Women 181', 'Emergency 112', 'Cyber 1930'],
    className: 'bento-helplines',
    icon: PhoneCall,
    iconColor: '#B84A72'
  },
  {
    index: '04',
    key: 'Organization',
    label: 'Support Organizations',
    emoji: '🤝',
    subtitle: 'Statutory national commissions, legal aid authorities & trusted support NGOs.',
    tags: ['NCW', 'NALSA', 'SEWA'],
    className: 'bento-support',
    icon: HeartHandshake,
    iconColor: '#60365F'
  }
];

const NATIONAL_INITIATIVES = [
  {
    id: 'bbbp',
    title: 'Beti Bachao Beti Padhao (BBBP)',
    badge: 'Education & Protection',
    emoji: '🌸',
    image: '/images/bbbp.jpg',
    alt: 'Beti Bachao Beti Padhao initiative supporting girl child education',
    description:
      'A national campaign to protect, educate, and empower the girl child by addressing the declining child sex ratio and promoting equal opportunities.',
    highlight: 'Active across all districts under Mission Shakti',
    link: 'https://wcd.nic.in/bbbp-schemes'
  },
  {
    id: 'pmuy',
    title: 'Pradhan Mantri Ujjwala Yojana (PMUY)',
    badge: 'Health & Welfare',
    emoji: '🔥',
    image: '/images/ujjwala.jpg',
    alt: 'Prime Minister Ujjwala Yojana providing clean cooking fuel to women',
    description:
      'Provides deposit-free LPG cooking gas connections to women from below-poverty-line households to safeguard their health and save time.',
    highlight: 'Smoke-free kitchens & financial assistance',
    link: 'https://www.pmuy.gov.in/'
  },
  {
    id: 'lakhpati-didi',
    title: 'Lakhpati Didi Initiative',
    badge: 'Financial Independence',
    emoji: '💼',
    image: '/images/lakhpati-didi.jpg',
    alt: 'Women self-help group members under Lakhpati Didi initiative',
    description:
      'Empowers women in Self-Help Groups (SHGs) through skill training and micro-enterprise support to earn a sustainable annual income of ₹1 lakh or more.',
    highlight: 'Skill development & livelihood support',
    link: 'https://lakhpatididi.gov.in/'
  },
  {
    id: 'nari-shakti',
    title: 'Nari Shakti Vandan Adhiniyam',
    badge: 'Leadership & Rights',
    emoji: '🏛️',
    image: '/images/nari-shakti.jpg',
    alt: 'Nari Shakti women leadership and empowerment in India',
    description:
      'Historic legislation reserving one-third of all seats for women in the Lok Sabha and State Legislative Assemblies to strengthen women-led governance.',
    highlight: '33% representation in legislatures',
    link: 'https://www.india.gov.in/'
  }
];

const TRUST_HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    emoji: '🛡️',
    title: '100% Verified Official Sources',
    description: 'Curated from ministries, India Code, and national commissions.'
  },
  {
    icon: LockOpen,
    emoji: '🔓',
    title: 'Zero Login Barriers',
    description: 'Access helplines, legal rights, and schemes privately and instantly.'
  },
  {
    icon: Headphones,
    emoji: '📞',
    title: '24x7 Crisis Support',
    description: 'Direct toll-free access to 181, 1091, 112, and NALSA legal aid.'
  }
];

export default function Home() {
  const [wordIdx, setWordIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setWordIdx((prev) => (prev + 1) % ROTATING_WORDS.length);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="container">
      {/* Editorial Asymmetric Hero Overview */}
      <section className="hero-editorial">
        <div className="hero-ambient-orb hero-orb-one" aria-hidden="true" />
        <div className="hero-ambient-orb hero-orb-two" aria-hidden="true" />

        <div className="hero-text">
          <span className="hero-kicker hero-stagger-1">
            <Sparkles size={14} /> Verified Women Support &amp; Awareness Portal
          </span>

          <h1 className="hero-display-title hero-stagger-2">
            Your Safety.
            <br />
            <em className="hero-italic-accent">Our Priority.</em>
          </h1>

          <div className="hero-kinetic-row hero-stagger-3">
            <span className="hero-static-label">Built for</span>
            <span key={ROTATING_WORDS[wordIdx]} className="hero-rotating-word">
              {ROTATING_WORDS[wordIdx]}
            </span>
            <span className="hero-dot-sep">&bull;</span>
            <span className="hero-static-sub">Every Woman, Everywhere</span>
          </div>

          <p className="hero-description hero-stagger-4">
            SakhiSethu is your trusted gateway to verified Indian women&apos;s legal rights, central
            government welfare schemes, 24x7 toll-free helplines, and support organizations—open to
            all visitors privately with zero login barriers.
          </p>

          <div className="hero-actions hero-stagger-5">
            <Link to="/resources" className="btn-rose">
              Explore More <ArrowRight size={17} />
            </Link>
            <a href="#initiatives-heading" className="btn-outline-plum">
              National Initiatives
            </a>
          </div>
        </div>

        <div className="hero-arch-stage">
          <div className="hero-arch-ring" aria-hidden="true" />
          <div className="hero-arch-frame">
            <img
              src={heroWoman}
              alt="Serene botanical illustration representing women's dignity, safety, and strength"
              className="hero-arch-img"
            />
          </div>

          <div className="hero-float-chip hero-float-top">
            <span className="pulse-dot" />
            <span>
              <strong>4 Pillars</strong> of Verified Support
            </span>
          </div>

          <div className="hero-float-chip hero-float-bottom">
            <span aria-hidden="true">🛡️</span>
            <span>Open to All &bull; No Login Needed</span>
          </div>
        </div>
      </section>

      {/* Section 1: Pure Portal Overview of What Is Available Inside */}
      <section className="home-section" aria-labelledby="pillars-heading">
        <RevealOnScroll variant="up">
          <div className="section-head">
            <div>
              <span className="section-eyebrow">What Is Inside SakhiSethu</span>
              <h2 id="pillars-heading">Four Pillars of Verified Support</h2>
              <p className="section-sub">
                Choose any category below to explore the full searchable directory—no login needed.
              </p>
            </div>
            <Link to="/resources" className="text-link">
              Explore all resources <ArrowRight size={15} />
            </Link>
          </div>
        </RevealOnScroll>

        <div className="bento-category-grid">
          {CATEGORY_OVERVIEW.map((card, idx) => {
            const Icon = card.icon;
            return (
              <RevealOnScroll key={card.key} variant="up" delay={idx * 85}>
                <Link
                  to={`/resources?category=${card.key}`}
                  className={`bento-cat-card ${card.className}`}
                >
                  <span className="bento-index" aria-hidden="true">
                    {card.index}
                  </span>

                  <div className="bento-card-top">
                    <div className="bento-icon-wrap">
                      <Icon size={26} color={card.iconColor} strokeWidth={1.9} />
                    </div>
                    <span className="bento-emoji" aria-hidden="true">
                      {card.emoji}
                    </span>
                  </div>

                  <h3 className="bento-title">{card.label}</h3>
                  <p className="bento-sub">{card.subtitle}</p>

                  <div className="bento-tags">
                    {card.tags.map((tag) => (
                      <span key={tag} className="bento-tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="bento-card-bottom">
                    <span className="bento-count">Official &amp; Verified</span>
                    <span className="bento-cta">
                      Explore <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              </RevealOnScroll>
            );
          })}
        </div>
      </section>

      {/* Section 2: National Initiatives for Women (Flagship PM & GoI Programs with Real Photos) */}
      <section className="home-section" aria-labelledby="initiatives-heading">
        <RevealOnScroll variant="up">
          <div className="section-head">
            <div>
              <span className="section-eyebrow">Government of India Spotlight</span>
              <h2 id="initiatives-heading">National Initiatives for Women</h2>
              <p className="section-sub">
                Flagship Government of India &amp; Prime Minister programs empowering women with
                safety, financial independence, and dignity.
              </p>
            </div>
            <Link to="/resources?category=Scheme" className="text-link">
              View all schemes <ArrowRight size={15} />
            </Link>
          </div>
        </RevealOnScroll>

        <div className="initiatives-grid">
          {NATIONAL_INITIATIVES.map((initiative, idx) => (
            <RevealOnScroll key={initiative.id} variant="scale" delay={idx * 90}>
              <InitiativeCard initiative={initiative} />
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* Section 3: Compact Home Page Overview Trust Summary Strip */}
      <RevealOnScroll variant="up">
        <section className="trust-overview-strip" aria-label="Home Page Overview">
          <div className="trust-overview-header">
            <span className="section-eyebrow">Home Page Overview</span>
          </div>
          <div className="trust-overview-grid">
            {TRUST_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="trust-highlight-item">
                  <div className="trust-icon-box">
                    <Icon size={22} color="#60365F" />
                  </div>
                  <div>
                    <h3 className="trust-item-title">
                      <span className="trust-emoji" aria-hidden="true">
                        {item.emoji}
                      </span>{' '}
                      {item.title}
                    </h3>
                    <p className="trust-item-desc">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </RevealOnScroll>
    </main>
  );
}
