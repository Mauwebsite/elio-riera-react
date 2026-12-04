import { useSite } from "../SiteContext";

export default function Clients() {
  const ui = useSite();
  return (
    <>
      {" "}
      <section
        className="section clients-section"
        id="clientes"
        aria-labelledby="clients-title"
      >
        <div className="wrap">
          <div className="clients-heading">
            <p className="eyebrow">{"RELACIONES CONSTRUIDAS CON COMPROMISO"}</p>
            <h2 id="clients-title">{"Nuestros Clientes"}</h2>
          </div>
          <ul className="clients-grid">
            <li>
              <img
                src="./assets/clients/logo-perumin-alati.png"
                alt="Mining Alati"
                width="200"
                height="46"
                loading="lazy"
              />
            </li>
            <li>
              <img
                src="./assets/clients/petcenter.png"
                alt="Pet Center"
                width="200"
                height="46"
                loading="lazy"
              />
            </li>
            <li>
              <img
                src="./assets/clients/tecnamaq.png"
                alt="Tecnmaq"
                width="200"
                height="46"
                loading="lazy"
              />
            </li>
            <li>
              <img
                src="./assets/clients/trepgosac.png"
                alt="Trepgo S.A.C."
                width="200"
                height="46"
                loading="lazy"
              />
            </li>
            <li>
              <img
                src="./assets/clients/vyd-innova.png"
                alt="V&D Innova"
                width="200"
                height="46"
                loading="lazy"
              />
            </li>
            <li>
              <img
                src="./assets/clients/gruas-y-auxilios.png"
                alt="Grúas & Auxilios"
                width="200"
                height="46"
                loading="lazy"
              />
            </li>
            <li>
              <img
                src="./assets/clients/vice-sac.png"
                alt="Estación de Servicios Vice S.A.C."
                width="200"
                height="46"
                loading="lazy"
              />
            </li>
            <li>
              <img
                src="./assets/clients/mowa.png"
                alt="Mowa"
                width="200"
                height="46"
                loading="lazy"
              />
            </li>
          </ul>
        </div>
      </section>{" "}
    </>
  );
}
