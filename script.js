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

document.querySelectorAll('.blog-card').forEach(card => {
  card.addEventListener('click', () => {
    card.classList.toggle('open');
    const btn = card.querySelector('.link-more');
    btn.textContent = card.classList.contains('open') ? 'Свернуть ↑' : 'Нажмите, чтобы прочитать →';
  });
});

const modal = document.getElementById('privacyModal');
const closePrivacy = document.getElementById('closePrivacy');

document.querySelectorAll('.open-privacy').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    modal.classList.add('show');
  });
});

closePrivacy.addEventListener('click', () => {
  modal.classList.remove('show');
});

modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.classList.remove('show');
  }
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

const heroSection = document.querySelector('.hero');
let isHorizontal = true;

if (heroSection) {
  setInterval(() => {
    const line = document.createElement('span');
    line.classList.add('cyber-line');

    if (isHorizontal) {
      line.classList.add('horizontal');
      line.style.top = Math.floor(Math.random() * 100) + '%';
    } else {
      line.classList.add('vertical');
      line.style.left = Math.floor(Math.random() * 100) + '%';
    }

    isHorizontal = !isHorizontal;
    heroSection.appendChild(line);

    setTimeout(() => {
      line.remove();
    }, 2000);
  }, 250);
}
