import es from './es.json';
import en from './en.json';
import pt from './pt.json';
import it from './it.json';
import ar from './ar.json';
import zh from './zh.json';
import fr from './fr.json';
import de from './de.json';

export const locales = { es, en, pt, it, ar, zh, fr, de } as const;
export type Locale = keyof typeof locales;
export const defaultLocale: Locale = 'es';
export const rtlLocales: Locale[] = ['ar'];
export const localeMeta: Record<Locale, { name: string; flag: string; lang: string }> = {
  es: { name: 'Español', flag: 'cl', lang: 'es-CL' }, en: { name: 'English', flag: 'gb', lang: 'en-GB' },
  pt: { name: 'Português', flag: 'br', lang: 'pt-BR' }, it: { name: 'Italiano', flag: 'it', lang: 'it-IT' },
  ar: { name: 'العربية', flag: 'sa', lang: 'ar-SA' }, zh: { name: '中文', flag: 'cn', lang: 'zh-CN' },
  fr: { name: 'Français', flag: 'fr', lang: 'fr-FR' }, de: { name: 'Deutsch', flag: 'de', lang: 'de-DE' },
};
