import { useSite } from "../SiteContext";

export default function About() {
  const ui = useSite();
  return (
    <>
      {" "}
      <section className="about section" id="trayectoria">
        <div className="wrap about-grid" id="equipo">
          <div className="about-photo" data-reveal>
            <img
              src="./assets/trayectoria.webp"
              alt="Elio Riera durante una intervención profesional"
              width="600"
              height="600"
              loading="lazy"
            />
            <div className="photo-foot">
              {"EXPERIENCIA QUE SE CONSTRUYE EN LA PRÁCTICA."}
            </div>
          </div>
          <div className="about-copy" data-reveal>
            <p className="eyebrow">{"02 / EL ABOGADO"}</p>
            <h2>
              {"Elio Riera Garro."}
              <br />
              <em>{"Vocación por la defensa."}</em>
            </h2>
            <p>
              {
                "Socio fundador y abogado principal del Estudio Elio Riera Garro. Su trayectoria reúne más de 20 años en el sector legal, con experiencia en derecho penal y corporativo."
              }
            </p>
            <p>
              {
                "Ha ejercido la defensa en procesos de relevancia nacional, entre ellos el del expresidente Alberto Fujimori. Combina el patrocinio legal con la docencia, la investigación y la participación en conferencias."
              }
            </p>
            <details className="bio-details">
              <summary>
                {"Formación y actividad académica "}
                <span aria-hidden="true">{"+"}</span>
              </summary>
              <p>
                {
                  "Abogado y maestro en Derecho de la Empresa por la Universidad Peruana de Ciencias Aplicadas. Su perfil institucional señala especialización en Derecho Penal, Procesal Penal, Constitucional y Derecho Internacional de los Derechos Humanos, y estudios de doctorado en la Universidad San Ignacio de Loyola."
                }
              </p>
              <p>
                {
                  "Se ha desempeñado como catedrático en la UPC y la Universidad César Vallejo, y participa como conferencista nacional e internacional."
                }
              </p>
            </details>
            <div className="signature">
              {"Elio Riera "}
              <span>{"GARRO"}</span>
            </div>
            <a
              className="text-link dark"
              href="https://elioriera.com/elio-riera-garro/"
              target="_blank"
              rel="noopener noreferrer"
            >
              {"Ver perfil institucional completo"}
            </a>
          </div>
        </div>
      </section>{" "}
    </>
  );
}
