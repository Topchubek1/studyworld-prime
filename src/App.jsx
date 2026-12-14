import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import PageRoute from './pages/PageRoute.jsx';
import WhatsAppButton from './components/WhatsAppButton.jsx';
import { styles } from './styles/siteStyles.js';

export default function App() {
  return (
    <BrowserRouter>
      <style>{styles + `\n.back-button{position:fixed;left:22px;bottom:22px;z-index:9998;display:inline-flex;align-items:center;gap:9px;padding:12px 17px;border:1px solid rgba(111,244,223,.38);border-radius:999px;background:rgba(10,25,48,.94);color:#eaf8ff;text-decoration:none;font-size:14px;font-weight:700;box-shadow:0 10px 28px #0005;backdrop-filter:blur(14px);cursor:pointer;transition:transform .2s,border-color .2s}.back-button:hover{transform:translateX(-3px);border-color:#6ff4df}.back-button span{font-size:21px;line-height:1}.country-flag-badge{display:inline-flex;font-size:64px;margin-bottom:12px;filter:drop-shadow(0 8px 20px #0006)}.cards article h3{margin-top:0}@media(max-width:600px){.back-button{left:12px;bottom:12px;padding:10px 14px;font-size:13px}}`} </style>
      <Routes>
        <Route path="/" element={<PageRoute />} />
        <Route path="/:slug" element={<PageRoute />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <WhatsAppButton />
    </BrowserRouter>
  );
}
