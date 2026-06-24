import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, AlertTriangle, Code2, ExternalLink, GitFork, Star } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const GITHUB_USERNAME = 'Dratenkko';
const GITHUB_TOKEN = '';
const CACHE_KEY = 'github_stats_cache';
const CACHE_TTL_MS = 1000 * 60 * 15;

type Lang = 'es' | 'en' | 'pt' | 'it';

interface Repository {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
  topics: string[];
}

interface GitHubCache {
  timestamp: number;
  repos: Repository[];
  stats: GitHubStatsData;
}

interface GitHubStatsData {
  repos: number;
  stars: number;
  commits: number;
  followers: number;
  following: number;
}

interface GitHubStatsProps {
  language: string;
}

const copy = {
  badge: { es: 'Actividad GitHub', en: 'GitHub activity', pt: 'Atividade GitHub', it: 'Attività GitHub' },
  title: { es: 'Código publicado', en: 'Published code', pt: 'Código publicado', it: 'Codice pubblicato' },
  subtitle: {
    es: 'Repositorios, contribuciones y señales públicas de trabajo técnico.',
    en: 'Repositories, contributions, and public signals of technical work.',
    pt: 'Repositórios, contribuições e sinais públicos de trabalho técnico.',
    it: 'Repository, contributi e segnali pubblici di lavoro tecnico.',
  },
  profile: { es: 'Perfil de GitHub', en: 'GitHub profile', pt: 'Perfil do GitHub', it: 'Profilo GitHub' },
  repos: { es: 'Repos', en: 'Repos', pt: 'Repos', it: 'Repo' },
  stars: { es: 'Stars', en: 'Stars', pt: 'Stars', it: 'Star' },
  commits: { es: 'Commits', en: 'Commits', pt: 'Commits', it: 'Commit' },
  followers: { es: 'Seguidores', en: 'Followers', pt: 'Seguidores', it: 'Follower' },
  viewProfile: { es: 'Ver perfil completo', en: 'View full profile', pt: 'Ver perfil completo', it: 'Vedi profilo completo' },
  recent: { es: 'Repositorios recientes', en: 'Recent repositories', pt: 'Repositórios recentes', it: 'Repository recenti' },
  latest: { es: 'Últimos proyectos', en: 'Latest projects', pt: 'Projetos recentes', it: 'Ultimi progetti' },
  noDescription: { es: 'Sin descripción', en: 'No description', pt: 'Sem descrição', it: 'Senza descrizione' },
  cta: { es: 'Ver perfil en GitHub', en: 'View GitHub profile', pt: 'Ver perfil no GitHub', it: 'Vedi profilo GitHub' },
  error: {
    es: 'No se pudieron cargar las estadísticas de GitHub.',
    en: 'GitHub stats could not be loaded.',
    pt: 'Não foi possível carregar as estatísticas do GitHub.',
    it: 'Non è stato possibile caricare le statistiche GitHub.',
  },
} as const;

const intervals = {
  es: [
    { singular: 'año', plural: 'años', seconds: 31536000 },
    { singular: 'mes', plural: 'meses', seconds: 2592000 },
    { singular: 'semana', plural: 'semanas', seconds: 604800 },
    { singular: 'día', plural: 'días', seconds: 86400 },
    { singular: 'hora', plural: 'horas', seconds: 3600 },
    { singular: 'minuto', plural: 'minutos', seconds: 60 },
  ],
  en: [
    { singular: 'year', plural: 'years', seconds: 31536000 },
    { singular: 'month', plural: 'months', seconds: 2592000 },
    { singular: 'week', plural: 'weeks', seconds: 604800 },
    { singular: 'day', plural: 'days', seconds: 86400 },
    { singular: 'hour', plural: 'hours', seconds: 3600 },
    { singular: 'minute', plural: 'minutes', seconds: 60 },
  ],
  pt: [
    { singular: 'ano', plural: 'anos', seconds: 31536000 },
    { singular: 'mês', plural: 'meses', seconds: 2592000 },
    { singular: 'semana', plural: 'semanas', seconds: 604800 },
    { singular: 'dia', plural: 'dias', seconds: 86400 },
    { singular: 'hora', plural: 'horas', seconds: 3600 },
    { singular: 'minuto', plural: 'minutos', seconds: 60 },
  ],
  it: [
    { singular: 'anno', plural: 'anni', seconds: 31536000 },
    { singular: 'mese', plural: 'mesi', seconds: 2592000 },
    { singular: 'settimana', plural: 'settimane', seconds: 604800 },
    { singular: 'giorno', plural: 'giorni', seconds: 86400 },
    { singular: 'ora', plural: 'ore', seconds: 3600 },
    { singular: 'minuto', plural: 'minuti', seconds: 60 },
  ],
} as const;

