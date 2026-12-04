import { useSite } from "../SiteContext";

export default function Hero() {
  const ui = useSite();
  return (
    <>
      {" "}
      <section className="hero" id="inicio">
        <div className="hero-grid wrap">
          <div className="hero-copy">
            <p className="eyebrow">
              <span></span>
              {" ABOGADO PENALISTA · LIMA, PERÚ"}
            </p>
            <h1>
              {"Su defensa merece"}
              <br />
              <em>{"criterio."}</em>
              <br />
              {"Y compromiso."}
            </h1>
            <p className="hero-intro">
              {"Cada caso exige una estrategia propia. "}
              <br />
              {
                "Defensa penal con rigor, experiencia y un compromiso firme con sus derechos."
              }
            </p>
            <div className="hero-actions">
              <a
                className="button gold"
                href="https://wa.me/51967302680?text=Hola%2C%20quisiera%20solicitar%20una%20consulta%20legal%20con%20el%20estudio%20Elio%20Riera."
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg
                  viewbox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  aria-hidden="true"
                >
                  <path d="M20.4 11.5a8.4 8.4 0 0 1-12.5 7.3L3 20l1.3-4.8a8.4 8.4 0 1 1 16.1-3.7Z"></path>
                  <path d="M8 7.5c0 4.5 4 8.5 8.5 8.5l1-2.3-2.8-1.3-1.2 1.2a9.2 9.2 0 0 1-3.1-3.1l1.1-1.2-1.3-2.8Z"></path>
                </svg>
                {"Conversemos por WhatsApp"}
              </a>
              <a className="text-link" href="#trayectoria">
                {"Conozca a Elio Riera"}
              </a>
            </div>
            <p className="hero-note">
              <svg
                viewbox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="m12 3 7 3v6c0 4-7 9-7 9S5 16 5 12V6Z"></path>
                <path d="m9 12 2 2 4-4"></path>
              </svg>
              {" Atención personal. Trato reservado."}
            </p>
          </div>
          <div className="hero-visual">
            <div className="portrait-frame">
              <img
                className="portrait"
                src="./assets/hero.webp"
                alt="Elio Riera Garro, abogado penalista"
                width="1024"
                height="1280"
                fetchPriority="high"
              />
            </div>
            <div className="portrait-caption">
              <span>{"ELIO RIERA GARRO"}</span>
              <small>{"Socio fundador · Abogado principal"}</small>
            </div>
            <div className="vertical-label">
              {"RIGOR JURÍDICO. DEFENSA ESTRATÉGICA."}
            </div>
          </div>
        </div>
        <div className="hero-bottom wrap">
          <span>{"Una defensa que empieza por escuchar."}</span>
          <a href="#especialidades">
            {"EXPLORE EL ESTUDIO "}
            <span className="scroll-line"></span>
          </a>
        </div>
      </section>{" "}
    </>
  );
}
