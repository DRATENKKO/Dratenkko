export type SupportedLanguage = 'es' | 'en' | 'pt' | 'it';

export type SiteTemplateId =
  | 'barberia'
  | 'botilleria'
  | 'catalogo'
  | 'gastronomia'
  | 'mudanzas'
  | 'panaderiaPasteleria'
  | 'panaderia'
  | 'pasteleria'
  | 'salud'
  | 'servicios'
  | 'turismo';

type LocalizedString = Readonly<Record<SupportedLanguage, string>>;
type LocalizedList = Readonly<Record<SupportedLanguage, readonly string[]>>;

export interface SiteTemplate {
  id: SiteTemplateId;
  name: string;
  shortName: string;
  description: string;
  emoji: string;
  sections: string[];
  defaultColors: [string, string, string];
}

export interface SiteTemplateText {
  name: string;
  shortName: string;
  description: string;
  sections: string[];
}

export interface GenerateWebsiteInput {
  businessName: string;
  logoText: string;
  logoDataUrl?: string;
  templateId: SiteTemplateId;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  businessDetails: string;
  templateName?: string;
  templateDescription?: string;
  templateSections?: string[];
  apiKey?: string;
  language?: string;
}

export interface GeneratedWebsite {
  html: string;
  source: 'minimax' | 'local';
  note: string;
  quality: 'ok' | 'warning' | 'fallback';
  templateApplied: boolean;
}

export interface ColorSuggestion {
  secondaryColor: string;
  accentColor: string;
  heroColor: string;
  servicesColor: string;
  ctaColor: string;
  reason: string;
}

const htmlLanguage: Record<SupportedLanguage, string> = {
  es: 'es-CL',
  en: 'en',
  pt: 'pt-BR',
  it: 'it',
};

const languageName: Record<SupportedLanguage, string> = {
  es: 'Spanish',
  en: 'English',
  pt: 'Portuguese',
  it: 'Italian',
};

const configuredChatApiUrl = (import.meta.env.VITE_CHAT_API_URL || '').trim();
const explicitPortfolioApiUrl = (import.meta.env.VITE_PORTFOLIO_API_URL || '').trim();
const apiBase = (explicitPortfolioApiUrl || configuredChatApiUrl.replace(/\/api\/chat\/?$/, '')).replace(/\/$/, '');
const generateSiteApiUrl = `${apiBase || ''}/api/generate-site`;

export function normalizeLanguage(language?: string): SupportedLanguage {
  return language === 'en' || language === 'pt' || language === 'it' ? language : 'es';
}

function read(value: LocalizedString, language: SupportedLanguage) {
  return value[language] || value.es;
}

function readList(value: LocalizedList, language: SupportedLanguage) {
  return [...(value[language] || value.es)];
}

