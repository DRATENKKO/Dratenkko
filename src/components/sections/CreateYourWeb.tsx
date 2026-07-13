import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Download,
  Eye,
  FileText,
  Globe2,
  LayoutTemplate,
  Link2,
  MessageCircle,
  Palette,
  Sparkles,
  Trash2,
  Upload,
  Wand2,
} from 'lucide-react';
import {
  buildLocalWebsite,
  generateWebsiteWithMiniMax,
  getColorSuggestions,
  getSiteTemplateText,
  normalizeLanguage,
  siteTemplates,
  SiteTemplateId,
  SupportedLanguage,
} from '../../lib/webGenerator';

const WHATSAPP_NUMBER = '56936396900';
const STORAGE_KEY = 'svb_created_pages';
const OWNER_KEY = 'svb_template_studio_owner';
const configuredApiUrl = (import.meta.env.VITE_PORTFOLIO_API_URL || import.meta.env.VITE_CHAT_API_URL || '').trim();
const templateSitesApiUrl = `${configuredApiUrl.replace(/\/api\/chat\/?$/, '').replace(/\/$/, '')}/api/template-sites`;

type LangCopy = Record<SupportedLanguage, string>;
type CreatedPage = {
  id: string;
  createdAt: string;
  updatedAt?: string;
  businessName: string;
  templateId?: SiteTemplateId;
  templateName: string;
  planName: string;
  estimate: string;
  palette: [string, string, string];
  brief: string;
  html: string;
  publicUrl?: string;
};

const templateImages: Record<SiteTemplateId, string> = {
  barberia: '/template-assets/barberia.webp',
  botilleria: '/template-assets/botilleria.webp',
  catalogo: '/template-assets/catalogo.webp',
  gastronomia: '/template-assets/gastronomia.webp',
  mudanzas: '/template-assets/mudanzas.webp',
  panaderiaPasteleria: '/template-assets/panaderia-pasteleria.webp',
  panaderia: '/template-assets/panaderia.webp',
  pasteleria: '/template-assets/pasteleria.webp',
  salud: '/template-assets/salud.webp',
  servicios: '/template-assets/servicios.webp',
  turismo: '/template-assets/turismo.webp',
};

