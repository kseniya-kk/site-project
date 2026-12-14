const ADMIN_PASSWORD = 'admin';
const STORAGE_KEY = 'webstudio_cms_v25';

const fallbackLaptopSvg = "data:image/svg+xml,%3Csvg xmlns='http://w3.org' viewBox='0 0 1200 700'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%230f172a'/%3E%3Cstop offset='100%25' stop-color='%231e3a8a'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='1200' height='700' fill='url(%23g)'/%3E%3Crect x='250' y='110' width='700' height='430' rx='18' fill='%23020617' stroke='%23334155' stroke-width='8'/%3E%3Ccircle cx='285' cy='140' r='6' fill='%23ef4444'/%3E%3Ccircle cx='307' cy='140' r='6' fill='%23f59e0b'/%3E%3Ccircle cx='329' cy='140' r='6' fill='%2310b981'/%3E%3Crect x='285' y='180' width='220' height='14' rx='7' fill='%2338bdf8' opacity='0.8'/%3E%3Crect x='315' y='215' width='340' height='14' rx='7' fill='%2394a3b8' opacity='0.5'/%3E%3Crect x='315' y='250' width='280' height='14' rx='7' fill='%23818cf8' opacity='0.7'/%3E%3Crect x='345' y='285' width='390' height='14' rx='7' fill='%2334d399' opacity='0.6'/%3E%3Crect x='315' y='320' width='250' height='14' rx='7' fill='%2394a3b8' opacity='0.5'/%3E%3Crect x='285' y='355' width='180' height='14' rx='7' fill='%2338bdf8' opacity='0.8'/%3E%3Cpath d='M180 540h840l-40 36H220z' fill='%23475569'/%3E%3C/svg%3E";

const defaultHeroData = {
  title: 'Делаем сайты, которые приносят клиентов',
  subtitle: 'Разрабатываем современные лендинги, интернет-магазины и помогаем продвинуть их в поиске.',
  btnText: 'Оставить заявку',
  btnColor: '#2b6cb0',
  bgUrl: fallbackLaptopSvg,
  overlayOpacity: 40
};

const heroBg = document.getElementById('heroBg');
const heroTitle = document.getElementById('heroTitle');
const heroSubtitle = document.getElementById('heroSubtitle');
const heroBtn = document.getElementById('heroBtn');

function applyHeroData(data) {
  heroTitle.textContent = data.title;
  heroSubtitle.textContent = data.subtitle;
  heroBtn.textContent = data.btnText;
  heroBtn.style.backgroundColor = data.btnColor;

  const bgImageSrc = (data.bgUrl && data.bgUrl.trim() !== '') ? data.bgUrl : defaultHeroData.bgUrl;
  const alphaTop = (data.overlayOpacity / 100).toFixed(2);
  const alphaBottom = Math.min(0.95, (data.overlayOpacity / 100) + 0.1).toFixed(2);
  heroBg.style.backgroundImage = `linear-gradient(rgba(15, 23, 42, ${alphaTop}), rgba(15, 23, 42, ${alphaBottom})), url("${bgImageSrc}")`;
}

function loadHeroData() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      const merged = { ...defaultHeroData, ...JSON.parse(saved) };
      applyHeroData(merged);
      return merged;
    } catch (e) {}
  }
  applyHeroData(defaultHeroData);
  return { ...defaultHeroData };
}

let currentHeroData = loadHeroData();
let draftData = { ...currentHeroData };

const openAdminBtn = document.getElementById('openAdminBtn');
const adminLoginModal = document.getElementById('adminLoginModal');
const closeAdminLogin = document.getElementById('closeAdminLogin');
const adminPassInput = document.getElementById('adminPassInput');
const togglePassVisibility = document.getElementById('togglePassVisibility');
const eyeClosedIcon = document.getElementById('eyeClosedIcon');
const eyeOpenIcon = document.getElementById('eyeOpenIcon');
const adminPassError = document.getElementById('adminPassError');
const adminLoginSubmit = document.getElementById('adminLoginSubmit');
const adminDrawer = document.getElementById('adminDrawer');
const closeAdminDrawer = document.getElementById('closeAdminDrawer');

const editHeroTitle = document.getElementById('editHeroTitle');
const editHeroSubtitle = document.getElementById('editHeroSubtitle');
const editHeroBtn = document.getElementById('editHeroBtn');
const editHeroBtnColor = document.getElementById('editHeroBtnColor');
const colorHexLabel = document.getElementById('colorHexLabel');
const resetBtnColor = document.getElementById('resetBtnColor');

