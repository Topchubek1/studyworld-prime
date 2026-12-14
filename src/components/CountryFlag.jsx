import { flags } from '../data/siteContent.js';

export default function CountryFlag({ pageName }) {
  const key = pageName.replace('.html', '');
  const flag = flags[key];
  if (!flag) return null;
  return <span className="country-flag-badge" aria-label={`Флаг: ${key}`}>{flag}</span>;
}
