let activePopup = null;
let previousFocus = null;

const handleKeyDown = (event) => {
  if (event.key === "Escape") {
    closeModalWindow(activePopup);
  } else if (event.key === "Tab") {
    const controls = activePopup.querySelectorAll(
      'button:enabled, input:enabled, [tabindex="0"]:not([hidden])',
    );
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
};

export const openModalWindow = (popup) => {
  if (activePopup) closeModalWindow(activePopup);
  previousFocus = document.activeElement;
  activePopup = popup;
  popup.scrollTop = 0;
  popup.classList.add("popup_is-opened");
  document.body.classList.add("page_locked");
  document.addEventListener("keydown", handleKeyDown);
  (popup.querySelector("input") || popup.querySelector(".popup__close")).focus({
    preventScroll: true,
  });
};

export const closeModalWindow = (popup) => {
  if (activePopup !== popup) return;
  popup.classList.remove("popup_is-opened");
  document.body.classList.remove("page_locked");
  document.removeEventListener("keydown", handleKeyDown);
  activePopup = null;
  previousFocus?.focus({ preventScroll: true });
  previousFocus = null;
};

export const setCloseModalWindowEventListeners = (popup) => {
  const closeButton = popup.querySelector(".popup__close");
  closeButton.addEventListener("click", () => closeModalWindow(popup));
  popup.addEventListener("click", (event) => {
    if (event.target === popup) closeModalWindow(popup);
  });
};
