export function SectionPage({ section }) {
  return (
    <section className="section-page" aria-labelledby="section-title">
      <h1 id="section-title">{section.title}</h1>
      <p className="section-lead">{section.text}</p>
      {section.entries.length > 0 && (
        <ul className="entry-grid">
          {section.entries.map(([title, description]) => (
            <li key={title}>
              <h2>{title}</h2>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      )}
      <a className="button button--more" href="#home">На главную</a>
    </section>
  );
}
