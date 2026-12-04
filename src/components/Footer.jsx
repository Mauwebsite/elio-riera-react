import { useSite } from "../SiteContext";

export default function Footer() {
  const ui = useSite();
  return (
    <>
      {" "}
      <footer>
        <div className="wrap footer-main">
          <a href="#inicio" className="brand">
            <img
              src="./assets/logo.png"
              alt="Elio Riera Garro"
              width="264"
              height="72"
              loading="lazy"
            />
          </a>
          <p>
            {"Defensa con criterio."}
            <br />
            {"Compromiso con usted."}
          </p>
          <div>
            <a
              href="https://www.instagram.com/estudioeliorieragarro"
              target="_blank"
              rel="noopener noreferrer"
            >
              {"Instagram"}
            </a>
            <a
              href="https://www.facebook.com/ElioRieraGarroAbogados"
              target="_blank"
              rel="noopener noreferrer"
            >
              {"Facebook"}
            </a>
            <a
              href="https://www.linkedin.com/in/elio-fernando-riera-garro-a2a660147/"
              target="_blank"
              rel="noopener noreferrer"
            >
              {"LinkedIn"}
            </a>
          </div>
        </div>
        <div className="wrap footer-bottom">
          <span>{"© 2026 Estudio Elio Riera Garro."}</span>
          <button
            type="button"
            id="privacy-open"
            onClick={() => ui.setPrivacyOpen(true)}
          >
            {"Privacidad y uso del sitio"}
          </button>
          <a href="#inicio">{"Volver al inicio"}</a>
        </div>
      </footer>{" "}
    </>
  );
}
