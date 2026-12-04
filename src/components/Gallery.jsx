import { useSite } from "../SiteContext";

export default function Gallery() {
  const ui = useSite();
  return (
    <>
      {" "}
      <section
        className="section gallery-section"
        id="galeria"
        aria-labelledby="gallery-title"
      >
        <div className="wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{"TRAYECTORIA EN IMÁGENES"}</p>
              <h2 id="gallery-title">
                {"Momentos que forman"}
                <br />
                {"parte del camino."}
              </h2>
            </div>
            <p>
              {
                "Patrocinio legal, actividad profesional y participación académica. Una mirada al archivo del estudio."
              }
            </p>
          </div>
          <div
            className="gallery-track"
            id="gallery-track"
            tabIndex="0"
            aria-label="Galería de trayectoria; deslice para ver más fotos"
            ref={ui.galleryRef}
            onScroll={ui.updateGallery}
          >
            <figure className="gallery-item">
              <a
                href="./assets/gallery/IMG_6381.webp"
                data-gallery="0"
                aria-label="Ampliar foto 1: Encuentro de Elio Riera con Alberto Fujimori"
                onClick={(event) => {
                  event.preventDefault();
                  ui.openPhoto(0, event.currentTarget);
                }}
              >
                <img
                  src="./assets/gallery/IMG_6381.webp"
                  alt="Encuentro de Elio Riera con Alberto Fujimori"
                  width="1173"
                  height="682"
                  loading="lazy"
                />
                <span className="expand-photo" aria-hidden="true">
                  <svg
                    viewbox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"></path>
                  </svg>
                </span>
              </a>
              <figcaption>
                <span>{"01"}</span>
                {"Patrocinio legal"}
              </figcaption>
            </figure>
            <figure className="gallery-item">
              <a
                href="./assets/gallery/foto-1.webp"
                data-gallery="1"
                aria-label="Ampliar foto 2: Elio Riera durante una intervención profesional"
                onClick={(event) => {
                  event.preventDefault();
                  ui.openPhoto(1, event.currentTarget);
                }}
              >
                <img
                  src="./assets/gallery/foto-1.webp"
                  alt="Elio Riera durante una intervención profesional"
                  width="1400"
                  height="788"
                  loading="lazy"
                />
                <span className="expand-photo" aria-hidden="true">
                  <svg
                    viewbox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"></path>
                  </svg>
                </span>
              </a>
              <figcaption>
                <span>{"02"}</span>
                {"Actividad profesional"}
              </figcaption>
            </figure>
            <figure className="gallery-item">
              <a
                href="./assets/gallery/interv.webp"
                data-gallery="2"
                aria-label="Ampliar foto 3: Elio Riera en una exposición ante el público"
                onClick={(event) => {
                  event.preventDefault();
                  ui.openPhoto(2, event.currentTarget);
                }}
              >
                <img
                  src="./assets/gallery/interv.webp"
                  alt="Elio Riera en una exposición ante el público"
                  width="786"
                  height="576"
                  loading="lazy"
                />
                <span className="expand-photo" aria-hidden="true">
                  <svg
                    viewbox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"></path>
                  </svg>
                </span>
              </a>
              <figcaption>
                <span>{"03"}</span>
                {"Participación institucional"}
              </figcaption>
            </figure>
            <figure className="gallery-item">
              <a
                href="./assets/gallery/IMG_6382.webp"
                data-gallery="3"
                aria-label="Ampliar foto 4: Fotografía de archivo de Elio Riera con Alberto Fujimori"
                onClick={(event) => {
                  event.preventDefault();
                  ui.openPhoto(3, event.currentTarget);
                }}
              >
                <img
                  src="./assets/gallery/IMG_6382.webp"
                  alt="Fotografía de archivo de Elio Riera con Alberto Fujimori"
                  width="1280"
                  height="720"
                  loading="lazy"
                />
                <span className="expand-photo" aria-hidden="true">
                  <svg
                    viewbox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"></path>
                  </svg>
                </span>
              </a>
              <figcaption>
                <span>{"04"}</span>
                {"Trayectoria legal"}
              </figcaption>
            </figure>
            <figure className="gallery-item">
              <a
                href="./assets/gallery/foto-2.webp"
                data-gallery="4"
                aria-label="Ampliar foto 5: Elio Riera durante una exposición"
                onClick={(event) => {
                  event.preventDefault();
                  ui.openPhoto(4, event.currentTarget);
                }}
              >
                <img
                  src="./assets/gallery/foto-2.webp"
                  alt="Elio Riera durante una exposición"
                  width="1400"
                  height="788"
                  loading="lazy"
                />
                <span className="expand-photo" aria-hidden="true">
                  <svg
                    viewbox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"></path>
                  </svg>
                </span>
              </a>
              <figcaption>
                <span>{"05"}</span>
                {"Rigor y compromiso"}
              </figcaption>
            </figure>
            <figure className="gallery-item">
              <a
                href="./assets/gallery/IMG_5116-3.webp"
                data-gallery="5"
                aria-label="Ampliar foto 6: Elio Riera durante una conferencia en el Colegio de Abogados de Lima"
                onClick={(event) => {
                  event.preventDefault();
                  ui.openPhoto(5, event.currentTarget);
                }}
              >
                <img
                  src="./assets/gallery/IMG_5116-3.webp"
                  alt="Elio Riera durante una conferencia en el Colegio de Abogados de Lima"
                  width="1400"
                  height="1050"
                  loading="lazy"
                />
                <span className="expand-photo" aria-hidden="true">
                  <svg
                    viewbox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"></path>
                  </svg>
                </span>
              </a>
              <figcaption>
                <span>{"06"}</span>
                {"Vida académica"}
              </figcaption>
            </figure>
          </div>
          <div className="gallery-toolbar">
            <p>{"Seleccione una fotografía para ampliarla."}</p>
            <div className="gallery-buttons">
              <button
                id="gallery-prev"
                type="button"
                aria-label="Fotos anteriores"
                aria-controls="gallery-track"
                onClick={() => ui.moveGallery(-1)}
                disabled={ui.galleryStart}
              >
                <svg
                  viewbox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path d="m14 6-6 6 6 6"></path>
                </svg>
              </button>
              <span id="gallery-position" aria-live="polite">
                {ui.galleryIndex + 1} / {ui.photoCount}
              </span>
              <button
                id="gallery-next"
                type="button"
                aria-label="Fotos siguientes"
                aria-controls="gallery-track"
                onClick={() => ui.moveGallery(1)}
                disabled={ui.galleryEnd}
              >
                <svg
                  viewbox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path d="m10 6 6 6-6 6"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>{" "}
    </>
  );
}
