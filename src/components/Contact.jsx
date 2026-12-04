import { useSite } from "../SiteContext";

export default function Contact() {
  const ui = useSite();
  return (
    <>
      {" "}
      <section className="section contact" id="contacto">
        <div className="wrap contact-grid">
          <div>
            <p className="eyebrow">{"05 / CONTACTO DIRECTO"}</p>
            <h2>
              {"Su próximo paso"}
              <br />
              {"empieza con una"}
              <br />
              <em>{"conversación."}</em>
            </h2>
            <p className="contact-intro">
              {"Solicite una consulta con el estudio."}
              <br />
              {"Estamos para escuchar su situación."}
            </p>
            <a className="phone" href="tel:+51967302680">
              {"+51 967 302 680"}
            </a>
            <a className="mail" href="mailto:informes@elioriera.com">
              {"informes@elioriera.com"}
            </a>
            <div className="address">
              <p>{"VISÍTENOS CON CITA PREVIA"}</p>
              <span>
                {"Av. Javier Prado Este 6714, oficina 201"}
                <br />
                {"La Molina, Lima, Perú"}
              </span>
              <a
                className="text-link"
                href="https://www.google.com/maps/search/?api=1&query=Av.+Javier+Prado+Este+6714+La+Molina+Lima"
                target="_blank"
                rel="noopener noreferrer"
              >
                {"Ver ubicación en Google Maps"}
              </a>
            </div>
          </div>
          <div className="consult-panel">
            <p className="eyebrow">{"SOLICITAR UNA CONSULTA"}</p>
            <h3>{"¿En qué podemos ayudarle?"}</h3>
            <form id="consult-form" onSubmit={ui.prepareMessage}>
              <label htmlFor="name">
                {"Su nombre "}
                <span>{"(opcional)"}</span>
              </label>
              <input
                id="name"
                name="name"
                autoComplete="given-name"
                maxLength="70"
                placeholder="¿Cómo le llamamos?"
                value={ui.name}
                onChange={(e) => ui.editField("name", e.target.value)}
              />
              <label htmlFor="area">{"Área de consulta"}</label>
              <select
                id="area"
                name="area"
                value={ui.area}
                onChange={(e) => ui.editField("area", e.target.value)}
              >
                <option>{"Derecho penal"}</option>
                <option>{"Derecho civil"}</option>
                <option>{"Derecho de familia"}</option>
                <option>{"Derecho registral"}</option>
                <option>{"Asuntos académicos"}</option>
                <option>{"Otra consulta"}</option>
              </select>
              <label htmlFor="modality">{"Modalidad de preferencia"}</label>
              <select
                id="modality"
                name="modality"
                value={ui.modality}
                onChange={(e) => ui.editField("modality", e.target.value)}
              >
                <option>{"Por coordinar"}</option>
                <option>{"Presencial"}</option>
                <option>{"Virtual"}</option>
              </select>
              <p className="form-note">
                {
                  "Solo prepararemos un mensaje de contacto. Podrá revisarlo y enviarlo desde WhatsApp. Evite incluir detalles sensibles por este medio."
                }
              </p>
              <button className="button gold" type="submit">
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
                {" Preparar consulta por WhatsApp"}
              </button>
              <p className="form-status" id="form-status" role="status">
                {ui.messageUrl
                  ? "Su mensaje está preparado. Ábralo en WhatsApp para revisarlo y enviarlo."
                  : ""}
              </p>
              <a
                className="button ready-link"
                id="ready-link"
                target="_blank"
                rel="noopener noreferrer"
                href={ui.messageUrl || undefined}
                hidden={!ui.messageUrl}
                ref={ui.readyLinkRef}
              >
                {"Abrir WhatsApp y revisar mensaje"}
              </a>
              <p className="small-note">
                {"Disponibilidad y honorarios a confirmar con el estudio."}
              </p>
            </form>
          </div>
        </div>
      </section>{" "}
    </>
  );
}