const siteTemplateText: Record<SiteTemplateId, {
  name: LocalizedString;
  shortName: LocalizedString;
  description: LocalizedString;
  sections: LocalizedList;
}> = {
  barberia: {
    name: { es: 'Barbería / Estética', en: 'Barbershop / Beauty', pt: 'Barbearia / Estética', it: 'Barberia / Estetica' },
    shortName: { es: 'Barbería', en: 'Barbershop', pt: 'Barbearia', it: 'Barberia' },
    description: {
      es: 'Reservas, servicios, equipo y galería cálida.',
      en: 'Bookings, services, team and a warm gallery.',
      pt: 'Reservas, serviços, equipe e galeria acolhedora.',
      it: 'Prenotazioni, servizi, team e galleria curata.',
    },
    sections: {
      es: ['Hero', 'Servicios', 'Equipo', 'Reserva'],
      en: ['Hero', 'Services', 'Team', 'Booking'],
      pt: ['Hero', 'Serviços', 'Equipe', 'Reserva'],
      it: ['Hero', 'Servizi', 'Team', 'Prenotazione'],
    },
  },
  botilleria: {
    name: { es: 'Botillería express', en: 'Liquor store express', pt: 'Adega express', it: 'Negozio bevande express' },
    shortName: { es: 'Botillería', en: 'Liquor store', pt: 'Adega', it: 'Bevande' },
    description: {
      es: 'Delivery, categorías rápidas y compra por WhatsApp.',
      en: 'Delivery, quick categories and WhatsApp ordering.',
      pt: 'Delivery, categorias rápidas e pedidos por WhatsApp.',
      it: 'Consegna, categorie rapide e ordini via WhatsApp.',
    },
    sections: {
      es: ['Hero', 'Categorías', 'Despacho', 'Pedido'],
      en: ['Hero', 'Categories', 'Delivery', 'Order'],
      pt: ['Hero', 'Categorias', 'Entrega', 'Pedido'],
      it: ['Hero', 'Categorie', 'Consegna', 'Ordine'],
    },
  },
  catalogo: {
    name: { es: 'Catálogo de productos', en: 'Product catalog', pt: 'Catálogo de produtos', it: 'Catalogo prodotti' },
    shortName: { es: 'Catálogo', en: 'Catalog', pt: 'Catálogo', it: 'Catalogo' },
    description: {
      es: 'Vitrina liviana con productos y consulta de stock.',
      en: 'A light showcase with products and stock requests.',
      pt: 'Vitrine leve com produtos e consulta de estoque.',
      it: 'Vetrina leggera con prodotti e richiesta disponibilità.',
    },
    sections: {
      es: ['Hero', 'Productos', 'Cómo comprar', 'Contacto'],
      en: ['Hero', 'Products', 'How to buy', 'Contact'],
      pt: ['Hero', 'Produtos', 'Como comprar', 'Contato'],
      it: ['Hero', 'Prodotti', 'Come acquistare', 'Contatto'],
    },
  },
  gastronomia: {
    name: { es: 'Restaurante local', en: 'Local restaurant', pt: 'Restaurante local', it: 'Ristorante locale' },
    shortName: { es: 'Restaurante', en: 'Restaurant', pt: 'Restaurante', it: 'Ristorante' },
    description: {
      es: 'Carta, platos destacados y reserva de mesa.',
      en: 'Menu, featured dishes and table booking.',
      pt: 'Cardápio, pratos destacados e reserva de mesa.',
      it: 'Menu, piatti in evidenza e prenotazione tavolo.',
    },
    sections: {
      es: ['Hero', 'Carta', 'Ambiente', 'Reserva'],
      en: ['Hero', 'Menu', 'Atmosphere', 'Booking'],
      pt: ['Hero', 'Cardápio', 'Ambiente', 'Reserva'],
      it: ['Hero', 'Menu', 'Ambiente', 'Prenotazione'],
    },
  },
  mudanzas: {
    name: { es: 'Mudanzas y fletes', en: 'Moving and freight', pt: 'Mudanças e fretes', it: 'Traslochi e trasporti' },
    shortName: { es: 'Fletes', en: 'Moving', pt: 'Fretes', it: 'Traslochi' },
    description: {
      es: 'Cotización clara, pasos y confianza.',
      en: 'Clear quotes, simple steps and trust.',
      pt: 'Orçamento claro, passos simples e confiança.',
      it: 'Preventivo chiaro, passaggi semplici e fiducia.',
    },
    sections: {
      es: ['Hero', 'Servicios', 'Proceso', 'Cotizar'],
      en: ['Hero', 'Services', 'Process', 'Quote'],
      pt: ['Hero', 'Serviços', 'Processo', 'Orçamento'],
      it: ['Hero', 'Servizi', 'Processo', 'Preventivo'],
    },
  },
  panaderiaPasteleria: {
    name: { es: 'Panadería + Pastelería', en: 'Bakery + Pastry shop', pt: 'Padaria + Confeitaria', it: 'Panificio + Pasticceria' },
    shortName: { es: 'Pan + Tortas', en: 'Bread + Cakes', pt: 'Pães + Bolos', it: 'Pane + Torte' },
    description: {
      es: 'Pan fresco, dulces y encargos.',
      en: 'Fresh bread, sweets and custom orders.',
      pt: 'Pães frescos, doces e encomendas.',
      it: 'Pane fresco, dolci e ordini personalizzati.',
    },
    sections: {
      es: ['Hero', 'Vitrina', 'Encargos', 'Horario'],
      en: ['Hero', 'Showcase', 'Orders', 'Hours'],
      pt: ['Hero', 'Vitrine', 'Encomendas', 'Horário'],
      it: ['Hero', 'Vetrina', 'Ordini', 'Orari'],
    },
  },
  panaderia: {
    name: { es: 'Panadería', en: 'Bakery', pt: 'Padaria', it: 'Panificio' },
    shortName: { es: 'Panadería', en: 'Bakery', pt: 'Padaria', it: 'Panificio' },
    description: {
      es: 'Pan del día, horarios y pedidos simples.',
      en: 'Daily bread, opening hours and simple orders.',
      pt: 'Pão do dia, horários e pedidos simples.',
      it: 'Pane del giorno, orari e ordini semplici.',
    },
    sections: {
      es: ['Hero', 'Variedades', 'Horario', 'Pedido'],
      en: ['Hero', 'Varieties', 'Hours', 'Order'],
      pt: ['Hero', 'Variedades', 'Horário', 'Pedido'],
      it: ['Hero', 'Varietà', 'Orari', 'Ordine'],
    },
  },
  pasteleria: {
    name: { es: 'Pastelería', en: 'Pastry shop', pt: 'Confeitaria', it: 'Pasticceria' },
    shortName: { es: 'Pastelería', en: 'Pastry', pt: 'Confeitaria', it: 'Pasticceria' },
    description: {
      es: 'Tortas a pedido, sabores y celebraciones.',
      en: 'Custom cakes, flavors and celebrations.',
      pt: 'Bolos sob encomenda, sabores e celebrações.',
      it: 'Torte su ordinazione, gusti e celebrazioni.',
    },
    sections: {
      es: ['Hero', 'Sabores', 'Encargos', 'Galería'],
      en: ['Hero', 'Flavors', 'Orders', 'Gallery'],
      pt: ['Hero', 'Sabores', 'Encomendas', 'Galeria'],
      it: ['Hero', 'Gusti', 'Ordini', 'Galleria'],
    },
  },
  salud: {
    name: { es: 'Salud / Farmacia', en: 'Health / Pharmacy', pt: 'Saúde / Farmácia', it: 'Salute / Farmacia' },
    shortName: { es: 'Salud', en: 'Health', pt: 'Saúde', it: 'Salute' },
    description: {
      es: 'Atención confiable, servicios y contacto rápido.',
      en: 'Trustworthy care, services and quick contact.',
      pt: 'Atendimento confiável, serviços e contato rápido.',
      it: 'Assistenza affidabile, servizi e contatto rapido.',
    },
    sections: {
      es: ['Hero', 'Servicios', 'Orientación', 'Contacto'],
      en: ['Hero', 'Services', 'Guidance', 'Contact'],
      pt: ['Hero', 'Serviços', 'Orientação', 'Contato'],
      it: ['Hero', 'Servizi', 'Orientamento', 'Contatto'],
    },
  },
  servicios: {
    name: { es: 'Servicios profesionales', en: 'Professional services', pt: 'Serviços profissionais', it: 'Servizi professionali' },
    shortName: { es: 'Servicios', en: 'Services', pt: 'Serviços', it: 'Servizi' },
    description: {
      es: 'Asesoría, proceso y agenda profesional.',
      en: 'Consulting, process and professional scheduling.',
      pt: 'Consultoria, processo e agenda profissional.',
      it: 'Consulenza, processo e agenda professionale.',
    },
    sections: {
      es: ['Hero', 'Servicios', 'Proceso', 'Agenda'],
      en: ['Hero', 'Services', 'Process', 'Schedule'],
      pt: ['Hero', 'Serviços', 'Processo', 'Agenda'],
      it: ['Hero', 'Servizi', 'Processo', 'Agenda'],
    },
  },
  turismo: {
    name: { es: 'Turismo / Cabañas', en: 'Tourism / Cabins', pt: 'Turismo / Cabanas', it: 'Turismo / Baite' },
    shortName: { es: 'Cabañas', en: 'Cabins', pt: 'Cabanas', it: 'Baite' },
    description: {
      es: 'Experiencia, fotos y reserva de fechas.',
      en: 'Experience, photos and date booking.',
      pt: 'Experiência, fotos e reserva de datas.',
      it: 'Esperienza, foto e prenotazione date.',
    },
    sections: {
      es: ['Hero', 'Experiencia', 'Cabañas', 'Reserva'],
      en: ['Hero', 'Experience', 'Cabins', 'Booking'],
      pt: ['Hero', 'Experiência', 'Cabanas', 'Reserva'],
      it: ['Hero', 'Esperienza', 'Baite', 'Prenotazione'],
    },
  },
};