const cmsImgPreview = document.getElementById('cmsImgPreview');
const editHeroImgUrl = document.getElementById('editHeroImgUrl');
const editHeroImgFile = document.getElementById('editHeroImgFile');
const editHeroOverlay = document.getElementById('editHeroOverlay');
const overlayValueLabel = document.getElementById('overlayValueLabel');

const cmsExportCode = document.getElementById('cmsExportCode');
const copyExportBtn = document.getElementById('copyExportBtn');
const copyToast = document.getElementById('copyToast');
const saveAdminBtn = document.getElementById('saveAdminBtn');
const resetAdminBtn = document.getElementById('resetAdminBtn');
const adminSaveMsg = document.getElementById('adminSaveMsg');

let isAdminAuthenticated = false;
function updateExportTextarea() {
  const cleanExport = { ...draftData };
  if (cleanExport.bgUrl.startsWith('data:')) cleanExport.bgUrl = 'ВСТАВЬТЕ_ССЫЛКУ_НА_КАРТИНКУ_СЮДА';
  cmsExportCode.value = `const defaultHeroData = ${JSON.stringify(cleanExport, null, 2)};`;
}

function openEditor() {
  draftData = { ...currentHeroData };
  editHeroTitle.value = draftData.title;
  editHeroSubtitle.value = draftData.subtitle;
  editHeroBtn.value = draftData.btnText;
  editHeroBtnColor.value = draftData.btnColor;
  colorHexLabel.textContent = draftData.btnColor;

  editHeroImgUrl.value = draftData.bgUrl.startsWith('data:') ? '' : draftData.bgUrl;
  cmsImgPreview.style.backgroundImage = `url("${draftData.bgUrl}")`;
  editHeroImgFile.value = '';
  editHeroOverlay.value = draftData.overlayOpacity;
  overlayValueLabel.textContent = `${draftData.overlayOpacity}%`;

  adminSaveMsg.textContent = '';
  copyToast.textContent = '';
  updateExportTextarea();
  adminDrawer.classList.add('open');
}

openAdminBtn.addEventListener('click', () => {
  if (isAdminAuthenticated) {
    openEditor();
  } else {
    adminPassInput.value = '';
    adminPassInput.type = 'password';
    eyeClosedIcon.style.display = 'block';
    eyeOpenIcon.style.display = 'none';
    adminPassError.textContent = '';
    adminLoginModal.classList.add('show');
    adminPassInput.focus();
  }
});

togglePassVisibility.addEventListener('click', () => {
  const isHidden = adminPassInput.type === 'password';
  adminPassInput.type = isHidden ? 'text' : 'password';
  eyeClosedIcon.style.display = isHidden ? 'none' : 'block';
  eyeOpenIcon.style.display = isHidden ? 'block' : 'none';
});

closeAdminLogin.addEventListener('click', () => adminLoginModal.classList.remove('show'));

function checkAdminPassword() {
  if (adminPassInput.value === ADMIN_PASSWORD) {
    isAdminAuthenticated = true;
    adminLoginModal.classList.remove('show');
    openEditor();
  } else {
    adminPassError.textContent = 'Неверный пароль. Введите: admin';
  }
}

adminLoginSubmit.addEventListener('click', checkAdminPassword);
adminPassInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') checkAdminPassword(); });
closeAdminDrawer.addEventListener('click', () => { applyHeroData(currentHeroData); adminDrawer.classList.remove('open'); });

document.querySelectorAll('.cms-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.cms-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.cms-tab-content').forEach(c => c.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.tab).classList.add('active');
    if (tab.dataset.tab === 'tab-export') updateExportTextarea();
  });
});

editHeroTitle.addEventListener('input', (e) => { draftData.title = e.target.value; applyHeroData(draftData); });
editHeroSubtitle.addEventListener('input', (e) => { draftData.subtitle = e.target.value; applyHeroData(draftData); });
editHeroBtn.addEventListener('input', (e) => { draftData.btnText = e.target.value; applyHeroData(draftData); });
editHeroBtnColor.addEventListener('input', (e) => { draftData.btnColor = e.target.value; colorHexLabel.textContent = e.target.value; applyHeroData(draftData); });
resetBtnColor.addEventListener('click', () => {
  draftData.btnColor = defaultHeroData.btnColor;
  editHeroBtnColor.value = defaultHeroData.btnColor;
  colorHexLabel.textContent = defaultHeroData.btnColor;
  applyHeroData(draftData);
});

