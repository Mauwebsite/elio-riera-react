import { useSite } from "../SiteContext";

export default function Specialties() {
  const ui = useSite();
  return (
    <>
      {" "}
      <section className="section practice" id="especialidades">
        <div className="wrap">
          <div className="section-heading" data-reveal>
            <div>
              <p className="eyebrow">{"01 / ÁREAS DE PRÁCTICA"}</p>
              <h2>
                {"La estrategia correcta."}
                <br />
                {"Para su situación."}
              </h2>
            </div>
            <p>
              {"El derecho penal es nuestro eje."}
              <br />
              {
                "Una visión integral permite atender también las necesidades civiles, familiares y empresariales de nuestros clientes."
              }
            </p>
          </div>
          <div className="services">
            <details className="service" open>
              <summary>
                <span className="service-num">{"01"}</span>
                <h3>{"Defensa penal"}</h3>
                <span className="plus" aria-hidden="true"></span>
              </summary>
              <div className="service-body">
                <p>
                  {
                    "Una estrategia de defensa construida sobre el análisis de los hechos y el rigor jurídico."
                  }
                </p>
                <div>
                  <p>
                    {
                      "Asesoría preventiva, planeamiento de estrategias y patrocinio en materia penal y procesal penal."
                    }
                  </p>
                  <a
                    className="text-link dark"
                    href="#contacto"
                    data-service="Derecho penal"
                    onClick={() => ui.chooseService("Derecho penal")}
                  >
                    {"Consultar por esta especialidad"}
                  </a>
                </div>
              </div>
            </details>
            <details className="service">
              <summary>
                <span className="service-num">{"02"}</span>
                <h3>{"Derecho civil"}</h3>
                <span className="plus" aria-hidden="true"></span>
              </summary>
              <div className="service-body">
                <p>
                  {
                    "Claridad jurídica para proteger sus intereses y resolver controversias."
                  }
                </p>
                <div>
                  <p>
                    {
                      "Contratos, nulidad e ineficacia de actos jurídicos, controversias civiles y asuntos sucesorios."
                    }
                  </p>
                  <a
                    className="text-link dark"
                    href="#contacto"
                    data-service="Derecho civil"
                    onClick={() => ui.chooseService("Derecho civil")}
                  >
                    {"Consultar por esta especialidad"}
                  </a>
                </div>
              </div>
            </details>
            <details className="service">
              <summary>
                <span className="service-num">{"03"}</span>
                <h3>{"Derecho de familia"}</h3>
                <span className="plus" aria-hidden="true"></span>
              </summary>
              <div className="service-body">
                <p>
                  {
                    "Acompañamiento legal en decisiones que afectan lo más importante."
                  }
                </p>
                <div>
                  <p>
                    {
                      "Asesoría y patrocinio en controversias familiares, con un enfoque cuidadoso de cada situación."
                    }
                  </p>
                  <a
                    className="text-link dark"
                    href="#contacto"
                    data-service="Derecho de familia"
                    onClick={() => ui.chooseService("Derecho de familia")}
                  >
                    {"Consultar por esta especialidad"}
                  </a>
                </div>
              </div>
            </details>
            <details className="service">
              <summary>
                <span className="service-num">{"04"}</span>
                <h3>{"Derecho registral y empresarial"}</h3>
                <span className="plus" aria-hidden="true"></span>
              </summary>
              <div className="service-body">
                <p>
                  {
                    "Respaldo jurídico para construir y proteger su actividad empresarial."
                  }
                </p>
                <div>
                  <p>
                    {
                      "Orientación desde la constitución de personas jurídicas hasta el desarrollo de sus actividades en el mercado."
                    }
                  </p>
                  <a
                    className="text-link dark"
                    href="#contacto"
                    data-service="Derecho registral"
                    onClick={() => ui.chooseService("Derecho registral")}
                  >
                    {"Consultar por esta especialidad"}
                  </a>
                </div>
              </div>
            </details>
          </div>
        </div>
      </section>{" "}
    </>
  );
}
