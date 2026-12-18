const showInputError = (formElement, inputElement, errorMessage, settings) => {
  const error = formElement.querySelector(`#${inputElement.id}-error`);
  error.textContent = errorMessage;
  error.classList.add(settings.errorClass);
  inputElement.classList.add(settings.inputErrorClass);
  inputElement.setAttribute("aria-invalid", "true");
};

const hideInputError = (formElement, inputElement, settings) => {
  const error = formElement.querySelector(`#${inputElement.id}-error`);
  error.textContent = "";
  error.classList.remove(settings.errorClass);
  inputElement.classList.remove(settings.inputErrorClass);
  inputElement.removeAttribute("aria-invalid");
};

const checkInputValidity = (formElement, inputElement, settings) => {
  // При исправлении значения снимаем предыдущую пользовательскую ошибку.
  inputElement.setCustomValidity(
    inputElement.validity.patternMismatch
      ? inputElement.dataset.errorMessage
      : "",
  );
  if (inputElement.validity.valid) {
    hideInputError(formElement, inputElement, settings);
  } else {
    showInputError(
      formElement,
      inputElement,
      inputElement.validationMessage,
      settings,
    );
  }
};

const hasInvalidInput = (inputList) =>
  inputList.some((input) => !input.validity.valid);

const disableSubmitButton = (buttonElement, settings) => {
  buttonElement.disabled = true;
  buttonElement.classList.add(settings.inactiveButtonClass);
};

const enableSubmitButton = (buttonElement, settings) => {
  buttonElement.disabled = false;
  buttonElement.classList.remove(settings.inactiveButtonClass);
};

const toggleButtonState = (inputList, buttonElement, settings) => {
  if (hasInvalidInput(inputList)) {
    disableSubmitButton(buttonElement, settings);
  } else {
    enableSubmitButton(buttonElement, settings);
  }
};

const setEventListeners = (formElement, settings) => {
  const inputList = Array.from(
    formElement.querySelectorAll(settings.inputSelector),
  );
  const button = formElement.querySelector(settings.submitButtonSelector);
  toggleButtonState(inputList, button, settings);
  inputList.forEach((input) => {
    input.addEventListener("input", () => {
      checkInputValidity(formElement, input, settings);
      toggleButtonState(inputList, button, settings);
    });
  });
};

export const clearValidation = (formElement, settings) => {
  formElement.querySelectorAll(settings.inputSelector).forEach((input) => {
    input.setCustomValidity("");
    hideInputError(formElement, input, settings);
  });
  disableSubmitButton(
    formElement.querySelector(settings.submitButtonSelector),
    settings,
  );
};

export const enableValidation = (settings) => {
  document.querySelectorAll(settings.formSelector).forEach((form) => {
    setEventListeners(form, settings);
  });
};
