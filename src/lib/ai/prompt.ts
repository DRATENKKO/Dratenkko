export type SupportedLanguage = 'es' | 'en' | 'pt' | 'it';

const facts = 'Sebastian Vargas Bermejo es Analista Programador Computacional de Duoc UC y desarrollador Full Stack chileno ubicado en Santiago. Su experiencia publicada incluye Serviphar con .NET y APIs, I-GO con C# y Entity Framework, Neosoltec con Python y Selenium, y Permify con Django y React. Sus proyectos publicados incluyen ArtMind, Sparedrive, Scrappers Automation, App Mobile Pro, PetOut y Prac. Las tecnologías publicadas incluyen .NET, C#, Python, Django, Selenium, React, TypeScript, Flutter, Dart, SQL, PostgreSQL, Docker y Git.';

const languageName: Record<SupportedLanguage, string> = {
  es: 'español',
  en: 'English',
  pt: 'português',
  it: 'italiano',
};

const quickQuestions: Record<SupportedLanguage, string[]> = {
  es: ['¿Cuál es su experiencia con .NET?', '¿Qué proyectos destacan más?', '¿Cómo puedo contactarlo?'],
  en: ['What is his .NET experience?', 'Which projects stand out most?', 'How can I contact him?'],
  pt: ['Qual é a experiência dele com .NET?', 'Quais projetos se destacam mais?', 'Como posso contatá-lo?'],
  it: ['Qual è la sua esperienza con .NET?', 'Quali progetti si distinguono di più?', 'Come posso contattarlo?'],
};

const welcomeMessage: Record<SupportedLanguage, string> = {
  es: 'Hola. Respondo preguntas sobre Sebastian usando únicamente datos publicados en el portafolio.',
  en: 'Hello. I answer questions about Sebastian using only published portfolio data.',
  pt: 'Olá. Respondo perguntas sobre Sebastian usando apenas dados publicados no portfólio.',
  it: 'Ciao. Rispondo a domande su Sebastian usando solo dati pubblicati nel portfolio.',
};

const placeholder: Record<SupportedLanguage, string> = {
  es: 'Pregunta sobre Sebastian...',
  en: 'Ask about Sebastian...',
  pt: 'Pergunte sobre Sebastian...',
  it: 'Chiedi di Sebastian...',
};

function normalize(language: string): SupportedLanguage {
  return ['en', 'pt', 'it'].includes(language) ? language as SupportedLanguage : 'es';
}

export const buildSystemPrompt = (language: string) => {
  const current = normalize(language);
  return `Responde en ${languageName[current]} usando solo estos datos: ${facts} No inventes métricas, opiniones, recomendaciones ni resultados. Indica claramente cuando un dato no esté disponible.`;
};

export const getQuickQuestions = (language: string) => quickQuestions[normalize(language)];
export const getWelcomeMessage = (language: string) => welcomeMessage[normalize(language)];
export const getCodeBlockMessage = getWelcomeMessage;
export const getErrorFallbackMessage = getWelcomeMessage;
export const getPlaceholder = (language: string) => placeholder[normalize(language)];