const copy = {
  eyebrow: { es: 'SVB Studio desbloqueado', en: 'SVB Studio unlocked', pt: 'SVB Studio desbloqueado', it: 'SVB Studio sbloccato' },
  title: {
    es: 'Genera demos reales para vender páginas en minutos.',
    en: 'Generate real demos to sell websites in minutes.',
    pt: 'Gere demos reais para vender sites em minutos.',
    it: 'Genera demo reali per vendere siti in pochi minuti.',
  },
  text: {
    es: 'Elige una plantilla, escribe el brief del cliente y MiniMax adapta una landing completa con estilo comercial. Luego puedes abrirla, descargarla y guardarla como página creada.',
    en: 'Pick a template, write the client brief and MiniMax adapts a complete commercial landing. Then you can open it, download it and save it as a created page.',
    pt: 'Escolha um modelo, escreva o brief do cliente e a MiniMax adapta uma landing comercial completa. Depois você pode abrir, baixar e salvar como página criada.',
    it: 'Scegli un modello, scrivi il brief del cliente e MiniMax adatta una landing commerciale completa. Poi puoi aprirla, scaricarla e salvarla come pagina creata.',
  },
  builder: { es: 'Constructor de propuesta', en: 'Proposal builder', pt: 'Construtor de proposta', it: 'Builder proposta' },
  templates: { es: 'Plantillas disponibles', en: 'Available templates', pt: 'Modelos disponíveis', it: 'Modelli disponibili' },
  business: { es: 'Nombre del negocio', en: 'Business name', pt: 'Nome do negócio', it: 'Nome attività' },
  logo: { es: 'Iniciales / logo', en: 'Initials / logo', pt: 'Iniciais / logo', it: 'Iniziali / logo' },
  brief: { es: 'Brief del cliente', en: 'Client brief', pt: 'Brief do cliente', it: 'Brief cliente' },
  plan: { es: 'Plan a vender', en: 'Plan to sell', pt: 'Plano para vender', it: 'Piano da vendere' },
  palette: { es: 'Paleta', en: 'Palette', pt: 'Paleta', it: 'Palette' },
  suggestion: { es: 'Ajuste recomendado', en: 'Recommended tuning', pt: 'Ajuste recomendado', it: 'Regolazione consigliata' },
  apply: { es: 'Aplicar', en: 'Apply', pt: 'Aplicar', it: 'Applica' },
  generate: { es: 'Crear demo con MiniMax', en: 'Create demo with MiniMax', pt: 'Criar demo com MiniMax', it: 'Crea demo con MiniMax' },
  generating: { es: 'Creando demo...', en: 'Creating demo...', pt: 'Criando demo...', it: 'Creazione demo...' },
  preview: { es: 'Vista de venta', en: 'Sales preview', pt: 'Prévia de venda', it: 'Anteprima vendita' },
  open: { es: 'Abrir como página', en: 'Open as page', pt: 'Abrir como página', it: 'Apri come pagina' },
  save: { es: 'Guardar página', en: 'Save page', pt: 'Salvar página', it: 'Salva pagina' },
  download: { es: 'Descargar HTML', en: 'Download HTML', pt: 'Baixar HTML', it: 'Scarica HTML' },
  whatsapp: { es: 'Enviar propuesta', en: 'Send proposal', pt: 'Enviar proposta', it: 'Invia proposta' },
  created: { es: 'Páginas creadas', en: 'Created pages', pt: 'Páginas criadas', it: 'Pagine create' },
  emptyTitle: { es: 'Aún no hay demos guardadas', en: 'No saved demos yet', pt: 'Ainda não há demos salvas', it: 'Nessuna demo salvata' },
  emptyPreviewTitle: { es: 'La demo aparecerá aquí', en: 'The demo will appear here', pt: 'A demo aparecerá aqui', it: 'La demo apparirà qui' },
  emptyPreviewText: { es: 'Completa el brief y crea una página.', en: 'Complete the brief and create a page.', pt: 'Complete o brief e crie uma página.', it: 'Completa il brief e crea una pagina.' },
  saved: { es: 'Página guardada en la biblioteca.', en: 'Page saved to the library.', pt: 'Página salva na biblioteca.', it: 'Pagina salvata nella libreria.' },
  deleted: { es: 'Página eliminada.', en: 'Page deleted.', pt: 'Página excluída.', it: 'Pagina eliminata.' },
  fallback: { es: 'Si MiniMax tarda o falla, queda una versión local editable de respaldo.', en: 'If MiniMax is slow or fails, an editable local backup remains.', pt: 'Se a MiniMax demorar ou falhar, fica uma versão local editável.', it: 'Se MiniMax tarda o fallisce, resta una versione locale modificabile.' },
  primary: { es: 'Principal', en: 'Primary', pt: 'Principal', it: 'Primario' },
  soft: { es: 'Fondo', en: 'Soft', pt: 'Fundo', it: 'Sfondo' },
  accent: { es: 'Texto', en: 'Accent', pt: 'Texto', it: 'Testo' },
  sourceMiniMax: { es: 'Generado con MiniMax.', en: 'Generated with MiniMax.', pt: 'Gerado com MiniMax.', it: 'Generato con MiniMax.' },
  sourceLocal: { es: 'Respaldo local editable.', en: 'Editable local backup.', pt: 'Backup local editável.', it: 'Backup locale modificabile.' },
  remove: { es: 'Eliminar', en: 'Delete', pt: 'Excluir', it: 'Elimina' },
  load: { es: 'Cargar', en: 'Load', pt: 'Carregar', it: 'Carica' },
  uploadLogo: { es: 'Subir logo', en: 'Upload logo', pt: 'Enviar logo', it: 'Carica logo' },
  logoHelp: { es: 'PNG, JPG o WebP. Se optimiza antes de guardar.', en: 'PNG, JPG or WebP. Optimized before saving.', pt: 'PNG, JPG ou WebP. Otimizado antes de salvar.', it: 'PNG, JPG o WebP. Ottimizzato prima del salvataggio.' },
  publish: { es: 'Publicar y guardar', en: 'Publish and save', pt: 'Publicar e salvar', it: 'Pubblica e salva' },
  publishing: { es: 'Publicando...', en: 'Publishing...', pt: 'Publicando...', it: 'Pubblicazione...' },
  published: { es: 'Sitio publicado y guardado en tu colección.', en: 'Site published and saved to your collection.', pt: 'Site publicado e salvo na sua coleção.', it: 'Sito pubblicato e salvato nella raccolta.' },
  publicSite: { es: 'Ver sitio publicado', en: 'View published site', pt: 'Ver site publicado', it: 'Vedi sito pubblicato' },
  cloudLibrary: { es: 'Colección guardada en Cloudflare', en: 'Collection saved in Cloudflare', pt: 'Coleção salva na Cloudflare', it: 'Raccolta salvata su Cloudflare' },
  uploadError: { es: 'Usa un logo PNG, JPG o WebP de hasta 8 MB.', en: 'Use a PNG, JPG or WebP logo up to 8 MB.', pt: 'Use um logo PNG, JPG ou WebP de até 8 MB.', it: 'Usa un logo PNG, JPG o WebP fino a 8 MB.' },
  publishError: { es: 'No se pudo publicar. La demo sigue disponible localmente.', en: 'Could not publish. The demo remains available locally.', pt: 'Não foi possível publicar. A demo continua disponível localmente.', it: 'Pubblicazione non riuscita. La demo resta disponibile in locale.' },
} as const;

