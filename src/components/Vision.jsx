import { useSite } from "../SiteContext";

export default function Vision() {
  const ui = useSite();
  return (
    <>
      {" "}
      <section
        className="vision-section"
        id="vision"
        aria-labelledby="vision-title"
      >
        <div className="vision-grid wrap">
          <img
            className="vision-portrait"
            src="./assets/vision.webp"
            alt="Retrato de Elio Riera Garro con traje y medalla"
            width="800"
            height="1000"
            loading="lazy"
          />
          <div className="vision-copy">
            <p className="eyebrow" id="vision-title">
              {"NUESTRA VISIÓN"}
            </p>
            <blockquote>
              {
                "“Mi visión es ser reconocido como el mejor abogado penalista y constitucionalista del medio.”"
              }
            </blockquote>
            <p>{"Por una justa causa, nadie se arrepiente de ser valiente."}</p>
            <span className="vision-signature">{"Elio Riera Garro"}</span>
          </div>
          <nav className="vision-links" aria-label="El estudio y sus redes">
            <p className="eyebrow">{"CONECTE CON EL ESTUDIO"}</p>
            <a href="#equipo">
              <span className="link-mark" aria-hidden="true"></span>
              {"Equipo"}
            </a>
            <a
              href="https://elioriera.com/publicaciones/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="link-mark" aria-hidden="true"></span>
              {"Blog"}
            </a>
            <a
              href="https://elioriera.com/prensa/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="link-mark" aria-hidden="true"></span>
              {"Prensa"}
            </a>
            <a href="#contacto">
              <span className="link-mark" aria-hidden="true"></span>
              {"Contacto"}
            </a>
            <a
              href="https://www.tiktok.com/@eliorieragarro"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="link-mark" aria-hidden="true"></span>
              {"TikTok"}
            </a>
            <a
              href="https://www.facebook.com/ElioRieraGarroAbogados"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="link-mark" aria-hidden="true"></span>
              {"Facebook"}
            </a>
            <a
              href="https://www.instagram.com/estudioeliorieragarro"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="link-mark" aria-hidden="true"></span>
              {"Instagram"}
            </a>
          </nav>
        </div>
      </section>{" "}
    </>
  );
}
