const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

burger.addEventListener('click', () => {
  nav.classList.toggle('open');
});

document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
  });
});

document.querySelectorAll('.faq-question').forEach(button => {
  button.addEventListener('click', () => {
    button.parentElement.classList.toggle('active');
  });
});

const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const agreeCheckbox = document.getElementById('agree');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const agreeError = document.getElementById('agreeError');
const successMsg = document.getElementById('successMsg');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  let isValid = true;

  nameError.textContent = '';
  emailError.textContent = '';
  agreeError.textContent = '';
  successMsg.textContent = '';

  if (nameInput.value.trim() === '') {
    nameError.textContent = 'Введите ваше имя';
    isValid = false;
  }

  if (!emailInput.value.includes('@') || !emailInput.value.includes('.')) {
    emailError.textContent = 'Введите правильный Email';
    isValid = false;
  }

  if (!agreeCheckbox.checked) {
    agreeError.textContent = 'Необходимо дать согласие на обработку данных';
    isValid = false;
  }

  if (isValid) {
    successMsg.textContent = 'Заявка успешно отправлена!';
    form.reset();
  }
});
