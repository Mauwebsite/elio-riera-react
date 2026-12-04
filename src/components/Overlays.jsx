import { useSite } from "../SiteContext";

export default function Overlays() {
  const ui = useSite();
  return (
    <>
      {" "}
      <a
        className="floating-wa"
        href="https://wa.me/51967302680?text=Hola%2C%20quisiera%20solicitar%20una%20consulta%20legal%20con%20el%20estudio%20Elio%20Riera."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar al estudio por WhatsApp"
      >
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
        <span>{"Hablemos"}</span>
      </a>
      <dialog
        id="photo-dialog"
        aria-label="Fotografía ampliada"
        ref={ui.photoDialogRef}
        onCancel={ui.cancelPhoto}
        onClose={ui.closePhoto}
        onKeyDown={ui.photoKeys}
      >
        <button
          id="photo-close"
          type="button"
          aria-label="Cerrar fotografía ampliada"
          onClick={ui.closePhoto}
        >
          {"×"}
        </button>
        <figure>
          <img
            id="photo-full"
            loading="lazy"
            src={ui.currentPhoto.src}
            alt={ui.currentPhoto.alt}
            width={ui.currentPhoto.width}
            height={ui.currentPhoto.height}
          />
          <figcaption id="photo-caption">{ui.currentPhoto.alt}</figcaption>
        </figure>
        <div className="lightbox-controls">
          <button
            type="button"
            id="photo-prev"
            onClick={() => ui.stepPhoto(-1)}
          >
            {"Anterior"}
          </button>
          <span id="photo-count" aria-live="polite">
            {ui.photoIndex + 1} / {ui.photoCount}
          </span>
          <button type="button" id="photo-next" onClick={() => ui.stepPhoto(1)}>
            {"Siguiente"}
          </button>
        </div>
      </dialog>
      <dialog
        id="privacy"
        aria-labelledby="privacy-title"
        ref={ui.privacyRef}
        onCancel={ui.cancelPrivacy}
        onClose={() => ui.setPrivacyOpen(false)}
      >
        <button
          id="privacy-close"
          type="button"
          aria-label="Cerrar aviso de privacidad"
          onClick={() => ui.setPrivacyOpen(false)}
        >
          {"×"}
        </button>
        <p className="eyebrow">{"INFORMACIÓN DEL SITIO"}</p>
        <h2 id="privacy-title">{"Privacidad y contacto"}</h2>
        <p>
          {
            "Este sitio prepara mensajes de consulta en su navegador. No guarda ni envía los datos del formulario a un servidor. El mensaje solo se comparte con el estudio cuando usted decide enviarlo desde WhatsApp, servicio sujeto a sus propias políticas."
          }
        </p>
        <p>
          {
            "No se utilizan cookies de analítica ni publicidad. El proveedor de alojamiento puede procesar datos técnicos necesarios para servir la web. Los enlaces externos abren servicios de terceros."
          }
        </p>
        <p>
          {
            "El contenido es informativo. Una solicitud de consulta no confirma una cita ni constituye la contratación de un servicio. Para coordinar condiciones o consultar sobre el tratamiento de sus datos, escriba a "
          }
          <a href="mailto:informes@elioriera.com">{"informes@elioriera.com"}</a>
          {"."}
        </p>
      </dialog>{" "}
    </>
  );
}