const plans = [
  {
    id: 'basic',
    estimate: '$89.990 - $119.990 CLP',
    name: { es: 'Básico Web', en: 'Basic Website', pt: 'Site Básico', it: 'Sito Base' },
    details: { es: 'Landing lista para presencia rápida.', en: 'Landing for a fast online presence.', pt: 'Landing para presença rápida.', it: 'Landing per presenza rapida.' },
    features: {
      es: ['1 página', 'WhatsApp directo', 'SEO básico'],
      en: ['1 page', 'Direct WhatsApp', 'Basic SEO'],
      pt: ['1 página', 'WhatsApp direto', 'SEO básico'],
      it: ['1 pagina', 'WhatsApp diretto', 'SEO base'],
    },
  },
  {
    id: 'pro',
    estimate: '$159.990 - $229.990 CLP',
    name: { es: 'Pro Negocio', en: 'Business Pro', pt: 'Negócio Pro', it: 'Business Pro' },
    details: { es: 'Web comercial con más secciones y copy de venta.', en: 'Commercial website with more sections and sales copy.', pt: 'Site comercial com mais seções e copy de venda.', it: 'Sito commerciale con più sezioni e copy di vendita.' },
    features: {
      es: ['Hasta 4 páginas', 'Formulario/leads', 'Galería o catálogo'],
      en: ['Up to 4 pages', 'Form/leads', 'Gallery or catalog'],
      pt: ['Até 4 páginas', 'Formulário/leads', 'Galeria ou catálogo'],
      it: ['Fino a 4 pagine', 'Form/lead', 'Galleria o catalogo'],
    },
  },
  {
    id: 'system',
    estimate: 'Desde $289.990 CLP',
    name: { es: 'Full Sistema', en: 'Full System', pt: 'Sistema Full', it: 'Sistema Full' },
    details: { es: 'Base para panel, automatización o integración API.', en: 'Base for dashboard, automation or API integration.', pt: 'Base para painel, automação ou integração API.', it: 'Base per pannello, automazione o integrazione API.' },
    features: {
      es: ['Web + panel', 'IA/API', 'Acompañamiento'],
      en: ['Website + panel', 'AI/API', 'Launch support'],
      pt: ['Site + painel', 'IA/API', 'Apoio'],
      it: ['Sito + pannello', 'IA/API', 'Supporto'],
    },
  },
] as const;

const defaultBrief: Record<SupportedLanguage, string> = {
  es: 'Negocio local en Santiago que necesita una web elegante, rápida y clara. Quiere recibir consultas por WhatsApp, mostrar servicios y generar confianza en clientes nuevos.',
  en: 'Local business that needs an elegant, fast and clear website. It wants WhatsApp inquiries, services display and trust for new clients.',
  pt: 'Negócio local que precisa de um site elegante, rápido e claro. Quer receber consultas por WhatsApp, mostrar serviços e gerar confiança.',
  it: 'Attività locale che ha bisogno di un sito elegante, rapido e chiaro. Vuole richieste su WhatsApp, servizi visibili e fiducia.',
};

function read(value: LangCopy, language: SupportedLanguage) {
  return value[language] || value.es;
}

function readList(value: Record<SupportedLanguage, readonly string[]>, language: SupportedLanguage) {
  return [...(value[language] || value.es)];
}

