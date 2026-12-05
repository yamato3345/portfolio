import { StrictMode, useEffect, useState, type KeyboardEvent, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig, motion, useReducedMotion } from 'motion/react'
import {
  ArrowRight, ArrowUpRight, Atom, CodeXml, Database, Github, Instagram,
  FileText, Layers, Mail, Menu, Monitor, ShieldCheck, ShoppingCart, X, Zap,
} from 'lucide-react'
// import { LockKeyhole } from 'lucide-react' // Для секції портфоліо
import '@fontsource-variable/manrope'
import { languages, translations, type Language, type Translation } from './translations'
import './styles.css'

const navigation = ['home', 'services', 'technology', 'pricing', 'contact'] as const

const languageStorageKey = 'avero-language'

function getSavedLanguage(): Language {
  try {
    return localStorage.getItem(languageStorageKey) === 'en' ? 'en' : 'uk'
  } catch {
    return 'uk'
  }
}

function ShopifyMark({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M12 11c0-5 2-9 5-9s4 4 4 8m-7 0c0-3 2-6 4-6s4 2 4 5" fill="none" stroke="#95bf47" strokeWidth="1.3" />
      <path d="m6 9 16-3 3 4 3 1 3 18-9 2L3 28Z" fill="#95bf47" />
      <path d="m22 6 3 4 3 1 3 18-9 2Z" fill="#608c2d" />
      <path d="M17 14c-3-2-6 0-6 2 0 3 5 2 5 5 0 3-4 4-7 2" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

const services = [
  [Monitor, { uk: 'Розробка сайтів', en: 'Website development' }, { uk: 'Створення сучасних та зручних сайтів для бізнесу.', en: 'Modern, user-friendly websites for businesses.' }],
  [ShoppingCart, { uk: 'Інтернет-магазини', en: 'Online stores' }, { uk: 'Повноцінні магазини з каталогом, кошиком та замовленнями.', en: 'Complete stores with product catalogs, carts, and order management.' }],
  [ShopifyMark, { uk: 'Розробка на Shopify', en: 'Shopify development' }, { uk: 'Створення та налаштування інтернет-магазинів на платформі Shopify.', en: 'Build and configure your online store on Shopify.' }, true],
  [Layers, { uk: 'Веб-додатки', en: 'Web applications' }, { uk: 'Індивідуальні рішення під ваші задачі.', en: 'Custom solutions built around your needs.' }],
  [CodeXml, { uk: 'Підтримка та доопрацювання', en: 'Support and improvements' }, { uk: 'Виправлення помилок, додавання функціоналу та покращення існуючих сайтів.', en: 'Bug fixes, new features, and improvements to existing sites.' }],
] as const

const pricing = [
  [Monitor, { uk: 'Односторінковий сайт', en: 'Landing page' }, { uk: 'Презентація послуги, товару або події.', en: 'A dedicated page for a service, product, or event.' }, '1 500'],
  [FileText, { uk: 'Сайт-візитка', en: 'Business card website' }, { uk: 'Компактний сайт для бізнесу або особистого бренду.', en: 'A compact site for a business or personal brand.' }, '1 700'],
  [Layers, { uk: 'Багатосторінковий сайт', en: 'Multi-page website' }, { uk: 'Повноцінний сайт з кількома розділами та розширеним змістом.', en: 'A full website with multiple sections and room for more content.' }, '3 000'],
  [ShoppingCart, { uk: 'Інтернет-магазин', en: 'Online store' }, { uk: 'Індивідуальний магазин з потрібним функціоналом.', en: 'A custom store with the features your business needs.' }, '6 000', { uk: '(власна розробка)', en: '(custom-built)' }],
  [ShopifyMark, { uk: 'Shopify-магазин', en: 'Shopify store' }, { uk: 'Створення та налаштування інтернет-магазину на Shopify.', en: 'Shopify store development and setup.' }, '6 000', undefined, true],
] as const

const newTab = { target: '_blank', rel: 'noopener noreferrer' }

const contacts = [
  { label: 'instagram', icon: Instagram, url: import.meta.env.VITE_INSTAGRAM_URL },
  {
    label: 'gmail',
    icon: Mail,
    url: import.meta.env.VITE_CONTACT_EMAIL
      ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(import.meta.env.VITE_CONTACT_EMAIL)}`
      : undefined,
  },
] as const

const samples = [
  {
    label: 'Backend (.NET)',
    mark: '.NET',
    path: 'AveroStudio.Api  /  Controllers  /  ProjectsController.cs',
    lines: [
      '[ApiController]', '[Route("api/projects")]', 'public class ProjectsController : ControllerBase',
      '{', '    private readonly IProjectService _service;', '',
      '    public ProjectsController(IProjectService service)', '    {',
      '        _service = service;', '    }', '}',
    ],
  },
  {
    label: 'Frontend (React)',
    mark: 'React',
    path: 'AveroStudio.Web  /  Components  /  ProjectCard.tsx',
    lines: [
      'type Project = { title: string; url: string };', '',
      'export function ProjectCard({ title, url }: Project) {', '    return (',
      '        <article className="project-card">', '            <h2>{title}</h2>',
      '            <a href={url}>{{viewProject}}</a>', '        </article>', '    );', '}',
    ],
  },
  {
    label: 'Shopify',
    mark: 'Shopify',
    path: 'AveroStudio.Shopify  /  sections  /  featured-products.liquid',
    lines: [
      '{% assign collection = section.settings.collection %}',
      '{% if collection != blank %}',
      '  <ul class="product-grid">',
      '    {% for product in collection.products limit: 4 %}',
      '      <li>',
      '        <a href="{{ product.url }}">{{ product.title }}</a>',
      '        <span>{{ product.price | money }}</span>',
      '      </li>',
      '    {% endfor %}',
      '  </ul>',
      '{% endif %}',
    ],
  },
]

function Brand({ label }: { label: string }) {
  return <a className="brand" href="#home" aria-label={label}>AVERO <span>STUDIO</span></a>
}

function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduceMotion = useReducedMotion()
  return (
    <motion.div className={className} initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45 }}>
      {children}
    </motion.div>
  )
}

function SectionHeading({ children }: { children: ReactNode }) {
  return <h2 className="section-heading"><span aria-hidden="true">/</span>{children}</h2>
}

function CardContact({ title, action }: { title: string; action: string }) {
  return <a {...newTab} className="card-contact" href="#contact" aria-label={`${action}: ${title}`}>
    <ArrowRight size={17} aria-hidden="true" />
  </a>
}

function CodeDemo({ copy }: { copy: Translation }) {
  const [active, setActive] = useState(0)
  const sample = samples[active]

  function navigateTabs(event: KeyboardEvent<HTMLButtonElement>) {
    const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End']
    if (!keys.includes(event.key)) return
    event.preventDefault()
    const direction = event.key === 'ArrowLeft' ? -1 : 1
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? samples.length - 1
      : (active + direction + samples.length) % samples.length
    setActive(next)
    document.getElementById(`sample-tab-${next}`)?.focus()
  }

  return (
    <div className="editor-wrap">
      <div className="editor-tabs" role="tablist" aria-label={copy.codeExamples}>
        {samples.map(({ label, mark }, index) => (
          <button key={label} type="button" role="tab" id={`sample-tab-${index}`}
            aria-selected={index === active} aria-controls="sample-panel"
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)} onKeyDown={navigateTabs}>
            {mark === 'Shopify' && <ShopifyMark size={19} />}{label}
          </button>
        ))}
      </div>
      <div className="editor" role="tabpanel" id="sample-panel" aria-labelledby={`sample-tab-${active}`} tabIndex={0}>
        <div className="editor-dots" aria-hidden="true"><i /><i /><i /></div>
        <div className="editor-path">{sample.path}</div>
        <span className="editor-mark" aria-hidden="true">{sample.mark}</span>
        <pre aria-label={copy.sourceCode}><code>
          {sample.lines.map((line, index) => (
            <span className="code-line" key={index}>
              <span className="line-number" aria-hidden="true">{index + 1}</span>
              <span>{line.replace('{{viewProject}}', copy.viewProject).split(/("(?:[^"]*)"|\b(?:public|class|private|readonly|type|export|function|return|string)\b|\b(?:ApiController|Route|ProjectsController|ControllerBase|IProjectService|ProjectCard)\b)/g).map((part, partIndex) => {
                const kind = partIndex % 2 === 0 ? '' : part.startsWith('"') ? 'string' : /^[A-Z]/.test(part) ? 'symbol' : 'keyword'
                return <span className={kind} key={partIndex}>{part}</span>
              })}</span>
            </span>
          ))}
        </code></pre>
      </div>
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [language, setLanguage] = useState(getSavedLanguage)
  const [unavailableContact, setUnavailableContact] = useState<typeof contacts[number]['label']>()
  const copy = translations[language]

  useEffect(() => {
    document.documentElement.lang = language
    document.title = copy.pageTitle
    document.querySelector('meta[name="description"]')?.setAttribute('content', copy.pageDescription)
    try {
      localStorage.setItem(languageStorageKey, language)
    } catch {
      // Language switching still works when browser storage is unavailable.
    }
  }, [language, copy])
  const instagram = contacts[0].url

  return (
    <MotionConfig reducedMotion="user">
      <header className="shell header" id="home">
        <Brand label={copy.brand} />
        <nav id="navigation" aria-label={copy.navigation} className={menuOpen ? 'navigation open' : 'navigation'}
          onKeyDown={(event) => { if (event.key === 'Escape') { setMenuOpen(false); document.querySelector<HTMLButtonElement>('.menu-toggle')?.focus() } }}>
          {navigation.map((id) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{copy[id]}</a>)}
          <a {...newTab} className="menu-direct" href={instagram || '#contact'} onClick={() => setMenuOpen(false)}>
            {copy.direct} <ArrowUpRight size={16} />
          </a>
        </nav>
        <div className="header-actions">
          <a {...newTab} className="button header-direct" href={instagram || '#contact'}>{copy.direct} <ArrowUpRight size={15} /></a>
          <div className="language-switch" role="group" aria-label={copy.language}>
            {languages.map((option) => (
              <button key={option} type="button" lang={option} aria-pressed={option === language}
                aria-label={option === 'uk' ? 'Українська' : 'English'} onClick={() => setLanguage(option)}>
                {option === 'uk' ? 'УКР' : 'EN'}
              </button>
            ))}
          </div>
          <button className="menu-toggle button" type="button" aria-expanded={menuOpen} aria-controls="navigation"
            aria-label={menuOpen ? copy.closeMenu : copy.openMenu} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main className="shell">
        <section className="hero" aria-labelledby="hero-title">
          <Reveal className="hero-copy">
            <p className="eyebrow">{copy.eyebrow}</p>
            <h1 id="hero-title">{copy.heroTitle} <span>{copy.heroAccent}</span></h1>
            <p className="hero-description">{copy.heroDescription}</p>
            <div className="hero-actions flex flex-wrap gap-3">
              <a {...newTab} className="button primary" href="#contact">{copy.discuss} <ArrowRight size={18} /></a>
              <a {...newTab} className="button" href="#services">{copy.viewServices}</a>
            </div>
          </Reveal>
          <div className="hero-art" aria-hidden="true"><img src={import.meta.env.BASE_URL + 'hero.webp'} alt="" fetchPriority="high" /></div>
          <ul className="benefits flex flex-wrap">
            <li><CodeXml /><span>{copy.benefits[0]}</span></li>
            <li><Zap /><span>{copy.benefits[1]}</span></li>
            <li><ShieldCheck /><span>{copy.benefits[2]}</span></li>
          </ul>
        </section>
        <section id="services">
          <Reveal>
            <div className="section-bar">
              <SectionHeading>{copy.services}</SectionHeading>
              <a {...newTab} className="text-link" href="#contact">{copy.moreServices} <ArrowRight size={17} /></a>
            </div>
            <div className="card-grid">
              {services.map(([Icon, title, description, shopify]) => (
                <article className="card service-card" key={title.uk}>
                  <div className="service-icon">
                    {shopify ? <ShopifyMark size={32} />
                      : <Icon size={30} strokeWidth={1.45} aria-hidden="true" />}
                    {shopify && <span className="shopify-badge">Shopify</span>}
                  </div>
                  <div className="card-copy"><h3>{title[language]}</h3><p>{description[language]}</p></div>
                  <CardContact title={title[language]} action={copy.cardDiscuss} />
                </article>
              ))}
            </div>
          </Reveal>
        </section>
        <section id="technology">
          <Reveal>
            <SectionHeading>{copy.technologyTitle}</SectionHeading>
            <div className="technology-grid">
              <div className="technology-copy">
                <h3>{copy.codeTitle}</h3>
                <p>{copy.codeDescription}</p>
                <ul className="stack flex flex-wrap gap-3" aria-label={copy.stack}>
                  <li title=".NET"><b className="dotnet">.NET</b></li>
                  <li title="React" aria-label="React"><Atom color="#35dbff" /></li>
                  <li title="TypeScript"><b className="typescript">TS</b></li>
                  <li title="PostgreSQL" aria-label="PostgreSQL"><Database color="#87b8e1" /></li>
                  <li title="Shopify" aria-label="Shopify"><ShopifyMark size={30} /></li>
                  <li title="GitHub" aria-label="GitHub"><Github /></li>
                </ul>
              </div>
              <CodeDemo copy={copy} />
            </div>
          </Reveal>
        </section>
        <section id="pricing">
          <Reveal>
            <div className="section-bar">
              <SectionHeading>{copy.pricing}</SectionHeading>
              <a {...newTab} className="text-link" href="#contact">{copy.customSolution} <ArrowRight size={17} /></a>
            </div>
            <div className="card-grid">
              {pricing.map(([Icon, title, description, price, subtitle, shopify]) => (
                <article className={shopify ? 'card price-card shopify-price' : 'card price-card'} key={title.uk}>
                  <div className="price-icon"><Icon size={30} strokeWidth={1.45} aria-hidden="true" /></div>
                  <div className="card-copy">
                    <h3>{title[language]}{subtitle && <span>{subtitle[language]}</span>}</h3>
                    <p>{description[language]}</p>
                    <div className="price">{copy.from} <strong>{price}</strong> <b>{copy.currency}</b></div>
                  </div>
                  <CardContact title={title[language]} action={copy.cardDiscuss} />
                </article>
              ))}
            </div>
          </Reveal>
        </section>
        {/* <section id="portfolio">
          <Reveal className="portfolio">
            <div className="portfolio-backdrop" aria-hidden="true"><i /><i /><i /></div>
            <div className="portfolio-copy">
              <SectionHeading>Портфоліо</SectionHeading>
              <h3>Приклади наших робіт</h3>
              <p>Наразі ми готуємо демонстраційні проєкти.<br /> Скоро тут з’являться готові роботи.</p>
            </div>
            <div className="portfolio-status"><LockKeyhole size={26} /><span>Скоро буде доступно</span></div>
          </Reveal>
        </section> */}
        <section id="contact" className="contact">
          <Reveal className="contact-inner">
            <div><h2>{copy.contactTitle}</h2>
              <p>{copy.contactDescription}</p></div>
            <div className="contact-actions">
              <div className="flex flex-wrap gap-2">
                {contacts.map(({ label, icon: Icon, url }, index) => {
                  const className = `button${index === 0 ? ' primary' : ''}`
                  const content = <><Icon size={20} />{label === 'instagram' ? copy.instagram : 'Gmail'}</>
                  return url ? <a key={label} className={className} href={url} {...newTab}>{content}</a>
                    : <button key={label} type="button" className={className} onClick={() => setUnavailableContact(label)}>{content}</button>
                })}
              </div>
              {unavailableContact && <p className="contact-status" role="status">{copy.unavailable(unavailableContact === 'instagram' ? 'Instagram' : 'Gmail')}</p>}
            </div>
          </Reveal>
        </section>
      </main>
      <footer className="shell footer">
        <Brand label={copy.brand} /><p>{copy.footer}</p>
        <div className="flex gap-4">
          <a {...newTab} href={instagram || '#contact'} aria-label="Instagram"><Instagram /></a>
          <a href={contacts[1].url || '#contact'} {...newTab} aria-label="Gmail"><Mail /></a>
        </div>
      </footer>
    </MotionConfig>
  )
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