const templateConfig: Array<Pick<SiteTemplate, 'id' | 'emoji' | 'defaultColors'>> = [
  { id: 'barberia', emoji: '✂️', defaultColors: ['#8b5a2b', '#fff7ed', '#111827'] },
  { id: 'botilleria', emoji: '🍻', defaultColors: ['#0f766e', '#ecfeff', '#10201d'] },
  { id: 'catalogo', emoji: '🔩', defaultColors: ['#2563eb', '#eff6ff', '#0f172a'] },
  { id: 'gastronomia', emoji: '🍽️', defaultColors: ['#b45309', '#fff7ed', '#23140b'] },
  { id: 'mudanzas', emoji: '🚚', defaultColors: ['#ea580c', '#fff7ed', '#1f1308'] },
  { id: 'panaderiaPasteleria', emoji: '🥖', defaultColors: ['#b45309', '#fffbeb', '#2b1708'] },
  { id: 'panaderia', emoji: '🥐', defaultColors: ['#92400e', '#fffbeb', '#261706'] },
  { id: 'pasteleria', emoji: '🎂', defaultColors: ['#be185d', '#fff7fb', '#2a0f1e'] },
  { id: 'salud', emoji: '💊', defaultColors: ['#0f766e', '#f0fdfa', '#0f1f1c'] },
  { id: 'servicios', emoji: '📊', defaultColors: ['#2563eb', '#eff6ff', '#0f172a'] },
  { id: 'turismo', emoji: '🏡', defaultColors: ['#15803d', '#f7fff8', '#102014'] },
];

export function getSiteTemplateText(templateId: SiteTemplateId, language?: string): SiteTemplateText {
  const current = normalizeLanguage(language);
  const labels = siteTemplateText[templateId] || siteTemplateText.barberia;

  return {
    name: read(labels.name, current),
    shortName: read(labels.shortName, current),
    description: read(labels.description, current),
    sections: readList(labels.sections, current),
  };
}

export const siteTemplates: SiteTemplate[] = templateConfig.map((template) => {
  const labels = getSiteTemplateText(template.id, 'es');
  return { ...template, ...labels };
});

function clamp(value: number) {
  return Math.max(0, Math.min(255, Math.round(value)));
}

function hexToRgb(hex: string) {
  const clean = hex.replace('#', '').trim();
  const full = clean.length === 3 ? clean.split('').map((part) => part + part).join('') : clean.padEnd(6, '0').slice(0, 6);
  return {
    r: parseInt(full.slice(0, 2), 16),
    g: parseInt(full.slice(2, 4), 16),
    b: parseInt(full.slice(4, 6), 16),
  };
}

function rgbToHex(r: number, g: number, b: number) {
  return `#${[r, g, b].map((value) => clamp(value).toString(16).padStart(2, '0')).join('')}`;
}

function mix(hex: string, target: '#ffffff' | '#000000', amount: number) {
  const base = hexToRgb(hex);
  const next = target === '#ffffff' ? { r: 255, g: 255, b: 255 } : { r: 0, g: 0, b: 0 };
  return rgbToHex(
    base.r + (next.r - base.r) * amount,
    base.g + (next.g - base.g) * amount,
    base.b + (next.b - base.b) * amount,
  );
}

