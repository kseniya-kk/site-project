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

document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.parentElement.classList.toggle('active');
  });
});

const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const successMsg = document.getElementById('successMsg');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  let ok = true;

  nameError.textContent = '';
  emailError.textContent = '';
  successMsg.textContent = '';

  if (nameInput.value.trim().length < 2) {
    nameError.textContent = 'Введите ваше имя';
    ok = false;
  }

  if (!emailInput.value.includes('@') || !emailInput.value.includes('.')) {
    emailError.textContent = 'Введите правильный Email';
    ok = false;
  }

  if (ok) {
    successMsg.textContent = 'Заявка отправлена! Мы скоро свяжемся с вами.';
    form.reset();
  }
});
