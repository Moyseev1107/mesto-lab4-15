// Карточки остаются в списке, поэтому снятие фильтра сохраняет их порядок.
export const initFavoriteCards = (
  list,
  filterButton,
  counter,
  emptyMessage,
) => {
  let onlyFavorites = false;

  const updateCards = () => {
    let count = 0;
    for (const card of list.children) {
      const liked = card.querySelector(".card__like-button_is-active");
      card.hidden = onlyFavorites && !liked;
      if (!card.hidden) count += 1;
    }
    counter.textContent = count;
    emptyMessage.hidden = count > 0;
    emptyMessage.textContent = onlyFavorites
      ? "В избранном пока пусто. Выключите фильтр и нажмите на сердце под фотографией."
      : "Мест пока нет. Нажмите «+», чтобы добавить первое.";
  };

  filterButton.addEventListener("click", () => {
    onlyFavorites = !onlyFavorites;
    filterButton.setAttribute("aria-pressed", String(onlyFavorites));
    updateCards();
  });

  // При добавлении показываем всю ленту, чтобы новая карточка была видна.
  const showAll = () => {
    onlyFavorites = false;
    filterButton.setAttribute("aria-pressed", "false");
    updateCards();
  };

  updateCards();
  return { updateCards, showAll };
};