function relativeLuminance(hex: string) {
  const { r, g, b } = hexToRgb(hex);
  const channel = (value: number) => {
    const normalized = value / 255;
    return normalized <= 0.03928 ? normalized / 12.92 : ((normalized + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

const templateColorGuidance: Record<SiteTemplateId, LocalizedString> = {
  barberia: {
    es: 'Para barbería conviene un fondo cálido, acento oscuro café o carbón y CTA con contraste fuerte.',
    en: 'A barbershop works best with a warm background, dark brown or charcoal accents and a high-contrast CTA.',
    pt: 'Para barbearia funciona bem um fundo quente, acento marrom ou carvão e CTA com contraste forte.',
    it: 'Per una barberia funzionano fondo caldo, accenti marrone o carbone e CTA con contrasto forte.',
  },
  botilleria: {
    es: 'Para botillería sirve un fondo fresco y limpio, acento oscuro verde/azul y botones visibles para pedido rápido.',
    en: 'A liquor store needs a fresh clean background, dark green or blue accents and visible quick-order buttons.',
    pt: 'Para adega, use fundo fresco e limpo, acento verde/azul escuro e botões visíveis para pedido rápido.',
    it: 'Per bevande, usa fondo fresco e pulito, accento verde/blu scuro e pulsanti visibili per ordini rapidi.',
  },
  catalogo: {
    es: 'Para catálogo conviene fondo claro, texto sobrio y tarjetas separadas para que el producto mande.',
    en: 'A catalog benefits from a light background, sober text and separated cards so products lead.',
    pt: 'Para catálogo, prefira fundo claro, texto sóbrio e cards separados para destacar os produtos.',
    it: 'Per un catalogo servono fondo chiaro, testo sobrio e schede separate per far parlare i prodotti.',
  },
  gastronomia: {
    es: 'Para gastronomía funcionan fondos cálidos, acentos tierra y contraste suave que abra el apetito sin cansar.',
    en: 'Food sites work well with warm backgrounds, earthy accents and soft contrast that feels appetizing.',
    pt: 'Para gastronomia, fundos quentes, tons terrosos e contraste suave deixam a página apetecível.',
    it: 'Per la gastronomia funzionano fondi caldi, toni terra e contrasto morbido che invoglia senza stancare.',
  },
  mudanzas: {
    es: 'Para mudanzas conviene alto contraste y naranja/azul como señal de acción y confianza.',
    en: 'Moving services need strong contrast and orange/blue signals for action and trust.',
    pt: 'Para mudanças, alto contraste e laranja/azul comunicam ação e confiança.',
    it: 'Per traslochi, alto contrasto e arancio/blu comunicano azione e fiducia.',
  },
  panaderiaPasteleria: {
    es: 'Para panadería y pastelería funcionan crema, miel y chocolate: cálido, familiar y apetitoso.',
    en: 'Bakery and pastry pages feel right with cream, honey and chocolate: warm, familiar and appetizing.',
    pt: 'Para padaria e confeitaria, creme, mel e chocolate trazem calor, família e apetite.',
    it: 'Per panificio e pasticceria, crema, miele e cioccolato danno calore, familiarità e appetito.',
  },
  panaderia: {
    es: 'Para panadería conviene crema claro, café oscuro y un acento tostado que recuerde producto fresco.',
    en: 'A bakery benefits from light cream, dark coffee and a toasted accent that suggests freshness.',
    pt: 'Para padaria, creme claro, café escuro e acento tostado remetem a produto fresco.',
    it: 'Per un panificio, crema chiaro, caffè scuro e accento tostato richiamano il prodotto fresco.',
  },
  pasteleria: {
    es: 'Para pastelería conviene un fondo pastel suave, texto oscuro y acentos elegantes.',
    en: 'A pastry shop works with a soft pastel background, dark text and elegant accents.',
    pt: 'Para confeitaria, fundo pastel suave, texto escuro e acentos elegantes funcionam bem.',
    it: 'Per una pasticceria, fondo pastello morbido, testo scuro e accenti eleganti funzionano bene.',
  },
  salud: {
    es: 'Para salud conviene fondo limpio, verde/teal suave y texto oscuro para confianza y legibilidad.',
    en: 'Health pages need a clean background, soft green or teal and dark text for trust and readability.',
    pt: 'Para saúde, fundo limpo, verde/teal suave e texto escuro passam confiança e legibilidade.',
    it: 'Per salute, fondo pulito, verde/teal morbido e testo scuro danno fiducia e leggibilità.',
  },
  servicios: {
    es: 'Para servicios profesionales funciona fondo neutro, acento corporativo y texto muy legible.',
    en: 'Professional services work with a neutral background, corporate accent and very readable text.',
    pt: 'Para serviços profissionais, fundo neutro, acento corporativo e texto legível funcionam melhor.',
    it: 'Per servizi professionali, fondo neutro, accento corporate e testo molto leggibile sono ideali.',
  },
  turismo: {
    es: 'Para turismo conviene fondo natural claro, verde profundo y acentos frescos asociados a descanso.',
    en: 'Tourism pages benefit from a natural light background, deep green and fresh restful accents.',
    pt: 'Para turismo, fundo natural claro, verde profundo e acentos frescos remetem a descanso.',
    it: 'Per turismo, fondo naturale chiaro, verde profondo e accenti freschi richiamano il relax.',
  },
};

const colorReasonSuffix: Record<SupportedLanguage, string> = {
  es: 'Usé el color principal como CTA, un fondo claro para descanso visual y un texto/acento oscurecido para contraste AA.',
  en: 'I used the main color for the CTA, a light background for visual rest and a darkened text/accent for AA contrast.',
  pt: 'Usei a cor principal no CTA, um fundo claro para descanso visual e texto/acento escurecido para contraste AA.',
  it: 'Ho usato il colore principale per la CTA, un fondo chiaro per riposo visivo e testo/accento scuro per contrasto AA.',
};

export function getColorSuggestions(templateId: SiteTemplateId, primaryColor: string, language?: string): ColorSuggestion {
  const current = normalizeLanguage(language);
  const isVeryLight = relativeLuminance(primaryColor) > 0.72;
  const safePrimary = isVeryLight ? mix(primaryColor, '#000000', 0.35) : primaryColor;
  const secondaryColor = mix(safePrimary, '#ffffff', 0.9);
  const accentColor = mix(safePrimary, '#000000', 0.72);
  return {
    secondaryColor,
    accentColor,
    heroColor: mix(safePrimary, '#ffffff', 0.84),
    servicesColor: '#ffffff',
    ctaColor: safePrimary,
    reason: `${read(templateColorGuidance[templateId], current)} ${colorReasonSuffix[current]}`,
  };
}

const templateCopy: Record<SiteTemplateId, Record<SupportedLanguage, { headline: string; sub: string; cta: string; items: string[] }>> = {
  barberia: {
    es: { headline: 'Agenda cortes y cuidado personal sin dar mil vueltas.', sub: 'Servicios claros, precios visibles y una reserva pensada para celular.', cta: 'Reservar hora', items: ['Corte a medida', 'Barba y perfilado', 'Color y cuidado'] },
    en: { headline: 'Book haircuts and grooming without friction.', sub: 'Clear services, visible prices and mobile-first booking.', cta: 'Book a time', items: ['Tailored cuts', 'Beard shaping', 'Color and care'] },
    pt: { headline: 'Agende cortes e cuidados pessoais sem complicação.', sub: 'Serviços claros, preços visíveis e reserva pensada para celular.', cta: 'Reservar horário', items: ['Corte sob medida', 'Barba e acabamento', 'Cor e cuidado'] },
    it: { headline: 'Prenota tagli e cura personale senza giri inutili.', sub: 'Servizi chiari, prezzi visibili e prenotazione pensata per mobile.', cta: 'Prenota ora', items: ['Taglio su misura', 'Barba e rifinitura', 'Colore e cura'] },
  },
  botilleria: {
    es: { headline: 'Pide lo que falta para la junta en pocos minutos.', sub: 'Categorías rápidas, despacho cercano y compra responsable.', cta: 'Hacer pedido', items: ['Cervezas frías', 'Vinos y destilados', 'Hielo y snacks'] },
    en: { headline: 'Order what the gathering needs in minutes.', sub: 'Quick categories, nearby delivery and responsible purchasing.', cta: 'Place order', items: ['Cold beers', 'Wine and spirits', 'Ice and snacks'] },
    pt: { headline: 'Peça o que falta para o encontro em poucos minutos.', sub: 'Categorias rápidas, entrega próxima e compra responsável.', cta: 'Fazer pedido', items: ['Cervejas geladas', 'Vinhos e destilados', 'Gelo e snacks'] },
    it: { headline: 'Ordina ciò che manca alla serata in pochi minuti.', sub: 'Categorie rapide, consegna vicina e acquisto responsabile.', cta: 'Fai ordine', items: ['Birre fredde', 'Vini e distillati', 'Ghiaccio e snack'] },
  },
  catalogo: {
    es: { headline: 'Un catálogo simple para vender sin una tienda pesada.', sub: 'Productos ordenados, consulta de stock y fichas fáciles de leer.', cta: 'Ver productos', items: ['Repuestos', 'Herramientas', 'Despacho'] },
    en: { headline: 'A simple catalog to sell without a heavy store.', sub: 'Organized products, stock requests and easy-to-read cards.', cta: 'View products', items: ['Parts', 'Tools', 'Delivery'] },
    pt: { headline: 'Um catálogo simples para vender sem loja pesada.', sub: 'Produtos organizados, consulta de estoque e fichas fáceis de ler.', cta: 'Ver produtos', items: ['Peças', 'Ferramentas', 'Entrega'] },
    it: { headline: 'Un catalogo semplice per vendere senza uno shop pesante.', sub: 'Prodotti ordinati, richiesta disponibilità e schede facili da leggere.', cta: 'Vedi prodotti', items: ['Ricambi', 'Strumenti', 'Consegna'] },
  },
  gastronomia: {
    es: { headline: 'Carta rica, ambiente cercano y reserva simple.', sub: 'Platos claros, fotos cálidas y una experiencia que abre el apetito.', cta: 'Reservar mesa', items: ['Platos de casa', 'Para compartir', 'Menú semanal'] },
    en: { headline: 'A tasty menu, warm atmosphere and simple booking.', sub: 'Clear dishes, warm photos and an experience that builds appetite.', cta: 'Book a table', items: ['House dishes', 'To share', 'Weekly menu'] },
    pt: { headline: 'Cardápio gostoso, ambiente próximo e reserva simples.', sub: 'Pratos claros, fotos acolhedoras e uma experiência que abre o apetite.', cta: 'Reservar mesa', items: ['Pratos da casa', 'Para compartilhar', 'Menu semanal'] },
    it: { headline: 'Menu invitante, ambiente vicino e prenotazione semplice.', sub: 'Piatti chiari, foto calde e un’esperienza che apre l’appetito.', cta: 'Prenota tavolo', items: ['Piatti della casa', 'Da condividere', 'Menu settimanale'] },
  },
  mudanzas: {
    es: { headline: 'Fletes y mudanzas con cotización clara.', sub: 'Menos estrés, más confianza y pasos simples de principio a fin.', cta: 'Cotizar flete', items: ['Fletes chicos', 'Mudanzas completas', 'Carga protegida'] },
    en: { headline: 'Moving and freight with clear quotes.', sub: 'Less stress, more trust and simple steps from start to finish.', cta: 'Request quote', items: ['Small freight', 'Full moves', 'Protected cargo'] },
    pt: { headline: 'Fretes e mudanças com orçamento claro.', sub: 'Menos estresse, mais confiança e passos simples do começo ao fim.', cta: 'Solicitar orçamento', items: ['Fretes pequenos', 'Mudanças completas', 'Carga protegida'] },
    it: { headline: 'Traslochi e trasporti con preventivo chiaro.', sub: 'Meno stress, più fiducia e passaggi semplici dall’inizio alla fine.', cta: 'Richiedi preventivo', items: ['Trasporti piccoli', 'Traslochi completi', 'Carico protetto'] },
  },
  panaderiaPasteleria: {
    es: { headline: 'Pan fresco y tortas lindas en una sola vitrina.', sub: 'Productos del día, encargos y horarios visibles.', cta: 'Hacer encargo', items: ['Pan del día', 'Tortas a pedido', 'Dulces y café'] },
    en: { headline: 'Fresh bread and beautiful cakes in one showcase.', sub: 'Daily products, custom orders and visible hours.', cta: 'Place an order', items: ['Daily bread', 'Custom cakes', 'Sweets and coffee'] },
    pt: { headline: 'Pão fresco e bolos bonitos em uma só vitrine.', sub: 'Produtos do dia, encomendas e horários visíveis.', cta: 'Fazer encomenda', items: ['Pão do dia', 'Bolos sob encomenda', 'Doces e café'] },
    it: { headline: 'Pane fresco e torte belle in una sola vetrina.', sub: 'Prodotti del giorno, ordini e orari ben visibili.', cta: 'Fai un ordine', items: ['Pane del giorno', 'Torte su ordine', 'Dolci e caffè'] },
  },
  panaderia: {
    es: { headline: 'El pan de todos los días, mostrado como corresponde.', sub: 'Horario, variedades y pedido rápido para clientes de barrio.', cta: 'Pedir pan', items: ['Pan fresco', 'Acompañamientos', 'Pedidos rápidos'] },
    en: { headline: 'Everyday bread, presented the way it deserves.', sub: 'Hours, varieties and quick orders for neighborhood customers.', cta: 'Order bread', items: ['Fresh bread', 'Sides', 'Quick orders'] },
    pt: { headline: 'O pão de todo dia, apresentado como merece.', sub: 'Horário, variedades e pedidos rápidos para clientes do bairro.', cta: 'Pedir pão', items: ['Pão fresco', 'Acompanhamentos', 'Pedidos rápidos'] },
    it: { headline: 'Il pane di ogni giorno, presentato come merita.', sub: 'Orari, varietà e ordini rapidi per clienti del quartiere.', cta: 'Ordina pane', items: ['Pane fresco', 'Accompagnamenti', 'Ordini rapidi'] },
  },
  pasteleria: {
    es: { headline: 'Tortas bonitas, ricas y fáciles de encargar.', sub: 'Sabores, tamaños y celebraciones presentados sin saturar.', cta: 'Encargar torta', items: ['Tortas a pedido', 'Mini dulces', 'Celebraciones'] },
    en: { headline: 'Beautiful, delicious cakes that are easy to order.', sub: 'Flavors, sizes and celebrations presented without clutter.', cta: 'Order a cake', items: ['Custom cakes', 'Mini sweets', 'Celebrations'] },
    pt: { headline: 'Bolos bonitos, gostosos e fáceis de encomendar.', sub: 'Sabores, tamanhos e celebrações apresentados sem excesso.', cta: 'Encomendar bolo', items: ['Bolos sob encomenda', 'Mini doces', 'Celebrações'] },
    it: { headline: 'Torte belle, buone e facili da ordinare.', sub: 'Gusti, formati e celebrazioni presentati senza saturare.', cta: 'Ordina torta', items: ['Torte su ordine', 'Mini dolci', 'Celebrazioni'] },
  },
  salud: {
    es: { headline: 'Atención de salud clara y cercana.', sub: 'Servicios ordenados, contacto rápido y lenguaje responsable.', cta: 'Consultar ahora', items: ['Productos de salud', 'Gestión y orientación', 'Atención cercana'] },
    en: { headline: 'Clear and approachable health support.', sub: 'Organized services, quick contact and responsible language.', cta: 'Ask now', items: ['Health products', 'Guidance and support', 'Close attention'] },
    pt: { headline: 'Atendimento de saúde claro e próximo.', sub: 'Serviços organizados, contato rápido e linguagem responsável.', cta: 'Consultar agora', items: ['Produtos de saúde', 'Gestão e orientação', 'Atendimento próximo'] },
    it: { headline: 'Assistenza sanitaria chiara e vicina.', sub: 'Servizi ordinati, contatto rapido e linguaggio responsabile.', cta: 'Chiedi ora', items: ['Prodotti salute', 'Gestione e orientamento', 'Assistenza vicina'] },
  },
  servicios: {
    es: { headline: 'Servicios profesionales que se entienden rápido.', sub: 'Confianza, proceso claro y agenda sin tecnicismos.', cta: 'Agendar llamada', items: ['Asesoría mensual', 'Gestión documental', 'Seguimiento'] },
    en: { headline: 'Professional services that are easy to understand.', sub: 'Trust, clear process and scheduling without jargon.', cta: 'Schedule a call', items: ['Monthly consulting', 'Document management', 'Follow-up'] },
    pt: { headline: 'Serviços profissionais fáceis de entender.', sub: 'Confiança, processo claro e agenda sem tecnicismos.', cta: 'Agendar chamada', items: ['Consultoria mensal', 'Gestão documental', 'Acompanhamento'] },
    it: { headline: 'Servizi professionali che si capiscono subito.', sub: 'Fiducia, processo chiaro e agenda senza tecnicismi.', cta: 'Prenota chiamata', items: ['Consulenza mensile', 'Gestione documenti', 'Follow-up'] },
  },
  turismo: {
    es: { headline: 'Escapadas simples de reservar desde la primera foto.', sub: 'Experiencia, comodidades y disponibilidad en pocos pasos.', cta: 'Consultar fechas', items: ['Cabañas equipadas', 'Naturaleza cerca', 'Reserva simple'] },
    en: { headline: 'Getaways that feel easy to book from the first photo.', sub: 'Experience, amenities and availability in a few steps.', cta: 'Ask dates', items: ['Equipped cabins', 'Nature nearby', 'Simple booking'] },
    pt: { headline: 'Escapadas simples de reservar desde a primeira foto.', sub: 'Experiência, comodidades e disponibilidade em poucos passos.', cta: 'Consultar datas', items: ['Cabanas equipadas', 'Natureza por perto', 'Reserva simples'] },
    it: { headline: 'Fughe facili da prenotare già dalla prima foto.', sub: 'Esperienza, comodità e disponibilità in pochi passaggi.', cta: 'Chiedi date', items: ['Baite attrezzate', 'Natura vicina', 'Prenotazione semplice'] },
  },
};

const generatedCopy: Record<SupportedLanguage, {
  businessFallback: string;
  detailsFallback: string;
  services: string;
  contact: string;
  viewServices: string;
  cardText: string;
  footerSuffix: string;
  noApi: string;
  localBackup: string;
  success: string;
  warning: string;
  templateMismatch: string;
  localFailure: string;
  invalidHtml: string;
  emptyText: string;
  fallbackPrefix: string;
}> = {
  es: {
    businessFallback: 'Tu negocio',
    detailsFallback: 'Atención cercana, precios claros y contacto directo por WhatsApp.',
    services: 'Servicios',
    contact: 'Contacto',
    viewServices: 'Ver servicios',
    cardText: 'Bloque simple, amigable y listo para adaptar a contenido real.',
    footerSuffix: 'Lista para copiar, editar y publicar.',
    noApi: 'No se ingresó API key de MiniMax. Generé una versión local editable.',
    localBackup: 'Dejé una versión local editable como respaldo.',
    success: 'Generado correctamente con MiniMax y con la plantilla seleccionada.',
    warning: 'MiniMax respondió, pero su contenido necesitó ajustes automáticos. Revisa la vista previa antes de publicar.',
    templateMismatch: 'MiniMax generó contenido, pero no pude confirmar que respetara la plantilla seleccionada. Revisa la vista previa.',
    localFailure: 'MiniMax falló o no respondió correctamente. Se usó una versión local editable que sí conserva la plantilla elegida.',
    invalidHtml: 'La IA no devolvió un documento HTML válido.',
    emptyText: 'MiniMax no devolvió texto utilizable.',
    fallbackPrefix: 'No pude completar la llamada a MiniMax',
  },
  en: {
    businessFallback: 'Your business',
    detailsFallback: 'Close service, clear pricing and direct WhatsApp contact.',
    services: 'Services',
    contact: 'Contact',
    viewServices: 'View services',
    cardText: 'A simple, friendly block ready to adapt to real content.',
    footerSuffix: 'Ready to copy, edit and publish.',
    noApi: 'No MiniMax API key was entered. I generated an editable local version.',
    localBackup: 'I kept an editable local version as a backup.',
    success: 'Generated correctly with MiniMax using the selected template.',
    warning: 'MiniMax responded, but its content needed automatic adjustments. Check the preview before publishing.',
    templateMismatch: 'MiniMax generated content, but I could not confirm that it followed the selected template. Check the preview.',
    localFailure: 'MiniMax failed or did not respond correctly. An editable local version that keeps the selected template was used.',
    invalidHtml: 'The AI did not return a valid HTML document.',
    emptyText: 'MiniMax did not return usable text.',
    fallbackPrefix: 'I could not complete the MiniMax request',
  },
  pt: {
    businessFallback: 'Seu negócio',
    detailsFallback: 'Atendimento próximo, preços claros e contato direto por WhatsApp.',
    services: 'Serviços',
    contact: 'Contato',
    viewServices: 'Ver serviços',
    cardText: 'Bloco simples, amigável e pronto para adaptar a conteúdo real.',
    footerSuffix: 'Pronta para copiar, editar e publicar.',
    noApi: 'Nenhuma API key da MiniMax foi informada. Gerei uma versão local editável.',
    localBackup: 'Deixei uma versão local editável como respaldo.',
    success: 'Gerado corretamente com a MiniMax e com o template selecionado.',
    warning: 'A MiniMax respondeu, mas o conteúdo precisou de ajustes automáticos. Revise a prévia antes de publicar.',
    templateMismatch: 'A MiniMax gerou conteúdo, mas não foi possível confirmar o uso do template selecionado. Revise a prévia.',
    localFailure: 'A MiniMax falhou ou não respondeu corretamente. Foi usada uma versão local editável que mantém o template escolhido.',
    invalidHtml: 'A IA não devolveu um documento HTML válido.',
    emptyText: 'MiniMax não devolveu texto utilizável.',
    fallbackPrefix: 'Não consegui completar a chamada à MiniMax',
  },
  it: {
    businessFallback: 'La tua attività',
    detailsFallback: 'Servizio vicino, prezzi chiari e contatto diretto via WhatsApp.',
    services: 'Servizi',
    contact: 'Contatto',
    viewServices: 'Vedi servizi',
    cardText: 'Blocco semplice, amichevole e pronto da adattare a contenuti reali.',
    footerSuffix: 'Pronta da copiare, modificare e pubblicare.',
    noApi: 'Non è stata inserita una API key MiniMax. Ho generato una versione locale modificabile.',
    localBackup: 'Ho lasciato una versione locale modificabile come backup.',
    success: 'Generato correttamente con MiniMax usando il template selezionato.',
    warning: 'MiniMax ha risposto, ma il contenuto ha richiesto correzioni automatiche. Controlla l’anteprima prima di pubblicare.',
    templateMismatch: 'MiniMax ha generato contenuto, ma non ho potuto confermare il rispetto del template selezionato. Controlla l’anteprima.',
    localFailure: 'MiniMax non ha risposto correttamente. È stata usata una versione locale modificabile che conserva il template scelto.',
    invalidHtml: 'L’IA non ha restituito un documento HTML valido.',
    emptyText: 'MiniMax non ha restituito testo utilizzabile.',
    fallbackPrefix: 'Non sono riuscito a completare la chiamata a MiniMax',
  },
};

function escapeHtml(value: string) {
  return value.replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#039;', '"': '&quot;' }[char] || char));
}

export function buildLocalWebsite(input: GenerateWebsiteInput): string {
  const current = normalizeLanguage(input.language);
  const labels = generatedCopy[current];
  const template = siteTemplates.find((item) => item.id === input.templateId) || siteTemplates[0];
  const templateLabels = getSiteTemplateText(template.id, current);
  const copy = templateCopy[template.id][current];
  const name = escapeHtml(input.businessName || labels.businessFallback);
  const logo = escapeHtml(input.logoText || name.slice(0, 2).toUpperCase());
  const logoImage = input.logoDataUrl && /^data:image\/(png|jpeg|webp);base64,/i.test(input.logoDataUrl)
    ? `<img src="${input.logoDataUrl}" alt="Logo de ${name}" />`
    : logo;
  const details = escapeHtml(input.businessDetails || labels.detailsFallback);

  return `<!doctype html>
<html lang="${htmlLanguage[current]}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${name}</title>
  <style>
    :root{--primary:${input.primaryColor};--soft:${input.secondaryColor};--ink:${input.accentColor};font-family:Inter,system-ui,-apple-system,Segoe UI,sans-serif;color:var(--ink);background:var(--soft)}
    *{box-sizing:border-box} body{margin:0;background:linear-gradient(180deg,var(--soft),#fff 55%);color:var(--ink)} a{color:inherit} .wrap{width:min(1120px,calc(100% - 32px));margin:auto}
    header{display:flex;align-items:center;justify-content:space-between;padding:22px 0}.brand{display:flex;align-items:center;gap:12px;font-weight:900}.logo{width:46px;height:46px;border-radius:16px;background:var(--primary);color:white;display:grid;place-items:center;overflow:hidden;box-shadow:0 16px 40px color-mix(in srgb,var(--primary),transparent 72%)}.logo img{width:100%;height:100%;object-fit:contain;background:white;padding:4px}
    nav{display:flex;gap:18px;color:color-mix(in srgb,var(--ink),white 30%);font-size:14px}.hero{display:grid;grid-template-columns:1.08fr .92fr;gap:42px;align-items:center;padding:74px 0}.pill{display:inline-flex;border-radius:999px;background:white;padding:9px 13px;font-size:13px;font-weight:800;color:var(--primary);box-shadow:0 8px 30px rgba(0,0,0,.06)}
    h1{font-size:clamp(42px,7vw,78px);line-height:.96;letter-spacing:-.04em;margin:18px 0 18px}.lead{font-size:clamp(17px,2vw,21px);line-height:1.65;color:color-mix(in srgb,var(--ink),white 25%);max-width:660px}.actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}.btn{border-radius:999px;padding:14px 18px;text-decoration:none;font-weight:900}.primary{background:var(--primary);color:white}.secondary{background:white;box-shadow:inset 0 0 0 1px rgba(0,0,0,.1)}
    .visual{min-height:420px;border-radius:34px;background:radial-gradient(circle at 25% 20%,white,transparent 28%),linear-gradient(135deg,var(--primary),color-mix(in srgb,var(--primary),#000 28%));padding:22px;display:flex;align-items:end;box-shadow:0 30px 90px rgba(0,0,0,.16)}.visual-card{background:rgba(255,255,255,.92);border-radius:26px;padding:22px;width:100%;backdrop-filter:blur(12px)}
    .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;padding:34px 0 78px}.card{background:white;border-radius:26px;padding:24px;box-shadow:0 12px 40px rgba(0,0,0,.06);border:1px solid rgba(0,0,0,.06)}.card span{font-size:28px}.card h3{font-size:22px;margin:14px 0 8px;letter-spacing:-.02em}.card p{line-height:1.6;color:color-mix(in srgb,var(--ink),white 35%)}
    footer{padding:32px 0;color:color-mix(in srgb,var(--ink),white 36%);border-top:1px solid rgba(0,0,0,.08)}
    @media(max-width:820px){nav{display:none}.hero{grid-template-columns:1fr;padding:42px 0}.visual{min-height:300px}.grid{grid-template-columns:1fr}.actions{flex-direction:column}.btn{text-align:center}}
  </style>
</head>
<body data-template-id="${template.id}">
  <header class="wrap"><div class="brand"><div class="logo">${logoImage}</div>${name}</div><nav><a href="#servicios">${labels.services}</a><a href="#contacto">${labels.contact}</a></nav></header>
  <main class="wrap"><section class="hero"><div><span class="pill">${template.emoji} ${escapeHtml(templateLabels.name)}</span><h1>${escapeHtml(copy.headline)}</h1><p class="lead">${escapeHtml(copy.sub)} ${details}</p><div class="actions"><a class="btn primary" href="#contacto">${escapeHtml(copy.cta)}</a><a class="btn secondary" href="#servicios">${labels.viewServices}</a></div></div><div class="visual"><div class="visual-card"><strong>${logo}</strong><h2>${name}</h2><p>${details}</p></div></div></section><section id="servicios" class="grid">${copy.items.map((item, index) => `<article class="card"><span>${['✨', '📌', '💬'][index]}</span><h3>${escapeHtml(item)}</h3><p>${labels.cardText}</p></article>`).join('')}</section></main>
  <footer id="contacto"><div class="wrap">${name}. ${labels.footerSuffix}</div></footer>
</body>
</html>`;
}

function extractHtml(raw: string, language: SupportedLanguage) {
  const fenced = raw.match(/```html\s*([\s\S]*?)```/i) || raw.match(/```\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1] : raw;
  const docStart = candidate.toLowerCase().indexOf('<!doctype html');
  const html = docStart >= 0 ? candidate.slice(docStart).trim() : (() => {
    const htmlStart = candidate.toLowerCase().indexOf('<html');
    if (htmlStart >= 0) return '<!doctype html>\n' + candidate.slice(htmlStart).trim();
    return '';
  })();
  if (html) {
    return html
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/\son\w+="[^"]*"/gi, '')
      .replace(/\son\w+='[^']*'/gi, '')
      .trim();
  }
  const htmlStart = candidate.toLowerCase().indexOf('<html');
  if (htmlStart >= 0) return '<!doctype html>\n' + candidate.slice(htmlStart).trim();
  throw new Error(generatedCopy[language].invalidHtml);
}

function buildPrompt(input: GenerateWebsiteInput, templateName: string, colorReason: string, language: SupportedLanguage) {
  return `Create one complete landing page in HTML, CSS and minimal JavaScript. Reply only with HTML.
Language for all visible copy: ${languageName[language]}.
Business: ${input.businessName}
Brand/logo text: ${input.logoText}
Page type: ${templateName}
Template id: ${input.templateId}. The body element must include data-template-id="${input.templateId}".
Colors: primary ${input.primaryColor}, soft background/accent ${input.secondaryColor}, text/dark accent ${input.accentColor}
Color guidance: ${colorReason}
Business details: ${input.businessDetails}
Style: simple, human, professional, responsive for mobile/tablet/desktop. Avoid generic AI-looking copy. Use mostly white space, compact rounded cards, pill buttons, clear sections and good contrast. No external libraries. Include hero, services, process and final CTA.`;
}

export async function generateWebsiteWithMiniMax(input: GenerateWebsiteInput): Promise<GeneratedWebsite> {
  const current = normalizeLanguage(input.language);
  const localHtml = buildLocalWebsite(input);
  const labels = generatedCopy[current];
  const template = siteTemplates.find((item) => item.id === input.templateId) || siteTemplates[0];
  const templateLabels = getSiteTemplateText(template.id, current);

  try {
    const response = await fetch(generateSiteApiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(35_000),
      body: JSON.stringify({
        businessName: input.businessName,
        logoText: input.logoText,
        logoDataUrl: input.logoDataUrl || '',
        templateId: input.templateId,
        templateName: input.templateName || templateLabels.name,
        templateDescription: input.templateDescription || templateLabels.description,
        templateSections: input.templateSections || templateLabels.sections,
        palette: {
          primary: input.primaryColor,
          secondary: input.secondaryColor,
          accent: input.accentColor,
        },
        brief: input.businessDetails,
        language: current,
      }),
    });

    if (!response.ok) throw new Error(`Generator responded ${response.status}`);
    const data = await response.json() as { html?: unknown; source?: unknown; quality?: unknown; templateApplied?: unknown };
    if (typeof data.html !== 'string' || !data.html.includes('<html')) throw new Error(labels.emptyText);
    const html = extractHtml(data.html, current);
    const source = data.source === 'minimax' ? 'minimax' : 'local';
    const templateApplied = (html.includes(`data-template-id="${input.templateId}"`) || html.includes(`data-template-id='${input.templateId}'`)) && data.templateApplied !== false;
    const quality = source === 'local' ? 'fallback' : data.quality === 'warning' ? 'warning' : 'ok';
    const note = !templateApplied ? labels.templateMismatch : source === 'local' ? labels.localFailure : quality === 'warning' ? labels.warning : labels.success;
    return { html, source, note, quality, templateApplied };
  } catch (error) {
    const apiKey = (input.apiKey || '').trim();
    if (apiKey) {
      try {
        const colorReason = getColorSuggestions(input.templateId, input.primaryColor, current).reason;
        const prompt = buildPrompt(input, templateLabels.name, colorReason, current);
        const response = await fetch('https://api.minimax.chat/v1/text/chatcompletion_v2', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model: 'MiniMax-M3',
            messages: [{ sender_type: 'USER', text: prompt }],
            temperature: 0.45,
            tokens_to_generate: 3600,
          }),
        });

        if (!response.ok) throw new Error(`MiniMax responded ${response.status}`);
        const data = await response.json();
        const raw = data?.reply || data?.choices?.[0]?.message?.content || data?.choices?.[0]?.text || data?.output_text;
        if (!raw || typeof raw !== 'string') throw new Error(labels.emptyText);
        const html = extractHtml(raw, current);
        const templateApplied = html.includes(`data-template-id="${input.templateId}"`) || html.includes(`data-template-id='${input.templateId}'`);
        return { html, source: 'minimax', note: templateApplied ? labels.success : labels.templateMismatch, quality: templateApplied ? 'ok' : 'warning', templateApplied };
      } catch {
        return { html: localHtml, source: 'local', note: labels.localFailure, quality: 'fallback', templateApplied: true };
      }
    }

    const reason = error instanceof Error ? error.message : 'unknown error';
    return { html: localHtml, source: 'local', note: `${labels.localFailure} ${labels.fallbackPrefix}: ${reason}.`, quality: 'fallback', templateApplied: true };
  }
}
