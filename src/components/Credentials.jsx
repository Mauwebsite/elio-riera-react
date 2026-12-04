import { useSite } from "../SiteContext";

export default function Credentials() {
  const ui = useSite();
  return (
    <>
      {" "}
      <section className="credentials" aria-label="Trayectoria destacada">
        <div className="wrap credential-grid">
          <div>
            <strong>
              {"20"}
              <span>{"+"}</span>
            </strong>
            <p>
              {"Años de práctica"}
              <br />
              {"en el sector legal"}
            </p>
          </div>
          <div>
            <strong>{"UPC"}</strong>
            <p>
              {"Abogado y maestro"}
              <br />
              {"en Derecho de la Empresa"}
            </p>
          </div>
          <div>
            <strong>{"Defensa penal"}</strong>
            <p>
              {"Experiencia en procesos"}
              <br />
              {"de relevancia nacional"}
            </p>
          </div>
          <div>
            <strong>{"Lima, Perú"}</strong>
            <p>
              {"Estudio jurídico"}
              <br />
              {"en La Molina"}
            </p>
          </div>
        </div>
      </section>{" "}
    </>
  );
}
