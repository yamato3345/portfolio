import { StrictMode, useState, type KeyboardEvent, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig, motion, useReducedMotion } from 'motion/react'
import {
  ArrowRight, ArrowUpRight, Atom, CodeXml, Database, Github, Instagram,
  FileText, Layers, Mail, Menu, Monitor, ShieldCheck, ShoppingCart, X, Zap,
} from 'lucide-react'
// import { LockKeyhole } from 'lucide-react' // Для секції портфоліо
import '@fontsource-variable/manrope'
import './styles.css'

const navigation = [
  ['home', 'Головна'], ['services', 'Послуги'], ['technology', 'Технології'],
  // ['portfolio', 'Портфоліо'],
  ['pricing', 'Тарифи'], ['contact', 'Контакти'],
]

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
  [Monitor, 'Розробка сайтів', 'Створення сучасних та зручних сайтів для бізнесу.'],
  [ShoppingCart, 'Інтернет-магазини', 'Повноцінні магазини з каталогом, кошиком та замовленнями.'],
  [ShopifyMark, 'Розробка на Shopify', 'Створення та налаштування інтернет-магазинів на платформі Shopify.', true],
  [Layers, 'Веб-додатки', 'Індивідуальні рішення під ваші задачі.'],
  [CodeXml, 'Підтримка та доопрацювання', 'Виправлення помилок, додавання функціоналу та покращення існуючих сайтів.'],
] as const

const pricing = [
  [Monitor, 'Односторінковий сайт', 'Презентація послуги, товару або події.', '1 500'],
  [FileText, 'Сайт-візитка', 'Компактний сайт для бізнесу або особистого бренду.', '1 700'],
  [Layers, 'Багатосторінковий сайт', 'Повноцінний сайт з кількома розділами та розширеним змістом.', '3 000'],
  [ShoppingCart, 'Інтернет-магазин', 'Індивідуальний магазин з потрібним функціоналом.', '6 000', '(власна розробка)'],
  [ShopifyMark, 'Shopify-магазин', 'Створення та налаштування інтернет-магазину на Shopify.', '6 000', undefined, true],
] as const

const newTab = { target: '_blank', rel: 'noopener noreferrer' }