editHeroImgUrl.addEventListener('input', (e) => {
  const url = e.target.value.trim();
  if (url) { draftData.bgUrl = url; cmsImgPreview.style.backgroundImage = `url("${url}")`; applyHeroData(draftData); }
});

editHeroImgFile.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(event) {
    draftData.bgUrl = event.target.result;
    cmsImgPreview.style.backgroundImage = `url("${draftData.bgUrl}")`;
    applyHeroData(draftData);
  };
  reader.readAsDataURL(file);
});

editHeroOverlay.addEventListener('input', (e) => {
  draftData.overlayOpacity = Number(e.target.value);
  overlayValueLabel.textContent = `${draftData.overlayOpacity}%`;
  applyHeroData(draftData);
});

saveAdminBtn.addEventListener('click', () => {
  const finalData = {
    ...draftData,
    title: draftData.title.trim() || defaultHeroData.title,
    subtitle: draftData.subtitle.trim() || defaultHeroData.subtitle,
    btnText: draftData.btnText.trim() || defaultHeroData.btnText
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(finalData));
    currentHeroData = { ...finalData };
    applyHeroData(currentHeroData);
    updateExportTextarea();
    adminSaveMsg.style.color = '#10b981';
    adminSaveMsg.textContent = 'Изменения успешно сохранены.';
  } catch (err) {
    adminSaveMsg.style.color = '#f87171';
    adminSaveMsg.textContent = 'Фото слишком большое для памяти браузера. Вставьте ссылку.';
  }
});

resetAdminBtn.addEventListener('click', () => {
  localStorage.removeItem(STORAGE_KEY);
  currentHeroData = { ...defaultHeroData };
  applyHeroData(currentHeroData);
  openEditor();
  adminSaveMsg.style.color = '#38bdf8';
  adminSaveMsg.textContent = 'Настройки сброшены по умолчанию.';
});

copyExportBtn.addEventListener('click', () => {
  cmsExportCode.select();
  navigator.clipboard.writeText(cmsExportCode.value);
  copyToast.textContent = 'Код скопирован в буфер обмена.';
  setTimeout(() => { copyToast.textContent = ''; }, 3000);
});

const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
burger.addEventListener('click', () => nav.classList.toggle('open'));
document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));
document.querySelectorAll('.faq-question').forEach(btn => btn.addEventListener('click', () => btn.parentElement.classList.toggle('active')));
document.querySelectorAll('.blog-card').forEach(card => {
  card.addEventListener('click', () => {
    card.classList.toggle('open');
    card.querySelector('.link-more').textContent = card.classList.contains('open') ? 'Свернуть ↑' : 'Нажмите, чтобы прочитать →';
  });
});

const privacyModal = document.getElementById('privacyModal');
document.querySelectorAll('.open-privacy').forEach(link => link.addEventListener('click', (e) => { e.preventDefault(); privacyModal.classList.add('show'); }));
document.getElementById('closePrivacy').addEventListener('click', () => privacyModal.classList.remove('show'));

window.addEventListener('click', (e) => {
  if (e.target === privacyModal) privacyModal.classList.remove('show');
  if (e.target === adminLoginModal) adminLoginModal.classList.remove('show');
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    privacyModal.classList.remove('show');
    adminLoginModal.classList.remove('show');
    if (adminDrawer.classList.contains('open')) { applyHeroData(currentHeroData); adminDrawer.classList.remove('open'); }
    nav.classList.remove('open');
  }
});

const form = document.getElementById('contactForm');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  let isValid = true;
  document.getElementById('nameError').textContent = '';
  document.getElementById('emailError').textContent = '';
  document.getElementById('agreeError').textContent = '';
  document.getElementById('successMsg').textContent = '';

  if (document.getElementById('name').value.trim() === '') { document.getElementById('nameError').textContent = 'Введите ваше имя'; isValid = false; }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(document.getElementById('email').value.trim())) { document.getElementById('emailError').textContent = 'Введите правильный Email'; isValid = false; }
  if (!document.getElementById('agree').checked) { document.getElementById('agreeError').textContent = 'Необходимо дать согласие на обработку данных'; isValid = false; }
  if (isValid) { document.getElementById('successMsg').textContent = 'Заявка успешно отправлена!'; form.reset(); }
});
