export function formatProjectCount(count: number, locale: string, found = false): string {
  if (locale === 'sv') return count + (found ? ' projekt hittades' : ' projekt');
  if (locale === 'ru') {
    const category = new Intl.PluralRules('ru').select(count);
    const noun = category === 'one' ? 'проект' : category === 'few' ? 'проекта' : 'проектов';
    return (found ? 'Найдено: ' : '') + count + ' ' + noun;
  }
  return count + (count === 1 ? ' project' : ' projects') + (found ? ' found' : '');
}