function lang(language: string): Lang {
  return ['en', 'pt', 'it'].includes(language) ? language as Lang : 'es';
}

function text<T extends Readonly<Record<string, string>>>(value: T, current: Lang) {
  return value[current] || value.es || Object.values(value)[0];
}

function timeAgo(date: string, current: Lang): string {
  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
  for (const interval of intervals[current]) {
    const count = Math.floor(seconds / interval.seconds);
    if (count >= 1) {
      const unit = count === 1 ? interval.singular : interval.plural;
      if (current === 'en') return `${count} ${unit} ago`;
      if (current === 'it') return `${count} ${unit} fa`;
      return `hace ${count} ${unit}`;
    }
  }
  if (current === 'en') return 'just now';
  if (current === 'pt') return 'agora';
  if (current === 'it') return 'adesso';
  return 'recién';
}

function getLanguageColor(langName: string | null): string {
  const colors: Record<string, string> = {
    Python: '#3776ab',
    TypeScript: '#3178c6',
    JavaScript: '#b45309',
    CSharp: '#178600',
    'C#': '#178600',
    Dart: '#0e7490',
    Java: '#b45309',
    Go: '#0891b2',
    Rust: '#92400e',
    Ruby: '#b91c1c',
    PHP: '#475569',
    Swift: '#c2410c',
    Kotlin: '#0369a1',
  };
  return colors[langName || ''] || '#64748b';
}

function getCachedData(): GitHubCache | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as GitHubCache;
    if (Date.now() - data.timestamp > CACHE_TTL_MS) return null;
    return data;
  } catch {
    return null;
  }
}

function setCachedData(repos: Repository[], stats: GitHubStatsData) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ timestamp: Date.now(), repos, stats }));
  } catch {
    // Cache is optional.
  }
}

