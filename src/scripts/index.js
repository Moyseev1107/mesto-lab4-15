import { initialCards } from "./cards.js";
import { createCard, deleteCard, likeCard } from "./components/card.js";
import {
  openModalWindow,
  closeModalWindow,
  setCloseModalWindowEventListeners,
} from "./components/modal.js";
import { enableValidation, clearValidation } from "./components/validation.js";
import { initFavoriteCards } from "./components/favoriteCards.js";

const validationSettings = {
  formSelector: ".popup__form",
  inputSelector: ".popup__input",
  submitButtonSelector: ".popup__button",
  inactiveButtonClass: "popup__button_disabled",
  inputErrorClass: "popup__input_type_error",
  errorClass: "popup__error_visible",
};

const profileTitle = document.querySelector(".profile__title");
const profileDescription = document.querySelector(".profile__description");
const avatarButton = document.querySelector(".profile__image");
const editButton = document.querySelector(".profile__edit-button");
const addButton = document.querySelector(".profile__add-button");
const cardList = document.querySelector(".places__list");

const profilePopup = document.querySelector(".popup_type_edit");
const cardPopup = document.querySelector(".popup_type_new-card");
const avatarPopup = document.querySelector(".popup_type_edit-avatar");
const imagePopup = document.querySelector(".popup_type_image");
const image = imagePopup.querySelector(".popup__image");
const caption = imagePopup.querySelector(".popup__caption");

const profileForm = document.forms["edit-profile"];
const cardForm = document.forms["new-place"];
const avatarForm = document.forms["edit-avatar"];
const nameInput = profileForm.elements["user-name"];
const descriptionInput = profileForm.elements["user-description"];
const placeInput = cardForm.elements["place-name"];
const linkInput = cardForm.elements["place-link"];
const categoryInput = cardForm.elements["place-category"];
const avatarInput = avatarForm.elements["user-avatar"];

const openPhoto = ({ name, link }) => {
  image.src = link;
  image.alt = name;
  caption.textContent = name;
  openModalWindow(imagePopup);
};

const cardHandlers = {
  onPreview: openPhoto,
  onLike: (button) => {
    likeCard(button);
    favorites.updateCards();
  },
  onDelete: (card) => {
    deleteCard(card);
    favorites.updateCards();
  },
};

const openProfile = () => {
  nameInput.value = profileTitle.textContent;
  descriptionInput.value = profileDescription.textContent;
  clearValidation(profileForm, validationSettings);
  openModalWindow(profilePopup);
};

const resetForm = (form) => {
  form.reset();
  clearValidation(form, validationSettings);
};

const saveProfile = () => {
  profileTitle.textContent = nameInput.value;
  profileDescription.textContent = descriptionInput.value;
  closeModalWindow(profilePopup);
};

const addPlace = () => {
  const data = {
    name: placeInput.value,
    link: linkInput.value,
    category: categoryInput.value,
  };
  cardList.prepend(createCard(data, cardHandlers));
  favorites.showAll();
  closeModalWindow(cardPopup);
  resetForm(cardForm);
};

const saveAvatar = () => {
  avatarButton.style.backgroundImage = `url("${new URL(avatarInput.value).href}")`;
  closeModalWindow(avatarPopup);
  resetForm(avatarForm);
};

const listenForSubmit = (form, handler) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (form.checkValidity()) handler();
  });
};

// Vite выдаёт относительный путь в сборке. Полю type="url" нужен полный адрес.
const setupExample = (form, input, photo) => {
  form.querySelector(".popup__example").addEventListener("click", () => {
    input.value = new URL(photo, document.baseURI).href;
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.focus();
  });
};

initialCards.forEach((card) => cardList.append(createCard(card, cardHandlers)));
const favorites = initFavoriteCards(
  cardList,
  document.querySelector(".places__filter"),
  document.querySelector(".places__count"),
  document.querySelector(".places__empty"),
);

document.querySelectorAll(".popup").forEach(setCloseModalWindowEventListeners);
enableValidation(validationSettings);
editButton.addEventListener("click", openProfile);
addButton.addEventListener("click", () => {
  resetForm(cardForm);
  openModalWindow(cardPopup);
});
avatarButton.addEventListener("click", () => {
  resetForm(avatarForm);
  openModalWindow(avatarPopup);
});

listenForSubmit(profileForm, saveProfile);
listenForSubmit(cardForm, addPlace);
listenForSubmit(avatarForm, saveAvatar);
setupExample(cardForm, linkInput, initialCards[5].link);
setupExample(avatarForm, avatarInput, initialCards[0].link);