const contacts = [
  { label: 'Написати в Instagram', icon: Instagram, url: import.meta.env.VITE_INSTAGRAM_URL },
  {
    label: 'Gmail',
    icon: Mail,
    url: import.meta.env.VITE_CONTACT_EMAIL
      ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(import.meta.env.VITE_CONTACT_EMAIL)}`
      : undefined,
  },
]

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
      '            <a href={url}>Переглянути проєкт</a>', '        </article>', '    );', '}',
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

function Brand() {
  return <a className="brand" href="#home" aria-label="AVERO STUDIO — головна">AVERO <span>STUDIO</span></a>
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

function CardContact({ title }: { title: string }) {
  return <a {...newTab} className="card-contact" href="#contact" aria-label={`Обговорити: ${title}`}>
    <ArrowRight size={17} aria-hidden="true" />
  </a>
}

function CodeDemo() {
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
      <div className="editor-tabs" role="tablist" aria-label="Приклади коду">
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
        <pre aria-label="Вихідний код"><code>
          {sample.lines.map((line, index) => (
            <span className="code-line" key={index}>
              <span className="line-number" aria-hidden="true">{index + 1}</span>
              <span>{line.split(/("(?:[^"]*)"|\b(?:public|class|private|readonly|type|export|function|return|string)\b|\b(?:ApiController|Route|ProjectsController|ControllerBase|IProjectService|ProjectCard)\b)/g).map((part, partIndex) => {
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
  const [contactStatus, setContactStatus] = useState('')
  const instagram = contacts[0].url

  return (
    <MotionConfig reducedMotion="user">
      <header className="shell header" id="home">
        <Brand />
        <button className="menu-toggle button" type="button" aria-expanded={menuOpen} aria-controls="navigation"
          aria-label={menuOpen ? 'Закрити меню' : 'Відкрити меню'} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav id="navigation" aria-label="Головна навігація" className={menuOpen ? 'navigation open' : 'navigation'}
          onKeyDown={(event) => { if (event.key === 'Escape') { setMenuOpen(false); document.querySelector<HTMLButtonElement>('.menu-toggle')?.focus() } }}>
          {navigation.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a {...newTab} className="menu-direct" href={instagram || '#contact'} onClick={() => setMenuOpen(false)}>
            Написати в Direct <ArrowUpRight size={16} />
          </a>
        </nav>
        <a {...newTab} className="button header-direct" href={instagram || '#contact'}>Написати в Direct <ArrowUpRight size={15} /></a>
      </header>
      <main className="shell">
        <section className="hero" aria-labelledby="hero-title">
          <Reveal className="hero-copy">
            <p className="eyebrow">Веброзробка / Дизайн</p>
            <h1 id="hero-title">Створюємо сучасні веб-рішення <span>для вашого бізнесу</span></h1>
            <p className="hero-description">Розробка сайтів під ключ: від концепції та дизайну до повноцінного запуску.</p>
            <div className="hero-actions flex flex-wrap gap-3">
              <a {...newTab} className="button primary" href="#contact">Обговорити проєкт <ArrowRight size={18} /></a>
              <a {...newTab} className="button" href="#services">Переглянути послуги</a>
            </div>
          </Reveal>
          <div className="hero-art" aria-hidden="true"><img src={import.meta.env.BASE_URL + 'hero.webp'} alt="" fetchPriority="high" /></div>
          <ul className="benefits flex flex-wrap">
            <li><CodeXml />Сучасні<br /> технології</li>
            <li><Zap />Швидка<br /> розробка</li>
            <li><ShieldCheck />Якісний<br /> результат</li>
          </ul>
        </section>
        <section id="services">
          <Reveal>
            <div className="section-bar">
              <SectionHeading>Послуги</SectionHeading>
              <a {...newTab} className="text-link" href="#contact">Детальніше про послуги <ArrowRight size={17} /></a>
            </div>
            <div className="card-grid">
              {services.map(([Icon, title, description, shopify]) => (
                <article className="card service-card" key={title}>
                  <div className="service-icon">
                    {shopify ? <ShopifyMark size={32} />
                      : <Icon size={30} strokeWidth={1.45} aria-hidden="true" />}
                    {shopify && <span className="shopify-badge">Shopify</span>}
                  </div>
                  <div className="card-copy"><h3>{title}</h3><p>{description}</p></div>
                  <CardContact title={title} />
                </article>
              ))}
            </div>
          </Reveal>
        </section>
        <section id="technology">
          <Reveal>
            <SectionHeading>Технології в дії</SectionHeading>
            <div className="technology-grid">
              <div className="technology-copy">
                <h3>Чистий та<br /> структурований код</h3>
                <p>Використовуємо сучасні підходи до розробки, щоб створювати надійні та масштабовані рішення.</p>
                <ul className="stack flex flex-wrap gap-3" aria-label="Технології студії">
                  <li title=".NET"><b className="dotnet">.NET</b></li>
                  <li title="React" aria-label="React"><Atom color="#35dbff" /></li>
                  <li title="TypeScript"><b className="typescript">TS</b></li>
                  <li title="PostgreSQL" aria-label="PostgreSQL"><Database color="#87b8e1" /></li>
                  <li title="Shopify" aria-label="Shopify"><ShopifyMark size={30} /></li>
                  <li title="GitHub" aria-label="GitHub"><Github /></li>
                </ul>
              </div>
              <CodeDemo />
            </div>
          </Reveal>
        </section>
        <section id="pricing">
          <Reveal>
            <div className="section-bar">
              <SectionHeading>Тарифи</SectionHeading>
              <a {...newTab} className="text-link" href="#contact">Підібрати індивідуальне рішення <ArrowRight size={17} /></a>
            </div>
            <div className="card-grid">
              {pricing.map(([Icon, title, description, price, subtitle, shopify]) => (
                <article className={shopify ? 'card price-card shopify-price' : 'card price-card'} key={title}>
                  <div className="price-icon"><Icon size={30} strokeWidth={1.45} aria-hidden="true" /></div>
                  <div className="card-copy">
                    <h3>{title}{subtitle && <span>{subtitle}</span>}</h3>
                    <p>{description}</p>
                    <div className="price">від <strong>{price}</strong> <b>грн</b></div>
                  </div>
                  <CardContact title={title} />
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
            <div><h2>Обговоримо ваш проєкт?</h2>
              <p>Напишіть нам зручним способом —<br /> відповімо на всі питання та запропонуємо рішення.</p></div>
            <div className="contact-actions">
              <div className="flex flex-wrap gap-2">
                {contacts.map(({ label, icon: Icon, url }, index) => {
                  const className = `button${index === 0 ? ' primary' : ''}`
                  const content = <><Icon size={20} />{label}</>
                  return url ? <a key={label} className={className} href={url} {...newTab}>{content}</a>
                    : <button key={label} type="button" className={className} onClick={() => setContactStatus(`Канал «${label}» ще не підключено.`)}>{content}</button>
                })}
              </div>
              {contactStatus && <p className="contact-status" role="status">{contactStatus}</p>}
            </div>
          </Reveal>
        </section>
      </main>
      <footer className="shell footer">
        <Brand /><p>Розробка сайтів та веб-рішень для бізнесу</p>
        <div className="flex gap-4">
          <a {...newTab} href={instagram || '#contact'} aria-label="Instagram"><Instagram /></a>
          <a href={contacts[1].url || '#contact'} {...newTab} aria-label="Gmail"><Mail /></a>
        </div>
      </footer>
    </MotionConfig>
  )
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
