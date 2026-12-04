import { useSite } from "../SiteContext";

export default function Process() {
  const ui = useSite();
  return (
    <>
      {" "}
      <section className="section process">
        <div className="wrap">
          <div className="section-heading" data-reveal>
            <div>
              <p className="eyebrow">{"03 / SU PRIMER PASO"}</p>
              <h2>
                {"Hablemos con claridad."}
                <br />
                {"Desde el comienzo."}
              </h2>
            </div>
            <p>
              {"Solicitar una consulta debe ser sencillo."}
              <br />
              {
                "El primer contacto nos permite conocer el motivo de su consulta y coordinar la atención."
              }
            </p>
          </div>
          <div className="steps">
            <article data-reveal>
              <span>{"01"}</span>
              <h3>{"Cuéntenos qué necesita"}</h3>
              <p>
                {
                  "Elija el área de consulta y contacte al estudio por WhatsApp o teléfono."
                }
              </p>
            </article>
            <article data-reveal>
              <span>{"02"}</span>
              <h3>{"Coordinemos una consulta"}</h3>
              <p>
                {
                  "Confirme con el equipo la disponibilidad, modalidad y honorarios de la atención."
                }
              </p>
            </article>
            <article data-reveal>
              <span>{"03"}</span>
              <h3>{"Evaluemos su situación"}</h3>
              <p>
                {
                  "La revisión de su caso permitirá definir el alcance del servicio y los siguientes pasos."
                }
              </p>
            </article>
          </div>
        </div>
      </section>{" "}
    </>
  );
}
