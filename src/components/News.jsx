import { useSite } from "../SiteContext";

export default function News() {
  const ui = useSite();
  return (
    <>
      {" "}
      <section className="section news" id="actualidad">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow">
                {"04 / ACTUALIDAD Y PENSAMIENTO JURÍDICO"}
              </p>
              <h2>
                {"Una voz presente."}
                <br />
                {"Dentro y fuera del tribunal."}
              </h2>
            </div>
            <a
              className="text-link dark"
              href="https://elioriera.com/publicaciones/"
              target="_blank"
              rel="noopener noreferrer"
            >
              {"Explorar el archivo de publicaciones"}
            </a>
          </div>
          <div className="news-grid">
            <a
              className="news-feature"
              href="https://elioriera.com/prensa/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="./assets/academico.webp"
                alt="Elio Riera en una actividad académica"
                width="1024"
                height="751"
                loading="lazy"
              />
              <div>
                <p className="eyebrow">{"ENTREVISTAS Y CONFERENCIAS"}</p>
                <h3>
                  {"El derecho también"}
                  <br />
                  {"se explica."}
                </h3>
                <span className="text-link">{"Ver presencia en medios"}</span>
              </div>
            </a>
            <div className="news-list">
              <article>
                <p className="eyebrow">{"ARCHIVO · OCTUBRE 2024"}</p>
                <h3>
                  <a
                    href="https://elioriera.com/noticias/andres-hurtado-sera-colaborador-eficaz-elio-riera-no-descarta-que-chibolin-acepte-esta-figura-para-salir-de-la-carcel/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {
                      "Elio Riera analiza la colaboración eficaz en el caso Andrés Hurtado"
                    }
                  </a>
                </h3>
                <p>{"Declaraciones recogidas en el archivo del estudio."}</p>
              </article>
              <article>
                <p className="eyebrow">{"ARCHIVO · SEPTIEMBRE 2024"}</p>
                <h3>
                  <a
                    href="https://elioriera.com/noticias/exabogado-de-fujimori-elio-riera-sera-el-nuevo-defensor-de-chibolin/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {
                      "Patrocinio legal y defensa en procesos de relevancia pública"
                    }
                  </a>
                </h3>
                <p>
                  {
                    "La cobertura de su incorporación a la defensa de Andrés Hurtado."
                  }
                </p>
              </article>
              <article>
                <p className="eyebrow">{"ARTÍCULOS Y ALERTAS LEGALES"}</p>
                <h3>
                  <a
                    href="https://elioriera.com/publicaciones/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {"Análisis jurídico para comprender el contexto"}
                  </a>
                </h3>
                <p>
                  {
                    "Acceda a los artículos y al archivo de noticias del estudio."
                  }
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>{" "}
    </>
  );
}
