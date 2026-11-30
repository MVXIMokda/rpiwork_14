import { StrictMode, useEffect, useRef, useSyncExternalStore } from 'react';
import { createRoot } from 'react-dom/client';
import { Header } from './components/Header.jsx';
import { Home } from './components/Home.jsx';
import { SectionPage } from './components/SectionPage.jsx';
import { sections } from './sections.js';
import './styles.css';

function subscribeToHash(onChange) {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
}

function readSection() {
  return sections.find(({ id }) => `#${id}` === window.location.hash) ?? sections[0];
}

function App() {
  const section = useSyncExternalStore(subscribeToHash, readSection);
  const content = useRef(null);
  const previous = useRef(section);

  useEffect(() => {
    document.title = section.id === 'home' ? 'CASA — предметы для дома' : `${section.label} — CASA`;
    if (previous.current !== section) {
      previous.current = section;
      window.scrollTo(0, 0);
      content.current.focus({ preventScroll: true });
    }
  }, [section]);

  return (
    <div className="shell">
      <a className="skip" href="#main-content" onClick={(event) => {
        event.preventDefault();
        content.current.focus();
      }}>К содержимому</a>
      <Header active={section.id} />
      <main className="main" id="main-content" ref={content} tabIndex={-1}>
        {section.id === 'home' ? <Home /> : <SectionPage section={section} />}
        <footer className="page-footer">ВАРИАНТ 14 / 30</footer>
      </main>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>);
