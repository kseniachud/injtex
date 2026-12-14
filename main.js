const form = document.querySelector(".form");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let isValid = true;

    const nameInput = form.querySelector('[name="name"]');
    const nameField = nameInput.closest(".form__field");
    const nameError = nameField.querySelector(".form__error");
    const value = nameInput.value.trim();
        const RUS = "абвгдеёжзийклмнопрстуфхцчшщъыьэюяА Б В Г Д Е Ё Ж З И Й К Л М Н О П Р С Т У Ф Х Ц Ч Ш Щ Ъ Ы Ь Э Ю Я";
        if (value.length < 2 || value.length > 30) {
        nameField.classList.add("form__field_error");
        nameError.textContent = "Введите имя(минимум 2 символа)";
        isValid = false;
        } else {
            let nameValid = true;
            for (let i = 0; i < value.length; i++) {
                if (!RUS.includes(value[i])) {
                    nameValid = false;
                    break;
                }
            }
            if (!nameValid) {
                nameField.classList.add("form__field_error");
                nameError.textContent = "Имя должно содержать русские буквы";
                isValid = false;
            } else {
                nameField.classList.remove("form__field_error");
                nameError.textContent = "";
            }
        }


    const emailInput = form.querySelector('[name="email"]');
    const emailField = emailInput.closest(".form__field");
    const emailError = emailField.querySelector(".form__error");
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(emailInput.value.trim())) {
      emailField.classList.add("form__field_error");
      emailError.textContent = "Введите корректный email";
      isValid = false;
    } else {
      emailField.classList.remove("form__field_error");
      emailError.textContent = "";
    }

    const phoneInput = form.querySelector('[name="phone"]');
    const phoneField = phoneInput.closest(".form__field");
    const phoneError = phoneField.querySelector(".form__error");
    const phoneRegex = /^[\d\s\-()+]{10,18}$/;
    const phoneValue = phoneInput.value.trim();

    if (phoneValue && !phoneRegex.test(phoneValue)) {
      phoneField.classList.add("form__field_error");
      phoneError.textContent = "Введите корректный телефон";
      isValid = false;
    } else {
      phoneField.classList.remove("form__field_error");
      phoneError.textContent = "";
    }

    if (isValid) {
      console.log("Отправка:", {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        phone: phoneInput.value.trim(),
      });
      const modal = document.querySelector("#successModal");
      modal.classList.add("active");

      form.reset();
    }
  });
  //модальное окно
  const modal = document.querySelector("#successModal");
  const closeButton = modal.querySelector(".modal__close");
  const okButton = modal.querySelector(".modal__button");
  closeButton.addEventListener("click", () => {
      modal.classList.remove("active");
  });
  okButton.addEventListener("click", () => {
      modal.classList.remove("active");
  });
  modal.addEventListener("click", (event) => {
      if (event.target === modal) {
          modal.classList.remove("active");
      }
  });
  document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
          modal.classList.remove("active");
      }
  });
}