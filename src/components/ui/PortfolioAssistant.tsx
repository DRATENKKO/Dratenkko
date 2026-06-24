import { FormEvent, useEffect, useRef, useState } from 'react';
import { ArrowUp, Loader2, MessageSquareText, ShieldCheck, TerminalSquare, X } from 'lucide-react';
import { getPlaceholder, getQuickQuestions, getWelcomeMessage } from '../../lib/ai/prompt';
import { sendChatMessage } from '../../lib/ai/client';

type Message = { role: 'user' | 'assistant'; content: string };
type Props = { language: string; isOpen: boolean; onClose: () => void };
type Lang = 'es' | 'en' | 'pt' | 'it';

const copy = {
  title: {
    es: 'Pregúntame sobre Sebastian',
    en: 'Ask about Sebastian',
    pt: 'Pergunte sobre Sebastian',
    it: 'Chiedi di Sebastian',
  },
  intro: {
    es: 'Responde únicamente con datos publicados del portafolio: experiencia, proyectos, stack y contacto.',
    en: 'Answers only with published portfolio data: experience, projects, stack, and contact.',
    pt: 'Responde apenas com dados publicados no portfólio: experiência, projetos, stack e contato.',
    it: 'Risponde solo con dati pubblicati nel portfolio: esperienza, progetti, stack e contatto.',
  },
  filter: {
    es: 'Filtro activo: solo Sebastian y su portafolio.',
    en: 'Active filter: only Sebastian and his portfolio.',
    pt: 'Filtro ativo: apenas Sebastian e seu portfólio.',
    it: 'Filtro attivo: solo Sebastian e il suo portfolio.',
  },
  loading: {
    es: 'Revisando portafolio...',
    en: 'Checking portfolio...',
    pt: 'Verificando o portfólio...',
    it: 'Controllo il portfolio...',
  },
  error: {
    es: 'No pude responder ahora. Revisa que el Worker de Cloudflare tenga la secret de MiniMax y que /api/chat esté publicado.',
    en: 'I could not answer right now. Check that the Cloudflare Worker has the MiniMax secret and that /api/chat is published.',
    pt: 'Não consegui responder agora. Verifique se o Worker da Cloudflare tem a secret da MiniMax e se /api/chat está publicado.',
    it: 'Non sono riuscito a rispondere ora. Controlla che il Worker Cloudflare abbia la secret MiniMax e che /api/chat sia pubblicato.',
  },
  close: { es: 'Cerrar', en: 'Close', pt: 'Fechar', it: 'Chiudi' },
  send: { es: 'Enviar', en: 'Send', pt: 'Enviar', it: 'Invia' },
} as const;

function lang(language: string): Lang {
  return ['en', 'pt', 'it'].includes(language) ? language as Lang : 'es';
}

export const PortfolioAssistant = ({ language, isOpen, onClose }: Props) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const current = lang(language);

  useEffect(() => {
    if (!isOpen) return;
    if (!messages.length) setMessages([{ role: 'assistant', content: getWelcomeMessage(language) }]);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 80);
    const keydown = (event: KeyboardEvent) => event.key === 'Escape' && onClose();
    window.addEventListener('keydown', keydown);
    return () => { window.clearTimeout(timer); window.removeEventListener('keydown', keydown); };
  }, [isOpen, language, messages.length, onClose]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, loading]);

  const ask = async (value: string) => {
    const question = value.trim();
    if (!question || loading) return;
    const next: Message[] = [...messages, { role: 'user', content: question }];
    setMessages(next);
    setInput('');
    setLoading(true);
    try {
      const answer = await sendChatMessage({ messages: next.slice(-8), maxTokens: 320, temperature: 0.25 });
      setMessages((currentMessages) => [...currentMessages, { role: 'assistant', content: answer }]);
    } catch {
      setMessages((currentMessages) => [...currentMessages, { role: 'assistant', content: copy.error[current] }]);
    } finally {
      setLoading(false);
    }
  };

  const submit = (event: FormEvent) => { event.preventDefault(); void ask(input); };
  if (!isOpen) return null;

  const quickQuestions = getQuickQuestions(language).slice(0, 3);

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-stone-950/45 backdrop-blur-md sm:items-center sm:p-6" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden border border-stone-200 bg-[#fbfaf7] shadow-[0_30px_90px_rgba(12,10,9,0.28)] dark:border-slate-700 dark:bg-slate-950 sm:max-h-[86vh]" role="dialog" aria-modal="true" aria-labelledby="portfolio-assistant-title">
        <header className="border-b border-stone-200 bg-stone-950 px-5 py-5 text-white dark:border-slate-800 sm:px-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-stone-300"><TerminalSquare size={15} /> Asistente SVB</p>
              <h2 id="portfolio-assistant-title" className="mt-3 text-2xl font-semibold">{copy.title[current]}</h2>
              <p className="mt-2 max-w-md text-sm leading-6 text-stone-300">
                {copy.intro[current]}
              </p>
            </div>
            <button onClick={onClose} className="grid h-10 w-10 place-items-center border border-white/15 text-stone-300 transition hover:border-white/40 hover:text-white" aria-label={copy.close[current]}><X size={18} /></button>
          </div>
          <div className="mt-5 flex items-center gap-2 border border-emerald-300/25 bg-emerald-300/10 px-3 py-2 text-xs text-emerald-100">
            <ShieldCheck size={15} />
            {copy.filter[current]}
          </div>
        </header>

        <div ref={listRef} className="min-h-64 flex-1 space-y-4 overflow-y-auto px-5 py-6 sm:px-7" aria-live="polite">
          {messages.map((message, index) => (
            <div key={index} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <p className={`max-w-[86%] border px-4 py-3 text-sm leading-6 shadow-sm ${message.role === 'user'
                ? 'border-stone-950 bg-stone-950 text-white dark:border-white dark:bg-white dark:text-slate-950'
                : 'border-stone-200 bg-white text-stone-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'}`}
              >
                {message.content}
              </p>
            </div>
          ))}
          {loading && (
            <p className="inline-flex items-center gap-2 border border-stone-200 bg-white px-3 py-2 text-sm text-stone-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
              <Loader2 size={16} className="animate-spin" />{copy.loading[current]}
            </p>
          )}
        </div>

        {messages.length <= 1 && (
          <div className="flex flex-wrap gap-2 px-5 pb-4 sm:px-7">
            {quickQuestions.map((question) => (
              <button key={question} onClick={() => void ask(question)} className="border border-stone-300 bg-white px-3 py-2 text-xs font-medium text-stone-700 transition hover:border-stone-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-500">
                {question}
              </button>
            ))}
          </div>
        )}

        <form onSubmit={submit} className="border-t border-stone-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 border border-stone-300 bg-[#fbfaf7] p-2 focus-within:border-stone-700 dark:border-slate-700 dark:bg-slate-950 dark:focus-within:border-slate-300">
            <MessageSquareText size={18} className="ml-2 text-stone-500 dark:text-slate-400" />
            <input ref={inputRef} value={input} onChange={(event) => setInput(event.target.value)} disabled={loading} maxLength={400} placeholder={getPlaceholder(language)} className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm outline-none" />
            <button type="submit" disabled={loading || !input.trim()} className="grid h-10 w-10 place-items-center bg-stone-900 text-white transition disabled:opacity-35 dark:bg-white dark:text-slate-950" aria-label={copy.send[current]}><ArrowUp size={18} /></button>
          </div>
        </form>
      </section>
    </div>
  );
};
