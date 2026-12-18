const template = document
  .querySelector("#card-template")
  .content.querySelector(".card");

const getTemplate = () => template.cloneNode(true);

export const likeCard = (button) => {
  const liked = button.classList.toggle("card__like-button_is-active");
  button.setAttribute("aria-pressed", String(liked));
  button.setAttribute("aria-label", liked ? "Снять лайк" : "Поставить лайк");
};

export const deleteCard = (card) => card.remove();

export const createCard = (data, { onPreview, onLike, onDelete }) => {
  const card = getTemplate();
  const title = card.querySelector(".card__title");
  const photo = card.querySelector(".card__image");
  const preview = card.querySelector(".card__preview");
  const likeButton = card.querySelector(".card__like-button");
  const deleteButton = card.querySelector(".card__control-button_type_delete");

  title.textContent = data.name;
  title.title = data.name;
  card.querySelector(".card__category").textContent = data.category;
  photo.alt = data.name;
  photo.addEventListener("error", () => {
    photo.hidden = true;
    preview.disabled = true;
    preview.classList.add("card__preview_unavailable");
  });
  photo.src = data.link;
  preview.addEventListener("click", () => onPreview(data));
  likeButton.addEventListener("click", () => onLike(likeButton));
  deleteButton.addEventListener("click", () => onDelete(card));
  return card;
};
