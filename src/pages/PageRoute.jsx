import { useParams } from 'react-router-dom';
import SitePage from '../components/SitePage.jsx';
import { pages } from '../data/siteContent.js';

const aliases = { home: 'index.html', index: 'index.html', application: 'application.html', admission: 'application.html' };
export default function PageRoute() {
  const { slug = 'home' } = useParams();
  const pageName = aliases[slug] || `${slug}.html`;
  const resolved = pages[pageName] ? pageName : 'index.html';
  return <SitePage pageName={resolved} />;
}
