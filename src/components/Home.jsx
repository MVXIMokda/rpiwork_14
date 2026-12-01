import { useState } from 'react';

const paletteStorageKey = 'casa:palette';
const defaultPalette = 'clay';

const palettes = [
  { id: 'sage', label: 'Шалфей' },
  { id: 'clay', label: 'Глина' },
];

const steps = [
  { label: 'Идея', target: 'ideas' },
  { label: 'Подход', target: 'interior' },
  { label: 'Результат', target: 'objects' },
];

function readPalette() {
  try {
    const savedPalette = localStorage.getItem(paletteStorageKey);
    return palettes.some(({ id }) => id === savedPalette) ? savedPalette : defaultPalette;
  } catch {
    return defaultPalette;
  }
}

export function Home() {
  const [palette, setPalette] = useState(readPalette);

  function choosePalette(id) {
    setPalette(id);
    try {
      localStorage.setItem(paletteStorageKey, id);
    } catch {
      // The card still updates when browser storage is unavailable.
    }
  }

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-media">
          <p className="hero-kicker">Создано с вниманием</p>
          <figure className="hero-tile" data-palette={palette}>
            <img src={`${import.meta.env.BASE_URL}images/homeware.webp`} alt="Керамический кувшин и чаша на дубовой тумбе" fetchPriority="high" />
            <span className="tile-number" aria-hidden="true">01</span>
            <figcaption>Создавайте</figcaption>
          </figure>
        </div>
        <div className="hero-content">
          <h1 id="hero-title">Ближе к природе.<br />Ближе к важному.</h1>
          <p>Дерево, керамика и лён для дома. Найдите природные сочетания и выберите то, что подходит именно вам.</p>
          <div className="hero-tools">
            <a className="button button--more" href="#ideas">Подробнее</a>
            <div className="palette" role="group" aria-label="Палитра главной карточки">
              {palettes.map(({ id, label }) => (
                <button key={id} className="swatch" type="button" data-color={id}
                  aria-label={label} aria-pressed={palette === id} title={label}
                  onClick={() => choosePalette(id)}><span aria-hidden="true" /></button>
              ))}
            </div>
          </div>
        </div>
      </section>
      <ol className="steps" aria-label="Этапы">
        {steps.map(({ label, target }, index) => (
          <li key={target}><a href={`#${target}`}><span aria-hidden="true">0{index + 1}</span>{label}</a></li>
        ))}
      </ol>
    </>
  );
}
