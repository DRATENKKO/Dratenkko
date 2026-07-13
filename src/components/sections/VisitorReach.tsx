import { useEffect, useState } from 'react';
import { Eye, Globe2, LockKeyhole, ShieldCheck } from 'lucide-react';

type Country = { code: string; count: number };
type Stats = { total: number; countries: Country[] };
type Lang = 'es' | 'en' | 'pt' | 'it';

interface Props { language: string }

const chatUrl = import.meta.env.VITE_CHAT_API_URL || '/api/chat';
const explicitUrl = import.meta.env.VITE_PORTFOLIO_API_URL || '';
const apiBase = (explicitUrl || chatUrl.replace(/\/api\/chat\/?$/, '')).replace(/\/$/, '');

const copy = {
  label: {
    es: 'Panel secreto de visitas',
    en: 'Secret visitor panel',
    pt: 'Painel secreto de visitas',
    it: 'Pannello segreto visite',
  },
  unlocked: {
    es: 'Easter egg desbloqueado',
    en: 'Easter egg unlocked',
    pt: 'Easter egg desbloqueado',
    it: 'Easter egg sbloccato',
  },
  visits: {
    es: 'visitas este mes',
    en: 'visits this month',
    pt: 'visitas este mês',
    it: 'visite questo mese',
  },
  privacy: {
    es: 'Conteo anónimo y aproximado; no se guardan direcciones IP.',
    en: 'Anonymous approximate count; IP addresses are not stored.',
    pt: 'Contagem anônima e aproximada; endereços IP não são armazenados.',
    it: 'Conteggio anonimo e approssimativo; gli indirizzi IP non vengono salvati.',
  },
  countries: {
    es: 'Países de origen',
    en: 'Visitor countries',
    pt: 'Países de origem',
    it: 'Paesi di origine',
  },
  loading: {
    es: 'Cargando visitas...',
    en: 'Loading visits...',
    pt: 'Carregando visitas...',
    it: 'Caricamento visite...',
  },
  empty: {
    es: 'Aún no hay datos mensuales.',
    en: 'No monthly data yet.',
    pt: 'Ainda não há dados mensais.',
    it: 'Non ci sono ancora dati mensili.',
  },
} as const;

const names: Record<string, Record<Lang, string>> = {
  UN: { es: 'No detectado', en: 'Unknown', pt: 'Não detectado', it: 'Non rilevato' },
  CL: { es: 'Chile', en: 'Chile', pt: 'Chile', it: 'Cile' },
  AR: { es: 'Argentina', en: 'Argentina', pt: 'Argentina', it: 'Argentina' },
  BR: { es: 'Brasil', en: 'Brazil', pt: 'Brasil', it: 'Brasile' },
  US: { es: 'Estados Unidos', en: 'United States', pt: 'Estados Unidos', it: 'Stati Uniti' },
  MX: { es: 'México', en: 'Mexico', pt: 'México', it: 'Messico' },
  PE: { es: 'Perú', en: 'Peru', pt: 'Peru', it: 'Perù' },
  CO: { es: 'Colombia', en: 'Colombia', pt: 'Colômbia', it: 'Colombia' },
  ES: { es: 'España', en: 'Spain', pt: 'Espanha', it: 'Spagna' },
  DE: { es: 'Alemania', en: 'Germany', pt: 'Alemanha', it: 'Germania' },
  GB: { es: 'Reino Unido', en: 'United Kingdom', pt: 'Reino Unido', it: 'Regno Unito' },
  CA: { es: 'Canadá', en: 'Canada', pt: 'Canadá', it: 'Canada' },
};

function lang(language: string): Lang {
  return ['en', 'pt', 'it'].includes(language) ? language as Lang : 'es';
}

function text<T extends Readonly<Record<string, string>>>(value: T, current: Lang) {
  return value[current] || value.es || Object.values(value)[0];
}

function flag(code: string) {
  if (!/^[A-Z]{2}$/.test(code)) return '🌍';
  return String.fromCodePoint(127397 + code.charCodeAt(0), 127397 + code.charCodeAt(1));
}

function normalizeStats(value: unknown): Stats | null {
  if (!value || typeof value !== 'object') return null;
  const raw = value as { total?: unknown; countries?: unknown };
  if (typeof raw.total !== 'number' || !Array.isArray(raw.countries)) return null;

  const countries = raw.countries.flatMap((item) => {
    const country = item as { code?: unknown; count?: unknown };
    if (typeof country.code !== 'string' || typeof country.count !== 'number') return [];
    const code = country.code.toUpperCase();
    const count = Math.max(0, Math.round(country.count));
    return count > 0 ? [{ code, count }] : [];
  });

  return { total: Math.max(0, Math.round(raw.total)), countries };
}

export const VisitorReach = ({ language }: Props) => {
  const current = lang(language);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    const load = async () => {
      try {
        await fetch(`${apiBase}/api/analytics/hit`, { method: 'POST', signal: controller.signal });
        const response = await fetch(`${apiBase}/api/analytics/month`, { signal: controller.signal });
        const contentType = response.headers.get('content-type') || '';
        if (response.ok && contentType.includes('application/json')) {
          const nextStats = normalizeStats(await response.json());
          if (nextStats) setStats(nextStats);
        }
      } catch {
        // Metrics never block the portfolio.
      } finally {
        setLoading(false);
      }
    };
    void load();
    return () => controller.abort();
  }, []);

  const countries = stats?.countries.slice(0, 6) || [];
  const max = Math.max(1, ...countries.map((item) => item.count));

  return (
    <section className="border-y border-stone-900 bg-stone-950 py-12 text-white dark:border-slate-700" aria-label={text(copy.label, current)}>
      <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
        <div>
          <p className="inline-flex items-center gap-2 border border-sky-300/25 bg-sky-300/10 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-sky-100">
            <LockKeyhole size={14} /> {text(copy.unlocked, current)}
          </p>
          <div className="mt-5 flex items-end gap-4">
            <strong className="font-serif text-6xl font-semibold">{loading ? '—' : (stats?.total || 0).toLocaleString()}</strong>
            <span className="pb-2 text-sm text-stone-300">{text(copy.visits, current)}</span>
          </div>
          <p className="mt-5 flex max-w-md gap-2 text-sm leading-6 text-stone-300">
            <ShieldCheck size={17} className="mt-1 shrink-0 text-emerald-300" />
            {text(copy.privacy, current)}
          </p>
        </div>

        <div className="border border-white/12 bg-white/[0.06] p-6 shadow-[0_24px_70px_rgba(0,0,0,0.22)]">
          <h2 className="mb-5 flex items-center gap-2 text-sm font-semibold"><Globe2 size={18} />{text(copy.countries, current)}</h2>
          {countries.length ? (
            <ul className="space-y-4">
              {countries.map((item) => (
                <li key={item.code}>
                  <div className="mb-1.5 flex justify-between gap-3 text-sm">
                    <span>{flag(item.code)} {names[item.code]?.[current] || item.code}</span>
                    <strong>{item.count}</strong>
                  </div>
                  <div className="h-1.5 bg-white/10">
                    <div className="h-full bg-sky-200" style={{ width: `${Math.max(6, item.count / max * 100)}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex min-h-28 items-center justify-center border border-dashed border-white/15 px-5 text-center text-sm text-stone-300">
              <Eye size={17} className="mr-2" />
              {loading ? text(copy.loading, current) : text(copy.empty, current)}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