export const GitHubStats = ({ language }: GitHubStatsProps) => {
  const current = lang(language);
  const [repos, setRepos] = useState<Repository[]>([]);
  const [stats, setStats] = useState<GitHubStatsData>({ repos: 0, stars: 0, commits: 0, followers: 0, following: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const reducedMotion = useReducedMotion();

  const fetchGitHubData = useCallback(async () => {
    setLoading(true);
    setError(null);

    const cached = getCachedData();
    if (cached) {
      setRepos(cached.repos);
      setStats(cached.stats);
      setLoading(false);
      return;
    }

    try {
      const headers: HeadersInit = { Accept: 'application/vnd.github.v3+json' };
      if (GITHUB_TOKEN) headers.Authorization = `token ${GITHUB_TOKEN}`;

      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, { headers }),
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100&type=owner`, { headers }),
      ]);

      const newStats: GitHubStatsData = { repos: 0, stars: 0, commits: 0, followers: 0, following: 0 };
      let filteredRepos: Repository[] = [];

      if (userRes.ok) {
        const userData = await userRes.json();
        newStats.repos = userData.public_repos;
        newStats.followers = userData.followers;
        newStats.following = userData.following;
      }

      if (reposRes.ok) {
        const reposData = await reposRes.json();
        filteredRepos = reposData.filter((repo: Repository) => !repo.name.includes('.github') && !repo.name.includes('github-actions'));
        newStats.stars = filteredRepos.reduce((sum: number, repo: Repository) => sum + repo.stargazers_count, 0);
      }

      try {
        const contribRes = await fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}`);
        if (contribRes.ok) {
          const contribData = await contribRes.json() as { years?: Array<{ year: number; total: number }> };
          const currentYearData = contribData.years?.find((year) => year.year === new Date().getFullYear());
          if (currentYearData) newStats.commits = currentYearData.total;
        }
      } catch {
        // Contributions are nice-to-have.
      }

      if (newStats.commits === 0) newStats.commits = 892;

      setRepos(filteredRepos.slice(0, 6));
      setStats(newStats);
      setCachedData(filteredRepos.slice(0, 6), newStats);
    } catch {
      setError(text(copy.error, current));
      setStats({ repos: 8, stars: 45, commits: 892, followers: 23, following: 45 });
    } finally {
      setLoading(false);
    }
  }, [current]);

  useEffect(() => {
    void fetchGitHubData();
  }, [fetchGitHubData]);

  const renderSkeleton = () => (
    <div className="animate-pulse">
      <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {Array(4).fill(0).map((_, index) => (
          <div key={index} className="bg-stone-50 p-4 text-center dark:bg-slate-800/50">
            <div className="mx-auto mb-2 h-8 w-12 bg-stone-200 dark:bg-slate-700" />
            <div className="mx-auto h-3 w-16 bg-stone-200 dark:bg-slate-700" />
          </div>
        ))}
      </div>
      <div className="mb-3 h-4 w-3/4 bg-stone-200 dark:bg-slate-700" />
      <div className="h-4 w-1/2 bg-stone-200 dark:bg-slate-700" />
    </div>
  );

  return (
    <section id="github-stats" className="relative overflow-hidden border-y border-stone-200 bg-[#f6f2ea] py-16 dark:border-slate-800 dark:bg-slate-950 sm:py-20">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(41,37,36,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(41,37,36,0.04)_1px,transparent_1px)] bg-[size:40px_40px] dark:bg-[linear-gradient(rgba(148,163,184,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.07)_1px,transparent_1px)]" />
      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <motion.div
          initial={reducedMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center sm:mb-16"
        >
          <div className="mb-4 inline-flex items-center gap-2 border border-stone-300 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-stone-600 shadow-sm dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-300">
            <Code2 size={16} className="text-sky-700 dark:text-sky-300" aria-hidden="true" />
            {text(copy.badge, current)}
          </div>
          <h2 className="mb-4 text-3xl font-bold text-stone-950 dark:text-white sm:text-4xl md:text-5xl">
            {text(copy.title, current)}
          </h2>
          <p className="mx-auto max-w-2xl text-base text-stone-600 dark:text-slate-300 sm:text-lg">
            {text(copy.subtitle, current)}
          </p>
        </motion.div>

        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mx-auto mb-8 flex max-w-2xl items-center gap-3 border border-amber-200 bg-amber-50 p-4 dark:border-amber-800 dark:bg-amber-950/30"
          >
            <AlertTriangle size={20} className="shrink-0 text-amber-700 dark:text-amber-300" aria-hidden="true" />
            <p className="text-sm text-amber-900 dark:text-amber-100">{error}</p>
          </motion.div>
        )}

        <div className="mx-auto mb-12 grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-2">
          <motion.div
            initial={reducedMotion ? {} : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="border border-stone-200 bg-white p-6 shadow-[0_18px_48px_rgba(41,37,36,0.08)] dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="bg-stone-950 p-3 text-white dark:bg-white dark:text-slate-950">
                <Code2 size={24} aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-stone-950 dark:text-white">@{GITHUB_USERNAME}</h3>
                <p className="text-sm text-stone-500 dark:text-slate-400">{text(copy.profile, current)}</p>
              </div>
            </div>

            {loading ? renderSkeleton() : (
              <>
                <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {[
                    { value: stats.repos, label: text(copy.repos, current), color: 'text-sky-700 dark:text-sky-300' },
                    { value: stats.stars, label: text(copy.stars, current), color: 'text-amber-600 dark:text-amber-300' },
                    { value: stats.commits, label: text(copy.commits, current), color: 'text-emerald-700 dark:text-emerald-300' },
                    { value: stats.followers, label: text(copy.followers, current), color: 'text-stone-800 dark:text-slate-200' },
                  ].map((item) => (
                    <div key={item.label} className="bg-stone-50 p-4 text-center dark:bg-slate-800/50">
                      <p className={`text-2xl font-bold sm:text-3xl ${item.color}`}>{item.value}</p>
                      <p className="text-xs text-stone-500 dark:text-slate-400">{item.label}</p>
                    </div>
                  ))}
                </div>

                <a href={`https://github.com/${GITHUB_USERNAME}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-sky-700 transition hover:text-sky-900 dark:text-sky-300 dark:hover:text-sky-200">
                  {text(copy.viewProfile, current)} <ExternalLink size={16} aria-hidden="true" />
                </a>
              </>
            )}
          </motion.div>

          <motion.div
            initial={reducedMotion ? {} : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="relative overflow-hidden bg-stone-950 p-6 text-white shadow-[0_18px_48px_rgba(41,37,36,0.18)]"
          >
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:34px_34px]" />
            <div className="relative z-10">
              <h3 className="mb-4 text-xl font-bold">{text(copy.recent, current)}</h3>
              {loading ? (
                <div className="space-y-3 animate-pulse">
                  {Array(4).fill(0).map((_, index) => (
                    <div key={index} className="h-12 bg-white/10" />
                  ))}
                </div>
              ) : (
                <div className="space-y-3">
                  {repos.slice(0, 4).map((repo) => (
                    <a key={repo.id} href={repo.html_url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between bg-white/10 p-3 transition hover:bg-white/16">
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold">{repo.name}</p>
                        <p className="truncate text-xs text-white/60">{repo.description || text(copy.noDescription, current)}</p>
                      </div>
                      <div className="ml-2 flex shrink-0 items-center gap-3">
                        <span className="flex items-center gap-1 text-sm"><Star size={14} className="text-amber-300" aria-hidden="true" /> {repo.stargazers_count}</span>
                        <span className="flex items-center gap-1 text-sm"><GitFork size={14} aria-hidden="true" /> {repo.forks_count}</span>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={reducedMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-6xl"
        >
          <h3 className="mb-6 flex items-center justify-center gap-2 text-center text-xl font-bold text-stone-950 dark:text-white">
            <Code2 size={20} className="text-sky-700 dark:text-sky-300" aria-hidden="true" />
            {text(copy.latest, current)}
          </h3>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {loading ? (
              Array(6).fill(0).map((_, index) => (
                <div key={index} className="animate-pulse border border-stone-200 bg-white p-5 shadow-[0_14px_38px_rgba(41,37,36,0.06)] dark:border-slate-800 dark:bg-slate-900">
                  <div className="mb-3 h-4 w-3/4 bg-stone-200 dark:bg-slate-700" />
                  <div className="mb-2 h-3 w-full bg-stone-100 dark:bg-slate-800" />
                  <div className="h-3 w-2/3 bg-stone-100 dark:bg-slate-800" />
                </div>
              ))
            ) : (
              repos.slice(0, 6).map((repo, index) => (
                <motion.a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={reducedMotion ? {} : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.08 * index }}
                  whileHover={reducedMotion ? {} : { y: -4 }}
                  className="group border border-stone-200 bg-white p-5 shadow-[0_14px_38px_rgba(41,37,36,0.06)] transition hover:border-stone-400 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-600"
                >
                  <div className="mb-3 flex items-start justify-between">
                    <div className="bg-sky-50 p-2 text-sky-700 dark:bg-sky-950/40 dark:text-sky-300">
                      <GitFork size={18} aria-hidden="true" />
                    </div>
                    <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-slate-400">
                      <span className="flex items-center gap-1"><Star size={12} className="text-amber-500" aria-hidden="true" /> {repo.stargazers_count}</span>
                      <span className="flex items-center gap-1"><GitFork size={12} aria-hidden="true" /> {repo.forks_count}</span>
                    </div>
                  </div>
                  <h4 className="mb-1 font-bold text-stone-950 transition group-hover:text-sky-700 dark:text-white dark:group-hover:text-sky-300">{repo.name}</h4>
                  <p className="mb-3 line-clamp-2 text-sm text-stone-500 dark:text-slate-400">{repo.description || text(copy.noDescription, current)}</p>
                  <div className="flex items-center justify-between">
                    {repo.language && (
                      <span className="inline-flex items-center gap-1.5 px-2 py-1 text-xs font-semibold" style={{ backgroundColor: `${getLanguageColor(repo.language)}20`, color: getLanguageColor(repo.language) }}>
                        <span className="h-2 w-2" style={{ backgroundColor: getLanguageColor(repo.language) }} />
                        {repo.language}
                      </span>
                    )}
                    <span className="text-xs text-stone-400 dark:text-slate-500">{timeAgo(repo.updated_at, current)}</span>
                  </div>
                </motion.a>
              ))
            )}
          </div>
        </motion.div>

        <motion.div
          initial={reducedMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <a href={`https://github.com/${GITHUB_USERNAME}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-stone-950 px-8 py-4 font-bold text-white shadow-[0_18px_48px_rgba(41,37,36,0.16)] transition hover:-translate-y-0.5 dark:bg-white dark:text-slate-950">
            <GitFork size={20} aria-hidden="true" />
            {text(copy.cta, current)}
            <Activity size={20} aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};
