import { sections } from '../sections.js';

export function Header({ active }) {
  return (
    <header className="site-header">
      <a className="wordmark" href="#home" aria-label="CASA, главная страница">CASA</a>
      <nav className="menu" aria-label="Основная навигация">
        {sections.map(({ id, label }) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? 'page' : undefined}>{label}</a>
        ))}
      </nav>
      <a className="button button--choose" href="#objects">Выбрать</a>
    </header>
  );
}
