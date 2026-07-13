import { useMemo, useState, type CSSProperties } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Layers3, Sparkles } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

type Language = 'es' | 'en' | 'pt' | 'it';
type Category = 'all' | 'food' | 'commerce' | 'services' | 'travel';

interface TemplateItem {
  slug: string;
  title: string;
  category: Exclude<Category, 'all'>;
  image: string;
  accent: string;
  description: Record<Language, string>;
  details: Record<Language, string[]>;
  pages: number;
}

const templates: TemplateItem[] = [
  {
    slug: 'belleza-barberia',
    title: 'Barbería Norte',
    category: 'services',
    image: 'template-assets/barberia.webp',
    accent: '#b8733f',
    description: {
      es: 'Agenda, servicios y estilo de barrio con una presencia cálida y segura.',
      en: 'Booking, services and neighborhood character in a warm, confident presence.',
      pt: 'Agenda, serviços e personalidade de bairro com presença acolhedora e segura.',
      it: 'Prenotazioni, servizi e carattere di quartiere in una presenza calda e sicura.',
    },
    details: { es: ['Reserva rápida', 'Servicios claros', 'Galería editorial'], en: ['Fast booking', 'Clear services', 'Editorial gallery'], pt: ['Reserva rápida', 'Serviços claros', 'Galeria editorial'], it: ['Prenotazione rapida', 'Servizi chiari', 'Galleria editoriale'] },
    pages: 1,
  },
  {
    slug: 'botilleria-express',
    title: 'Botillería Express',
    category: 'commerce',
    image: 'template-assets/botilleria.webp',
    accent: '#0f766e',
    description: {
      es: 'Catálogo nocturno, venta responsable y pedidos directos sin fricción.',
      en: 'An after-dark catalog, responsible sales and frictionless direct orders.',
      pt: 'Catálogo noturno, venda responsável e pedidos diretos sem atrito.',
      it: 'Catalogo serale, vendita responsabile e ordini diretti senza attriti.',
    },
    details: { es: ['Catálogo ágil', 'Pedido por WhatsApp', 'Venta +18'], en: ['Quick catalog', 'WhatsApp orders', '18+ sales'], pt: ['Catálogo ágil', 'Pedido no WhatsApp', 'Venda +18'], it: ['Catalogo rapido', 'Ordini WhatsApp', 'Vendita 18+'] },
    pages: 1,
  },
  {
    slug: 'catalogo-light',
    title: 'Catálogo Light',
    category: 'commerce',
    image: 'template-assets/catalogo.webp',
    accent: '#2563eb',
    description: {
      es: 'Productos, fichas y consultas de stock en una experiencia rápida y ordenada.',
      en: 'Products, detail pages and stock enquiries in a fast, orderly experience.',
      pt: 'Produtos, fichas e consultas de estoque em uma experiência rápida e organizada.',
      it: 'Prodotti, schede e richieste di disponibilità in un’esperienza rapida e ordinata.',
    },
    details: { es: ['Fichas de producto', 'Carro de consulta', '3 categorías'], en: ['Product pages', 'Enquiry cart', '3 categories'], pt: ['Fichas de produto', 'Carrinho de consulta', '3 categorias'], it: ['Schede prodotto', 'Carrello richieste', '3 categorie'] },
    pages: 4,
  },
  {
    slug: 'gastronomia-local',
    title: 'Mesa Local',
    category: 'food',
    image: 'template-assets/gastronomia.webp',
    accent: '#c35d18',
    description: {
      es: 'Carta apetecible, ambiente cercano y una ruta directa a la reserva.',
      en: 'An appetizing menu, a welcoming mood and a direct path to booking.',
      pt: 'Cardápio apetitoso, ambiente próximo e um caminho direto para reservar.',
      it: 'Menu invitante, atmosfera accogliente e percorso diretto alla prenotazione.',
    },
    details: { es: ['Carta visual', 'Reserva directa', 'Platos destacados'], en: ['Visual menu', 'Direct booking', 'Featured dishes'], pt: ['Cardápio visual', 'Reserva direta', 'Pratos em destaque'], it: ['Menu visuale', 'Prenotazione diretta', 'Piatti in evidenza'] },
    pages: 2,
  },
  {
    slug: 'mudanzas-fletes',
    title: 'Fletes Express',
    category: 'services',
    image: 'template-assets/mudanzas.webp',
    accent: '#ea580c',
    description: {
      es: 'Cotización simple, cobertura visible y señales concretas de confianza.',
      en: 'Simple quotes, visible coverage and concrete trust signals.',
      pt: 'Orçamento simples, cobertura visível e sinais concretos de confiança.',
      it: 'Preventivi semplici, copertura visibile e segnali concreti di affidabilità.',
    },
    details: { es: ['Cotizador rápido', 'Cobertura urbana', 'Proceso seguro'], en: ['Fast quotes', 'Urban coverage', 'Safe process'], pt: ['Orçamento rápido', 'Cobertura urbana', 'Processo seguro'], it: ['Preventivo rapido', 'Copertura urbana', 'Processo sicuro'] },
    pages: 1,
  },
  {
    slug: 'panaderia-pasteleria',
    title: 'Don Manuel',
    category: 'food',
    image: 'template-assets/panaderia-pasteleria.webp',
    accent: '#a8572a',
    description: {
      es: 'Pan y pastelería artesanal reunidos en una vitrina cálida y contemporánea.',
      en: 'Artisan bread and pastry brought together in a warm contemporary showcase.',
      pt: 'Pães e confeitaria artesanal reunidos em uma vitrine acolhedora e contemporânea.',
      it: 'Pane e pasticceria artigianale riuniti in una vetrina calda e contemporanea.',
    },
    details: { es: ['Productos del día', 'Pedidos especiales', 'Vitrina visual'], en: ['Daily products', 'Special orders', 'Visual showcase'], pt: ['Produtos do dia', 'Pedidos especiais', 'Vitrine visual'], it: ['Prodotti del giorno', 'Ordini speciali', 'Vetrina visuale'] },
    pages: 1,
  },
  {
    slug: 'panaderia',
    title: 'Panadería Don Manuel',
    category: 'food',
    image: 'template-assets/panaderia.webp',
    accent: '#9a5b25',
    description: {
      es: 'Una web honesta para el pan de todos los días, horarios y encargos.',
      en: 'An honest website for everyday bread, opening hours and pre-orders.',
      pt: 'Um site honesto para o pão de cada dia, horários e encomendas.',
      it: 'Un sito autentico per il pane quotidiano, gli orari e le prenotazioni.',
    },
    details: { es: ['Pan del día', 'Horarios visibles', 'Encargos directos'], en: ['Bread of the day', 'Visible hours', 'Direct pre-orders'], pt: ['Pão do dia', 'Horários visíveis', 'Encomendas diretas'], it: ['Pane del giorno', 'Orari visibili', 'Ordini diretti'] },
    pages: 1,
  },
  {
    slug: 'pasteleria',
    title: 'Pastelería María',
    category: 'food',
    image: 'template-assets/pasteleria.webp',
    accent: '#be476f',
    description: {
      es: 'Tortas de autor, celebraciones y encargos con una estética delicada.',
      en: 'Signature cakes, celebrations and custom orders with a refined aesthetic.',
      pt: 'Bolos autorais, celebrações e encomendas com uma estética delicada.',
      it: 'Torte d’autore, celebrazioni e ordini su misura con un’estetica raffinata.',
    },
    details: { es: ['Tortas a pedido', 'Sabores de temporada', 'Consulta rápida'], en: ['Custom cakes', 'Seasonal flavors', 'Quick enquiry'], pt: ['Bolos sob encomenda', 'Sabores da estação', 'Consulta rápida'], it: ['Torte su misura', 'Gusti stagionali', 'Richiesta rapida'] },
    pages: 1,
  },
  {
    slug: 'salud-gestion',
    title: 'Salud Gestión',
    category: 'services',
    image: 'template-assets/salud.webp',
    accent: '#0f8a78',
    description: {
      es: 'Información de salud accesible, navegación clara y contacto digno.',
      en: 'Accessible health information, clear navigation and dignified contact.',
      pt: 'Informação de saúde acessível, navegação clara e contato digno.',
      it: 'Informazioni sanitarie accessibili, navigazione chiara e contatto rispettoso.',
    },
    details: { es: ['5 páginas', 'Lectura accesible', 'Contacto seguro'], en: ['5 pages', 'Accessible reading', 'Safe contact'], pt: ['5 páginas', 'Leitura acessível', 'Contato seguro'], it: ['5 pagine', 'Lettura accessibile', 'Contatto sicuro'] },
    pages: 5,
  },
  {
    slug: 'servicios-confianza',
    title: 'Gestión Pro',
    category: 'services',
    image: 'template-assets/servicios.webp',
    accent: '#4f46e5',
    description: {
      es: 'Servicios B2B explicados con foco, método y una llamada a la acción clara.',
      en: 'B2B services explained with focus, method and a clear call to action.',
      pt: 'Serviços B2B explicados com foco, método e uma chamada clara para ação.',
      it: 'Servizi B2B spiegati con focus, metodo e una chiamata all’azione chiara.',
    },
    details: { es: ['Oferta ordenada', 'Prueba social', 'Agenda de reunión'], en: ['Structured offer', 'Social proof', 'Meeting booking'], pt: ['Oferta organizada', 'Prova social', 'Agenda de reunião'], it: ['Offerta ordinata', 'Prova sociale', 'Prenotazione riunione'] },
    pages: 1,
  },
  {
    slug: 'turismo-cabanas',
    title: 'Cabañas del Sur',
    category: 'travel',
    image: 'template-assets/turismo.webp',
    accent: '#15803d',
    description: {
      es: 'Una experiencia de escape sureño con comodidades y reserva a la vista.',
      en: 'A southern Chile escape with amenities and booking always in view.',
      pt: 'Uma experiência no sul do Chile com comodidades e reserva sempre visíveis.',
      it: 'Una fuga nel sud del Cile con servizi e prenotazione sempre in vista.',
    },
    details: { es: ['Cabañas equipadas', 'Entorno natural', 'Consulta de fechas'], en: ['Equipped cabins', 'Natural setting', 'Date enquiry'], pt: ['Cabanas equipadas', 'Ambiente natural', 'Consulta de datas'], it: ['Cabine attrezzate', 'Ambiente naturale', 'Richiesta date'] },
    pages: 1,
  },
];

