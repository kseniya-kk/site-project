const ADMIN_PASSWORD = 'admin';
const STORAGE_KEY = 'webstudio_cms_v6';

const defaultHeroData = {
  title: 'Делаем сайты, которые приносят клиентов',
  subtitle: 'Разрабатываем современные лендинги, интернет-магазины и помогаем продвинуть их в поиске.',
  btnText: 'Оставить заявку',
  btnColor: '#2b6cb0',
  bgUrl: 'https://pexels.com',
  overlayOpacity: 60,
  showGrid: false
};

const heroBg = document.getElementById('heroBg');
const heroGridOverlay = document.getElementById('heroGridOverlay');
const heroTitle = document.getElementById('heroTitle');
const heroSubtitle = document.getElementById('heroSubtitle');
const heroBtn = document.getElementById('heroBtn');

function applyHeroData(data) {
  heroTitle.textContent = data.title;
  heroSubtitle.textContent = data.subtitle;
  heroBtn.textContent = data.btnText;
  heroBtn.style.backgroundColor = data.btnColor;

  const alphaTop = (data.overlayOpacity / 100).toFixed(2);
  const alphaBottom = Math.min(0.95, (data.overlayOpacity / 100) + 0.1).toFixed(2);

  heroBg.style.backgroundImage = `linear-gradient(rgba(15, 23, 42, ${alphaTop}), rgba(15, 23, 42, ${alphaBottom})), url('${data.bgUrl}')`;

  if (data.showGrid) {
    heroGridOverlay.classList.add('visible');
  } else {
    heroGridOverlay.classList.remove('visible');
  }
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
const editHeroGrid = document.getElementById('editHeroGrid');

const cmsExportCode = document.getElementById('cmsExportCode');
const copyExportBtn = document.getElementById('copyExportBtn');
const copyToast = document.getElementById('copyToast');

const saveAdminBtn = document.getElementById('saveAdminBtn');
const resetAdminBtn = document.getElementById('resetAdminBtn');
const adminSaveMsg = document.getElementById('adminSaveMsg');

let isAdminAuthenticated = false;

function updateExportTextarea() {
  const cleanExport = { ...draftData };
  if (cleanExport.bgUrl.startsWith('data:')) {
    cleanExport.bgUrl = 'ВСТАВЬТЕ_ССЫЛКУ_НА_КАРТИНКУ_СЮДА';
  }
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
  cmsImgPreview.style.backgroundImage = `url('${draftData.bgUrl}')`;
  editHeroImgFile.value = '';

  editHeroOverlay.value = draftData.overlayOpacity;
  overlayValueLabel.textContent = `${draftData.overlayOpacity}%`;
  editHeroGrid.checked = draftData.showGrid;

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
    adminPassError.textContent = '';
    adminLoginModal.classList.add('show');
    adminPassInput.focus();
  }
});

togglePassVisibility.addEventListener('click', () => {
  adminPassInput.type = adminPassInput.type === 'password' ? 'text' : 'password';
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

closeAdminDrawer.addEventListener('click', () => {
  applyHeroData(currentHeroData);
  adminDrawer.classList.remove('open');
});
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
editHeroBtnColor.addEventListener('input', (e) => {
  draftData.btnColor = e.target.value;
  colorHexLabel.textContent = e.target.value;
  applyHeroData(draftData);
});
resetBtnColor.addEventListener('click', () => {
  draftData.btnColor = defaultHeroData.btnColor;
  editHeroBtnColor.value = defaultHeroData.btnColor;
  colorHexLabel.textContent = defaultHeroData.btnColor;
  applyHeroData(draftData);
});

editHeroImgUrl.addEventListener('input', (e) => {
  const url = e.target.value.trim();
  if (url) {
    draftData.bgUrl = url;
    cmsImgPreview.style.backgroundImage = `url('${url}')`;
    applyHeroData(draftData);
  }
});

editHeroImgFile.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(event) {
    draftData.bgUrl = event.target.result;
    cmsImgPreview.style.backgroundImage = `url('${draftData.bgUrl}')`;
    applyHeroData(draftData);
  };
  reader.readAsDataURL(file);
});

editHeroOverlay.addEventListener('input', (e) => {
  draftData.overlayOpacity = Number(e.target.value);
  overlayValueLabel.textContent = `${draftData.overlayOpacity}%`;
  applyHeroData(draftData);
});

editHeroGrid.addEventListener('change', (e) => {
  draftData.showGrid = e.target.checked;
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
    adminSaveMsg.textContent = '✓ Изменения сохранены!';
  } catch (err) {
    adminSaveMsg.style.color = '#f87171';
    adminSaveMsg.textContent = 'Фото слишком большое для браузера. Вставьте ссылку.';
  }
});

resetAdminBtn.addEventListener('click', () => {
  localStorage.removeItem(STORAGE_KEY);
  currentHeroData = { ...defaultHeroData };
  applyHeroData(currentHeroData);
  openEditor();
  adminSaveMsg.style.color = '#38bdf8';
  adminSaveMsg.textContent = '↺ Настройки сброшены.';
});

copyExportBtn.addEventListener('click', () => {
  cmsExportCode.select();
  navigator.clipboard.writeText(cmsExportCode.value);
  copyToast.textContent = '✓ Скопировано!';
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
    if (adminDrawer.classList.contains('open')) {
      applyHeroData(currentHeroData);
      adminDrawer.classList.remove('open');
    }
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

  if (document.getElementById('name').value.trim() === '') {
    document.getElementById('nameError').textContent = 'Введите ваше имя';
    isValid = false;
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(document.getElementById('email').value.trim())) {
    document.getElementById('emailError').textContent = 'Введите правильный Email';
    isValid = false;
  }
  if (!document.getElementById('agree').checked) {
    document.getElementById('agreeError').textContent = 'Необходимо дать согласие на обработку данных';
    isValid = false;
  }
  if (isValid) {
    document.getElementById('successMsg').textContent = 'Заявка успешно отправлена!';
    form.reset();
  }
});