function slug(value: string) {
  return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'demo-web';
}

function getInitials(value: string) {
  return value.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase()).join('') || 'SV';
}

function getStudioOwner() {
  const saved = localStorage.getItem(OWNER_KEY);
  if (saved && /^[a-f0-9-]{36}$/i.test(saved)) return saved;
  const owner = crypto.randomUUID();
  localStorage.setItem(OWNER_KEY, owner);
  return owner;
}

async function optimizeLogo(file: File) {
  if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 8 * 1024 * 1024) throw new Error('invalid-logo');
  const objectUrl = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = objectUrl;
    await image.decode();
    const scale = Math.min(1, 512 / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const context = canvas.getContext('2d');
    if (!context) throw new Error('canvas-unavailable');
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/webp', 0.86);
    if (dataUrl.length > 340_000) throw new Error('logo-too-large');
    return dataUrl;
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

function readSavedPages(): CreatedPage[] {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(raw) ? raw.slice(0, 18) as CreatedPage[] : [];
  } catch {
    return [];
  }
}

function writeSavedPages(pages: CreatedPage[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(pages.slice(0, 18)));
}

function openHtmlPage(html: string) {
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  window.open(url, '_blank', 'noopener,noreferrer');
  window.setTimeout(() => URL.revokeObjectURL(url), 30000);
}