const copy = {
  es: {
    eyebrow: 'Colección de plantillas 2026',
    title: 'Webs que ya se sienten como un negocio real.',
    intro: 'Once demos pulidas, rápidas y adaptables. Cada una tiene una dirección visual propia, contenido pensado para vender y una experiencia completa para celular.',
    count: '11 demos en vivo',
    page: 'página',
    pages: 'páginas',
    view: 'Explorar demo',
    note: 'Todas son puntos de partida: colores, contenidos, secciones e integraciones se personalizan para cada cliente.',
    filters: { all: 'Todas', food: 'Gastronomía', commerce: 'Comercio', services: 'Servicios', travel: 'Turismo' },
  },
  en: {
    eyebrow: '2026 template collection',
    title: 'Websites that already feel like real businesses.',
    intro: 'Eleven polished, fast and adaptable demos. Each has its own visual direction, sales-minded content and a complete mobile experience.',
    count: '11 live demos',
    page: 'page',
    pages: 'pages',
    view: 'Explore demo',
    note: 'Every demo is a starting point: colors, content, sections and integrations are tailored to each client.',
    filters: { all: 'All', food: 'Food', commerce: 'Commerce', services: 'Services', travel: 'Travel' },
  },
  pt: {
    eyebrow: 'Coleção de templates 2026',
    title: 'Sites que já parecem negócios reais.',
    intro: 'Onze demos polidas, rápidas e adaptáveis. Cada uma tem direção visual própria, conteúdo pensado para vender e experiência completa no celular.',
    count: '11 demos online',
    page: 'página',
    pages: 'páginas',
    view: 'Explorar demo',
    note: 'Todas são pontos de partida: cores, conteúdos, seções e integrações são personalizados para cada cliente.',
    filters: { all: 'Todas', food: 'Gastronomia', commerce: 'Comércio', services: 'Serviços', travel: 'Turismo' },
  },
  it: {
    eyebrow: 'Collezione template 2026',
    title: 'Siti che sembrano già attività reali.',
    intro: 'Undici demo curate, veloci e adattabili. Ognuna ha una direzione visiva propria, contenuti orientati alla vendita e un’esperienza mobile completa.',
    count: '11 demo online',
    page: 'pagina',
    pages: 'pagine',
    view: 'Esplora demo',
    note: 'Ogni demo è un punto di partenza: colori, contenuti, sezioni e integrazioni vengono personalizzati per il cliente.',
    filters: { all: 'Tutte', food: 'Gastronomia', commerce: 'Commercio', services: 'Servizi', travel: 'Turismo' },
  },
} satisfies Record<Language, Record<string, unknown>>;

