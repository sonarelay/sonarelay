export function detectLanguage(systemLanguage: string): 'ru' | 'en' {
  const base = systemLanguage.toLowerCase().split(/[-_]/)[0];
  return base === 'ru' ? 'ru' : 'en';
}