function downloadHtml(html: string, businessName: string) {
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${slug(businessName)}.html`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function emptyPreviewHtml(labels: typeof copy, language: SupportedLanguage) {
  return `<!doctype html><html lang="${language}"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><style>body{margin:0;font-family:Inter,system-ui,sans-serif;background:#f8fafc;color:#0f172a;display:grid;place-items:center;min-height:100vh}.box{width:min(520px,calc(100% - 40px));border:1px dashed #cbd5e1;background:white;border-radius:28px;padding:34px;text-align:center;box-shadow:0 24px 70px rgba(15,23,42,.08)}h1{font-size:30px;margin:0 0 10px}p{color:#64748b;line-height:1.6}</style></head><body><div class="box"><h1>${read(labels.emptyPreviewTitle, language)}</h1><p>${read(labels.emptyPreviewText, language)}</p></div></body></html>`;
}

export const CreateYourWeb = ({ language }: { language: string }) => {
  const current = normalizeLanguage(language);
  const [templateId, setTemplateId] = useState<SiteTemplateId>('servicios');
  const [businessName, setBusinessName] = useState('Cliente Demo');
  const [logoText, setLogoText] = useState('CD');
  const [logoDataUrl, setLogoDataUrl] = useState('');
  const [brief, setBrief] = useState(defaultBrief.es);
  const [planId, setPlanId] = useState<typeof plans[number]['id']>('pro');
  const [primaryColor, setPrimaryColor] = useState('#0f766e');
  const [secondaryColor, setSecondaryColor] = useState('#ecfeff');
  const [accentColor, setAccentColor] = useState('#10201d');
  const [generatedHtml, setGeneratedHtml] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [status, setStatus] = useState('');
  const [savedPages, setSavedPages] = useState<CreatedPage[]>(readSavedPages);
  const [ownerId] = useState(getStudioOwner);

  const templateText = useMemo(() => getSiteTemplateText(templateId, current), [current, templateId]);
  const selectedPlan = useMemo(() => plans.find((plan) => plan.id === planId) || plans[1], [planId]);
  const planName = read(selectedPlan.name, current);
  const planFeatures = readList(selectedPlan.features, current);
  const colorSuggestion = useMemo(() => getColorSuggestions(templateId, primaryColor, current), [current, primaryColor, templateId]);
  const iframeHtml = generatedHtml || emptyPreviewHtml(copy, current);

  useEffect(() => {
    if (brief === defaultBrief.es || brief === defaultBrief.en || brief === defaultBrief.pt || brief === defaultBrief.it) {
      setBrief(defaultBrief[current]);
    }
  }, [brief, current]);

  useEffect(() => {
    const controller = new AbortController();
    fetch(templateSitesApiUrl, {
      headers: { 'X-Studio-Owner': ownerId },
      signal: controller.signal,
    })
      .then(async (response) => response.ok ? response.json() : Promise.reject(new Error(String(response.status))))
      .then((data: { sites?: CreatedPage[] }) => {
        if (!Array.isArray(data.sites)) return;
        setSavedPages((localPages) => {
          const localById = new Map(localPages.map((page) => [page.id, page]));
          const merged = data.sites!.map((page) => ({ ...localById.get(page.id), ...page, html: localById.get(page.id)?.html || '' }));
          writeSavedPages(merged);
          return merged;
        });
      })
      .catch(() => undefined);
    return () => controller.abort();
  }, [ownerId]);

  const selectTemplate = (id: SiteTemplateId) => {
    const next = siteTemplates.find((item) => item.id === id) || siteTemplates[0];
    const nextSuggestion = getColorSuggestions(id, next.defaultColors[0], current);
    setTemplateId(id);
    setPrimaryColor(next.defaultColors[0]);
    setSecondaryColor(nextSuggestion.secondaryColor);
    setAccentColor(nextSuggestion.accentColor);
  };

  const applySuggestion = () => {
    setSecondaryColor(colorSuggestion.secondaryColor);
    setAccentColor(colorSuggestion.accentColor);
  };

  const createPage = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsGenerating(true);
    setStatus('');

    const commercialBrief = [
      brief,
      `${read(copy.plan, current)}: ${planName}.`,
      `Estimate: ${selectedPlan.estimate}.`,
      `Template sections: ${templateText.sections.join(', ')}.`,
    ].join('\n');

    const result = await generateWebsiteWithMiniMax({
      businessName,
      logoText,
      logoDataUrl,
      templateId,
      primaryColor,
      secondaryColor,
      accentColor,
      businessDetails: commercialBrief,
      templateName: templateText.name,
      templateDescription: templateText.description,
      templateSections: templateText.sections,
      plan: planName,
      estimate: selectedPlan.estimate,
      addOns: planFeatures,
      language: current,
    });

    setGeneratedHtml(result.html);
    setStatus(result.source === 'minimax' ? read(copy.sourceMiniMax, current) : result.note || read(copy.sourceLocal, current));
    setIsGenerating(false);
  };

  const savePage = async () => {
    setIsPublishing(true);
    const html = generatedHtml || buildLocalWebsite({
      businessName,
      logoText,
      logoDataUrl,
      templateId,
      primaryColor,
      secondaryColor,
      accentColor,
      businessDetails: brief,
      language: current,
    });
    const localPage: CreatedPage = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      businessName,
      templateId,
      templateName: templateText.name,
      planName,
      estimate: selectedPlan.estimate,
      palette: [primaryColor, secondaryColor, accentColor],
      brief,
      html,
    };
    setGeneratedHtml(html);
    try {
      const response = await fetch(templateSitesApiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Studio-Owner': ownerId },
        body: JSON.stringify(localPage),
      });
      if (!response.ok) throw new Error(String(response.status));
      const data = await response.json() as { site?: CreatedPage };
      const next = data.site ? { ...localPage, ...data.site, html } : localPage;
      const pages = [next, ...savedPages.filter((page) => page.id !== next.id)].slice(0, 18);
      setSavedPages(pages);
      writeSavedPages(pages);
      setStatus(read(copy.published, current));
    } catch {
      const pages = [localPage, ...savedPages].slice(0, 18);
      setSavedPages(pages);
      writeSavedPages(pages);
      setStatus(read(copy.publishError, current));
    } finally {
      setIsPublishing(false);
    }
  };

  const deletePage = async (id: string) => {
    const pages = savedPages.filter((page) => page.id !== id);
    setSavedPages(pages);
    writeSavedPages(pages);
    setStatus(read(copy.deleted, current));
    try {
      await fetch(`${templateSitesApiUrl}/${id}`, { method: 'DELETE', headers: { 'X-Studio-Owner': ownerId } });
    } catch {
      // The local collection remains usable if the network is temporarily unavailable.
    }
  };

  const loadPage = async (page: CreatedPage) => {
    setBusinessName(page.businessName);
    setLogoText(getInitials(page.businessName));
    setBrief(page.brief);
    if (page.templateId) setTemplateId(page.templateId);
    setPrimaryColor(page.palette[0]);
    setSecondaryColor(page.palette[1]);
    setAccentColor(page.palette[2]);
    if (page.html) {
      setGeneratedHtml(page.html);
      return;
    }
    try {
      const response = await fetch(`${templateSitesApiUrl}/${page.id}`, { headers: { 'X-Studio-Owner': ownerId } });
      if (!response.ok) throw new Error(String(response.status));
      const data = await response.json() as { site?: CreatedPage };
      if (data.site?.html) {
        setGeneratedHtml(data.site.html);
        const pages = savedPages.map((item) => item.id === page.id ? { ...item, html: data.site!.html } : item);
        setSavedPages(pages);
        writeSavedPages(pages);
      }
    } catch {
      setStatus(read(copy.publishError, current));
    }
  };

  const handleLogoUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const optimized = await optimizeLogo(file);
      setLogoDataUrl(optimized);
      setGeneratedHtml('');
      setStatus('');
    } catch {
      setStatus(read(copy.uploadError, current));
    } finally {
      event.target.value = '';
    }
  };

  const whatsappMessage = encodeURIComponent([
    'Hola Sebastian, tengo una demo web lista para revisar.',
    `Negocio: ${businessName}`,
    `Plantilla: ${templateText.name}`,
    `Plan: ${planName}`,
    `Estimado: ${selectedPlan.estimate}`,
  ].join('\n'));

  return (
    <section id="crear-web" className="relative overflow-hidden border-y border-slate-200 bg-[#f8fafc] py-20 text-slate-950 dark:border-white/10 dark:bg-slate-950 dark:text-white sm:py-24">
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(120deg,rgba(14,165,233,0.10),transparent_34%),linear-gradient(300deg,rgba(16,185,129,0.10),transparent_30%)]" />
      <div className="container relative mx-auto max-w-7xl px-4">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-4 py-2 text-sm font-black text-sky-700 shadow-sm dark:border-sky-300/20 dark:bg-white/5 dark:text-sky-200">
              <Sparkles size={16} /> {read(copy.eyebrow, current)}
            </p>
            <h2 className="mt-5 max-w-4xl text-4xl font-black leading-tight tracking-tight sm:text-6xl">{read(copy.title, current)}</h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300">{read(copy.text, current)}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[read(copy.templates, current), read(copy.preview, current), read(copy.created, current)].map((item, index) => (
              <div key={item} className="rounded-2xl border border-white bg-white/80 p-4 shadow-[0_18px_45px_rgba(15,23,42,0.08)] dark:border-white/10 dark:bg-white/[0.05]">
                <p className="text-3xl font-black text-sky-700 dark:text-sky-200">0{index + 1}</p>
                <p className="mt-2 text-sm font-black">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 xl:grid-cols-[0.88fr_1.12fr]">
          <form onSubmit={createPage} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_24px_80px_rgba(15,23,42,0.10)] dark:border-white/10 dark:bg-white/[0.05] sm:p-6">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-black text-sky-700 dark:text-sky-300">{read(copy.builder, current)}</p>
                <h3 className="text-2xl font-black">{businessName || read(copy.business, current)}</h3>
              </div>
              <div className="grid h-14 w-14 place-items-center overflow-hidden rounded-2xl text-lg font-black text-white shadow-lg" style={{ backgroundColor: primaryColor }}>
                {logoDataUrl ? <img src={logoDataUrl} alt="Vista previa del logo" className="h-full w-full bg-white object-contain p-1" /> : (logoText || getInitials(businessName))}
              </div>
            </div>

            <label className="mt-4 flex cursor-pointer items-center justify-between gap-4 rounded-2xl border border-dashed border-sky-300 bg-sky-50 px-4 py-3 text-sm font-bold text-sky-800 transition hover:border-sky-500 dark:border-sky-300/25 dark:bg-sky-400/10 dark:text-sky-100">
              <span className="flex items-center gap-3"><Upload size={18} /><span>{read(copy.uploadLogo, current)}<small className="mt-0.5 block font-semibold opacity-70">{read(copy.logoHelp, current)}</small></span></span>
              {logoDataUrl && <span className="rounded-full bg-emerald-500 px-2.5 py-1 text-xs text-white">OK</span>}
              <input type="file" accept="image/png,image/jpeg,image/webp" onChange={handleLogoUpload} className="sr-only" />
            </label>

            <div className="grid gap-4 sm:grid-cols-[1fr_0.5fr]">
              <label className="text-sm font-bold text-slate-600 dark:text-slate-300">
                {read(copy.business, current)}
                <input value={businessName} onChange={(event) => { setBusinessName(event.target.value); if (logoText === 'CD') setLogoText(getInitials(event.target.value)); }} className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-950 outline-none focus:ring-4 focus:ring-sky-100" />
              </label>
              <label className="text-sm font-bold text-slate-600 dark:text-slate-300">
                {read(copy.logo, current)}
                <input value={logoText} onChange={(event) => setLogoText(event.target.value.toUpperCase().slice(0, 8))} className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-950 outline-none focus:ring-4 focus:ring-sky-100" />
              </label>
            </div>

            <div className="mt-5">
              <p className="mb-3 flex items-center gap-2 text-sm font-black"><LayoutTemplate size={16} />{read(copy.templates, current)}</p>
              <div className="grid gap-2 sm:grid-cols-2">
                {siteTemplates.map((template) => {
                  const text = getSiteTemplateText(template.id, current);
                  const selected = templateId === template.id;
                  return (
                    <button key={template.id} type="button" onClick={() => selectTemplate(template.id)} className={`group overflow-hidden rounded-2xl border text-left transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-100 ${selected ? 'border-slate-950 bg-slate-950 text-white shadow-lg dark:border-white dark:bg-white dark:text-slate-950' : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-white/10 dark:bg-slate-900 dark:text-slate-200'}`}>
                      <img src={templateImages[template.id]} alt="" className="h-24 w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
                      <span className="block p-3"><span className="text-xl">{template.emoji}</span><strong className="ml-2 text-sm">{text.shortName}</strong>
                      <span className={`mt-1 block text-xs leading-5 ${selected ? 'text-white/70 dark:text-slate-600' : 'text-slate-500 dark:text-slate-400'}`}>{text.description}</span></span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5">
              <p className="mb-3 flex items-center gap-2 text-sm font-black"><FileText size={16} />{read(copy.plan, current)}</p>
              <div className="grid gap-3 lg:grid-cols-3">
                {plans.map((plan) => {
                  const selected = plan.id === planId;
                  return (
                    <button key={plan.id} type="button" onClick={() => setPlanId(plan.id)} className={`rounded-2xl border p-4 text-left transition hover:-translate-y-0.5 ${selected ? 'border-emerald-500 bg-emerald-50 text-emerald-950 shadow-sm dark:border-emerald-300/50 dark:bg-emerald-400/10 dark:text-white' : 'border-slate-200 bg-white text-slate-700 dark:border-white/10 dark:bg-slate-900 dark:text-slate-200'}`}>
                      <p className="font-black">{read(plan.name, current)}</p>
                      <p className="mt-1 text-xs leading-5 opacity-75">{read(plan.details, current)}</p>
                      <p className="mt-3 text-sm font-black text-emerald-700 dark:text-emerald-200">{plan.estimate}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5">
              <p className="mb-3 flex items-center gap-2 text-sm font-black"><Palette size={16} />{read(copy.palette, current)}</p>
              <div className="grid grid-cols-3 gap-3">
                {[
                  [read(copy.primary, current), primaryColor, setPrimaryColor],
                  [read(copy.soft, current), secondaryColor, setSecondaryColor],
                  [read(copy.accent, current), accentColor, setAccentColor],
                ].map(([label, value, setter]) => (
                  <label key={label as string} className="text-xs font-bold text-slate-500">
                    {label as string}
                    <input type="color" value={value as string} onChange={(event) => (setter as (value: string) => void)(event.target.value)} className="mt-1 h-12 w-full rounded-xl" />
                  </label>
                ))}
              </div>
              <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-slate-900">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-sm font-black">{read(copy.suggestion, current)}</p>
                    <p className="mt-1 text-xs leading-5 text-slate-600 dark:text-slate-300">{colorSuggestion.reason}</p>
                  </div>
                  <button type="button" onClick={applySuggestion} className="rounded-full bg-slate-950 px-4 py-2 text-xs font-black text-white dark:bg-white dark:text-slate-950">{read(copy.apply, current)}</button>
                </div>
              </div>
            </div>

            <label className="mt-5 block text-sm font-bold text-slate-600 dark:text-slate-300">
              {read(copy.brief, current)}
              <textarea value={brief} onChange={(event) => setBrief(event.target.value)} rows={5} className="mt-2 w-full resize-none rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-950 outline-none focus:ring-4 focus:ring-sky-100" />
            </label>

            <p className="mt-4 text-xs font-semibold text-slate-500 dark:text-slate-400">{read(copy.fallback, current)}</p>
            <button disabled={isGenerating} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-5 py-3 font-black text-white transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-200 disabled:cursor-wait disabled:opacity-70 dark:bg-white dark:text-slate-950">
              <Wand2 size={18} />{isGenerating ? read(copy.generating, current) : read(copy.generate, current)}
            </button>
          </form>

          <div className="space-y-6">
            <div className="rounded-3xl border border-slate-200 bg-white/90 p-4 shadow-[0_24px_80px_rgba(15,23,42,0.10)] dark:border-white/10 dark:bg-white/[0.05] sm:p-5">
              <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="flex items-center gap-2 text-sm font-black text-slate-700 dark:text-slate-200"><Eye size={16} />{read(copy.preview, current)}</p>
                  {status && <p className="mt-1 text-xs font-semibold text-slate-500 dark:text-slate-400">{status}</p>}
                </div>
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={() => openHtmlPage(generatedHtml || iframeHtml)} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-black text-slate-950 ring-1 ring-slate-200 transition hover:-translate-y-0.5"><ArrowUpRight size={16} />{read(copy.open, current)}</button>
                  <button type="button" onClick={savePage} disabled={isPublishing} className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-sm font-black text-white transition hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-60"><Globe2 size={16} />{isPublishing ? read(copy.publishing, current) : read(copy.publish, current)}</button>
                  <button type="button" onClick={() => downloadHtml(generatedHtml || iframeHtml, businessName)} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-black text-slate-950 ring-1 ring-slate-200 transition hover:-translate-y-0.5"><Download size={16} />{read(copy.download, current)}</button>
                  <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-2 text-sm font-black text-white transition hover:-translate-y-0.5 hover:bg-emerald-600"><MessageCircle size={16} />{read(copy.whatsapp, current)}</a>
                </div>
              </div>
              <div className="overflow-hidden rounded-[1.5rem] bg-white ring-1 ring-slate-200 dark:ring-white/10">
                <iframe title={read(copy.preview, current)} srcDoc={iframeHtml} className="h-[680px] w-full bg-white" sandbox="allow-same-origin" />
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white/90 p-5 shadow-[0_18px_55px_rgba(15,23,42,0.08)] dark:border-white/10 dark:bg-white/[0.05]">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div><h3 className="flex items-center gap-2 text-xl font-black"><Sparkles size={20} />{read(copy.created, current)}</h3><p className="mt-1 text-xs font-semibold text-slate-500 dark:text-slate-400">{read(copy.cloudLibrary, current)}</p></div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-black text-slate-600 dark:bg-white/10 dark:text-slate-300">{savedPages.length}</span>
              </div>
              {savedPages.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 p-6 text-center text-sm font-semibold text-slate-500 dark:border-white/15 dark:text-slate-400">{read(copy.emptyTitle, current)}</div>
              ) : (
                <div className="grid gap-3 md:grid-cols-2">
                  {savedPages.map((page) => (
                    <article key={page.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-slate-900">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-black">{page.businessName}</p>
                          <p className="mt-1 text-xs font-semibold text-slate-500 dark:text-slate-400">{page.templateName} · {page.estimate}</p>
                        </div>
                        <div className="flex -space-x-1">{page.palette.map((color) => <span key={color} className="h-5 w-5 rounded-full ring-2 ring-white dark:ring-slate-900" style={{ backgroundColor: color }} />)}</div>
                      </div>
                      <div className="mt-4 flex flex-wrap gap-2">
                        <button type="button" onClick={() => loadPage(page)} className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-black text-slate-950 ring-1 ring-slate-200"><CheckCircle2 size={14} />{read(copy.load, current)}</button>
                        {page.publicUrl ? <a href={page.publicUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-full bg-slate-950 px-3 py-1.5 text-xs font-black text-white"><Link2 size={14} />{read(copy.publicSite, current)}</a> : <button type="button" onClick={() => openHtmlPage(page.html)} className="inline-flex items-center gap-1 rounded-full bg-slate-950 px-3 py-1.5 text-xs font-black text-white"><ArrowUpRight size={14} />{read(copy.open, current)}</button>}
                        <button type="button" onClick={() => deletePage(page.id)} className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-black text-rose-700 ring-1 ring-rose-100"><Trash2 size={14} />{read(copy.remove, current)}</button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