const categories: Category[] = ['all', 'food', 'commerce', 'services', 'travel'];

export const Templates = ({ language }: { language: string }) => {
  const lang = (['es', 'en', 'pt', 'it'].includes(language) ? language : 'es') as Language;
  const text = copy[lang];
  const reducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const visibleTemplates = useMemo(
    () => templates.filter((template) => activeCategory === 'all' || template.category === activeCategory),
    [activeCategory],
  );

  return (
    <section id="plantillas" className="relative overflow-hidden bg-[#0d0c0b] py-20 text-white sm:py-28">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-32 top-24 h-80 w-80 rounded-full bg-amber-400/10 blur-[110px]" />
        <div className="absolute -right-20 bottom-10 h-96 w-96 rounded-full bg-sky-400/10 blur-[130px]" />
        <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,.7)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.7)_1px,transparent_1px)] [background-size:44px_44px]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={reducedMotion ? {} : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            className="grid gap-8 border-b border-white/15 pb-10 lg:grid-cols-[1.2fr_.8fr] lg:items-end"
          >
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-amber-200">
                <Sparkles size={14} aria-hidden="true" />
                {text.eyebrow}
              </div>
              <h2 className="max-w-4xl text-4xl font-black leading-[0.95] tracking-[-0.04em] text-balance sm:text-5xl lg:text-7xl">
                {text.title}
              </h2>
            </div>
            <div className="lg:pb-1">
              <p className="max-w-2xl text-base leading-relaxed text-stone-300 sm:text-lg">{text.intro}</p>
              <div className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-white">
                <Layers3 size={17} className="text-amber-300" aria-hidden="true" />
                {text.count}
              </div>
            </div>
          </motion.div>

          <div className="mt-8 flex gap-2 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" aria-label={text.eyebrow}>
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm font-bold transition ${activeCategory === category ? 'border-white bg-white text-stone-950' : 'border-white/15 bg-white/[0.04] text-stone-300 hover:border-white/35 hover:text-white'}`}
                aria-pressed={activeCategory === category}
              >
                {text.filters[category]}
              </button>
            ))}
          </div>

          <motion.div layout className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {visibleTemplates.map((template, index) => {
              const detailCount = template.pages === 1 ? text.page : text.pages;
              const href = `${import.meta.env.BASE_URL}plantillas/${template.slug}/`;
              const style = { '--accent': template.accent } as CSSProperties;

              return (
                <motion.article
                  layout
                  key={template.slug}
                  initial={reducedMotion ? {} : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.2) }}
                  style={style}
                  className="group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#181614] shadow-[0_24px_70px_rgba(0,0,0,.24)] transition duration-500 hover:-translate-y-1 hover:border-white/25"
                >
                  <a href={href} target="_blank" rel="noopener noreferrer" className="block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-inset" aria-label={`${text.view}: ${template.title}`}>
                    <div className="relative aspect-[16/10] overflow-hidden bg-stone-900">
                      <img
                        src={`${import.meta.env.BASE_URL}${template.image}`}
                        alt={`${template.title} — ${template.description[lang]}`}
                        loading="lazy"
                        decoding="async"
                        width="960"
                        height="600"
                        className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.035]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#181614] via-transparent to-black/5" />
                      <div className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/40 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-md">
                        {text.filters[template.category]}
                      </div>
                      <div className="absolute bottom-4 right-4 grid h-11 w-11 place-items-center rounded-full bg-white text-stone-950 shadow-xl transition duration-300 group-hover:rotate-6 group-hover:scale-105">
                        <ArrowUpRight size={20} aria-hidden="true" />
                      </div>
                    </div>

                    <div className="relative p-5 sm:p-6">
                      <div className="mb-3 h-1 w-10 rounded-full bg-[var(--accent)] transition-all duration-500 group-hover:w-20" />
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="text-2xl font-black tracking-tight text-white">{template.title}</h3>
                        <span className="mt-1 shrink-0 text-xs font-semibold text-stone-500">{template.pages} {detailCount}</span>
                      </div>
                      <p className="mt-3 min-h-[3rem] text-sm leading-relaxed text-stone-300 sm:text-base">{template.description[lang]}</p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {template.details[lang].map((detail) => (
                          <span key={detail} className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-semibold text-stone-300">
                            {detail}
                          </span>
                        ))}
                      </div>
                      <div className="mt-6 flex items-center gap-2 text-sm font-black text-white">
                        {text.view}
                        <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                      </div>
                    </div>
                  </a>
                </motion.article>
              );
            })}
          </motion.div>

          <p className="mx-auto mt-10 max-w-3xl text-center text-sm leading-relaxed text-stone-400">{text.note}</p>
        </div>
      </div>
    </section>
  );
};
