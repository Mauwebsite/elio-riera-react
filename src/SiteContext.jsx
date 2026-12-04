import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useCallback,
} from "react";
import { galleryPhotos, WHATSAPP_NUMBER } from "./data";

const SiteContext = createContext(null);
export const useSite = () => useContext(SiteContext);

export function SiteProvider({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const [fields, setFields] = useState({
    name: "",
    area: "Derecho penal",
    modality: "Por coordinar",
  });
  const [messageUrl, setMessageUrl] = useState("");
  const readyLinkRef = useRef(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const privacyRef = useRef(null);
  const [photoOpen, setPhotoOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);
  const photoDialogRef = useRef(null);
  const photoOpenerRef = useRef(null);
  const galleryRef = useRef(null);
  const [galleryState, setGalleryState] = useState({
    index: 0,
    start: true,
    end: false,
  });

  const updateGallery = useCallback(() => {
    const track = galleryRef.current;
    if (!track?.firstElementChild) return;
    const step =
      track.firstElementChild.getBoundingClientRect().width +
      parseFloat(getComputedStyle(track).columnGap);
    setGalleryState({
      index: Math.round(track.scrollLeft / step),
      start: track.scrollLeft < 2,
      end: track.scrollLeft + track.clientWidth >= track.scrollWidth - 2,
    });
  }, []);

  useEffect(() => {
    updateGallery();
    const observer = new ResizeObserver(updateGallery);
    if (galleryRef.current) observer.observe(galleryRef.current);
    return () => observer.disconnect();
  }, [updateGallery]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useEffect(() => {
    if (messageUrl) readyLinkRef.current?.focus();
  }, [messageUrl]);
  useEffect(() => {
    const dialog = privacyRef.current;
    if (privacyOpen && !dialog.open) dialog.showModal();
    if (!privacyOpen && dialog.open) dialog.close();
  }, [privacyOpen]);
  useEffect(() => {
    const dialog = photoDialogRef.current;
    if (photoOpen && !dialog.open) dialog.showModal();
    if (!photoOpen && dialog.open) {
      dialog.close();
      photoOpenerRef.current?.focus();
    }
  }, [photoOpen]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting) return;
          target.animate(
            [
              { opacity: 0.3, transform: "translateY(20px)" },
              { opacity: 1, transform: "translateY(0)" },
            ],
            { duration: 700, easing: "cubic-bezier(.22,1,.36,1)" },
          );
          observer.unobserve(target);
        });
      },
      { threshold: 0.12 },
    );
    document
      .querySelectorAll("[data-reveal]")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const editField = (key, value) => {
    setFields((old) => ({ ...old, [key]: value }));
    setMessageUrl("");
  };
  const prepareMessage = (event) => {
    event.preventDefault();
    const name = fields.name.trim();
    const message = `Hola${name ? ", soy " + name : ""}. Quisiera solicitar una consulta con el estudio Elio Riera.\nÁrea: ${fields.area}.\nModalidad de preferencia: ${fields.modality}.\n¿Podrían indicarme disponibilidad y honorarios?`;
    setMessageUrl(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
    );
  };
  const moveGallery = (direction) => {
    const track = galleryRef.current;
    const step =
      track.firstElementChild.getBoundingClientRect().width +
      parseFloat(getComputedStyle(track).columnGap);
    track.scrollBy({
      left: direction * step,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  };
  const stepPhoto = (direction) =>
    setPhotoIndex(
      (old) => (old + direction + galleryPhotos.length) % galleryPhotos.length,
    );
  const closePhoto = () => setPhotoOpen(false);
  const value = {
    ...fields,
    menuOpen,
    menuButtonRef,
    toggleMenu: () => setMenuOpen((old) => !old),
    closeMenu: () => setMenuOpen(false),
    editField,
    chooseService: (area) => editField("area", area),
    prepareMessage,
    messageUrl,
    readyLinkRef,
    privacyRef,
    setPrivacyOpen,
    cancelPrivacy: (e) => {
      e.preventDefault();
      setPrivacyOpen(false);
    },
    galleryRef,
    updateGallery,
    moveGallery,
    galleryIndex: galleryState.index,
    galleryStart: galleryState.start,
    galleryEnd: galleryState.end,
    photoDialogRef,
    photoIndex,
    photoCount: galleryPhotos.length,
    currentPhoto: galleryPhotos[photoIndex],
    closePhoto,
    stepPhoto,
    openPhoto: (index, opener) => {
      photoOpenerRef.current = opener;
      setPhotoIndex(index);
      setPhotoOpen(true);
    },
    cancelPhoto: (e) => {
      e.preventDefault();
      closePhoto();
    },
    photoKeys: (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        stepPhoto(e.key === "ArrowRight" ? 1 : -1);
      }
    },
  };
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}
