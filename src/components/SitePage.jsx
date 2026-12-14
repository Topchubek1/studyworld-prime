import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { flags, pages } from '../data/siteContent.js';
import BackButton from './BackButton.jsx';

export default function SitePage({ pageName }) {
  const navigate = useNavigate();
  const location = useLocation();
  const page = pages[pageName] || pages['index.html'];

  useEffect(() => {
    document.title = page.title || 'StudyWorld — обучение за рубежом';
    document.documentElement.lang = 'ru';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pageName, page.title]);

  // Keep the original page design/content intact while routing internal links through React Router.
  const html = page.body.replace(/href="([^"]+\.html(?:#[^"]*)?)"/g, (match, href) => {
    const [file, hash] = href.split('#');
    const route = file === 'index.html' ? '/' : `/${file.replace('.html', '')}`;
    return `href="${route}${hash ? `#${hash}` : ''}"`;
  });
  const responsiveHtml = html.replace('<nav>', '<button class="menu-toggle" type="button" aria-label="Открыть меню" aria-expanded="false"><span></span><span></span><span></span></button><nav class="main-nav">');
  const flag = flags[pageName.replace('.html', '')];
  const withFlag = flag && /country-hero/.test(responsiveHtml)
    ? responsiveHtml.replace(/(<section[^>]*class=["'][^"']*country-hero[^"']*["'][^>]*>)/i, `$1<span class="country-flag-badge">${flag}</span>`)
    : responsiveHtml;

  useEffect(() => {
    const handleClick = (event) => {
      const anchor = event.target.closest('a');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('#') || anchor.target === '_blank') return;
      const path = href.split('#')[0].replace(/^\//, '');
      const file = path ? (path.endsWith('.html') ? path : `${path}.html`) : 'index.html';
      if (pages[file]) { event.preventDefault(); navigate(path ? `/${path.replace('.html', '')}` : '/'); }
    };
    const handleMenu = (event) => {
      const toggle = event.target.closest('.menu-toggle');
      if (toggle) {
        const header = toggle.closest('header');
        const isOpen = header?.classList.toggle('menu-open');
        toggle.setAttribute('aria-expanded', String(Boolean(isOpen)));
        return;
      }
      if (event.target.closest('.main-nav a')) {
        const header = event.target.closest('header');
        header?.classList.remove('menu-open');
        header?.querySelector('.menu-toggle')?.setAttribute('aria-expanded', 'false');
      }
    };
    document.addEventListener('click', handleClick);
    document.addEventListener('click', handleMenu);
    return () => { document.removeEventListener('click', handleClick); document.removeEventListener('click', handleMenu); };
  }, [navigate, location.pathname]);

  return (<>
    {pageName !== 'index.html' && <BackButton />}
    <div className="legacy-page" dangerouslySetInnerHTML={{ __html: withFlag }} />
  </>);
}
