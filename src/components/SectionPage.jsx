export function SectionPage({ section }) {
  return (
    <section className="section-page" aria-labelledby="section-title">
      <h1 id="section-title">{section.title}</h1>
      <p className="section-lead">{section.text}</p>
      {section.id === 'interior' && (
        <figure className="section-photo">
          <img src={`${import.meta.env.BASE_URL}images/interior.webp`} width="960" height="641"
            alt="Гостиная с мягким диваном, деревянным столиком и большими окнами" />
          <figcaption>
            <a href="https://commons.wikimedia.org/wiki/File:Modern_living_room_with_stylish_furniture_and_a_view_of_the_outdoors_in_a_cozy_apartment_setting.jpg">Фото Shixart1985</a>
            {' · '}
            <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>
          </figcaption>
        </figure>
      )}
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
