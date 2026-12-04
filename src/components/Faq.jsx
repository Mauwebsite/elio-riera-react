import { useSite } from "../SiteContext";

export default function Faq() {
  const ui = useSite();
  return (
    <>
      {" "}
      <section className="section faq">
        <div className="wrap faq-grid">
          <div>
            <p className="eyebrow">{"ANTES DE CONTACTARNOS"}</p>
            <h2>
              {"Resolvamos"}
              <br />
              {"lo esencial."}
            </h2>
          </div>
          <div>
            <details>
              <summary>
                {"¿Cómo solicito una consulta?"}
                <span>{"+"}</span>
              </summary>
              <p>
                {
                  "Puede abrir WhatsApp desde cualquiera de los botones de la web o llamar al +51 967 302 680. El equipo coordinará con usted la atención y sus condiciones."
                }
              </p>
            </details>
            <details>
              <summary>
                {"¿Puedo consultar por un asunto urgente?"}
                <span>{"+"}</span>
              </summary>
              <p>
                {
                  "Para coordinar una atención urgente, llame directamente al estudio y explique que necesita asistencia prioritaria. La atención está sujeta a disponibilidad."
                }
              </p>
            </details>
            <details>
              <summary>
                {"¿La consulta tiene un costo?"}
                <span>{"+"}</span>
              </summary>
              <p>
                {
                  "Consulte los honorarios y el alcance de la atención directamente con el estudio antes de confirmar la cita."
                }
              </p>
            </details>
            <details>
              <summary>
                {"¿Dónde se encuentra el estudio?"}
                <span>{"+"}</span>
              </summary>
              <p>
                {
                  "En Av. Javier Prado Este 6714, oficina 201, La Molina, Lima. Coordine su cita antes de asistir."
                }
              </p>
            </details>
            <details>
              <summary>
                {"¿Soy periodista o tengo una invitación académica?"}
                <span>{"+"}</span>
              </summary>
              <p>
                {
                  "Para prensa, contacte a Karolina Horna, responsable de comunicaciones: "
                }
                <a href="mailto:khorna@elioriera.com">
                  {"khorna@elioriera.com"}
                </a>
                {" o "}
                <a href="tel:+51908867531">{"+51 908 867 531"}</a>
                {
                  ". Para asuntos académicos, seleccione esa opción en la solicitud de consulta."
                }
              </p>
            </details>
          </div>
        </div>
      </section>{" "}
    </>
  );
}
