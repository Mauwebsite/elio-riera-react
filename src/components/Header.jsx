import { useSite } from "../SiteContext";

export default function Header() {
  const ui = useSite();
  return (
    <>
      {" "}
      <a className="skip" href="#contenido">
        {"Saltar al contenido"}
      </a>
      <div className="topline">
        <div className="wrap">
          <span>{"ESTUDIO ELIO RIERA GARRO"}</span>
          <span>
            {"Lima, Perú "}
            <i></i>
            <a href="tel:+51967302680">{"+51 967 302 680"}</a>
          </span>
        </div>
      </div>
      <header>
        <div className="nav wrap">
          <a className="brand" href="#inicio" aria-label="Elio Riera, inicio">
            <img
              src="./assets/logo.png"
              alt="Elio Riera Garro"
              width="264"
              height="72"
            />
          </a>
          <nav
            id="navigation"
            aria-label="Navegación principal"
            className={ui.menuOpen ? "open" : ""}
            onClick={ui.closeMenu}
          >
            <a href="#trayectoria">{"El abogado"}</a>
            <a href="#especialidades">{"Especialidades"}</a>
            <a href="#actualidad">{"Actualidad"}</a>
            <a href="#contacto">{"Contacto"}</a>
          </nav>
          <a
            className="button nav-cta"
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
            {"Solicitar consulta"}
          </a>
          <button
            className="menu"
            type="button"
            aria-controls="navigation"
            onClick={ui.toggleMenu}
            aria-expanded={ui.menuOpen}
            aria-label={ui.menuOpen ? "Cerrar menú" : "Abrir menú"}
            ref={ui.menuButtonRef}
          >
            <span></span>
            <span></span>
          </button>
        </div>
      </header>{" "}
    </>
  );
}
