const ADMIN_PASSWORD = 'admin';
const STORAGE_KEY = 'webstudio_cms_v36';

function createPixelArtBg() {
  const c = document.createElement('canvas');
  c.width = 1200;
  c.height = 600;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, 1200, 600);

  const colors = ['#1e293b', '#1d4ed8', '#2563eb', '#38bdf8', '#0284c7'];
  const size = 40;
  for (let y = 0; y < 600; y += size) {
    for (let x = 0; x < 1200; x += size) {
      const idx = (x * 7 + y * 13) % 11;
      if (idx < colors.length) {
        ctx.fillStyle = colors[idx];
        ctx.globalAlpha = 0.25;
        ctx.fillRect(x + 3, y + 3, size - 6, size - 6);
      }
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
      ctx.globalAlpha = 1;
      ctx.strokeRect(x + 0.5, y + 0.5, size, size);
    }
  }

  return c.toDataURL('image/png');
}

const defaultHeroData = {
  title: 'Делаем сайты, которые приносят клиентов',
  subtitle: 'Разрабатываем современные лендинги, интернет-магазины и помогаем продвинуть их в поиске.',
  btnText: 'Оставить заявку',
  btnColor: '#2b6cb0',
  bgUrl: createPixelArtBg(),
  overlayOpacity: 35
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

  const rawUrl = (data.bgUrl && data.bgUrl.trim() !== '') ? data.bgUrl.trim() : defaultHeroData.bgUrl;
  const safeUrl = rawUrl.replace(/["']/g, '');
  const alphaTop = (data.overlayOpacity / 100).toFixed(2);
  const alphaBottom = Math.min(0.95, (data.overlayOpacity / 100) + 0.1).toFixed(2);
  heroBg.style.backgroundImage = `linear-gradient(rgba(15, 23, 42, ${alphaTop}), rgba(15, 23, 42, ${alphaBottom})), url("${safeUrl}")`;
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
  cmsImgPreview.style.backgroundImage = `url("${draftData.bgUrl.replace(/["']/g, '')}")`;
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
  if (url) {
    draftData.bgUrl = url;
    cmsImgPreview.style.backgroundImage = `url("${url.replace(/["']/g, '')}")`;
    applyHeroData(draftData);
  }
});

editHeroImgFile.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(event) {
    const img = new Image();
    img.onload = function() {
      const canvas = document.createElement('canvas');
      const maxW = 1400;
      const scale = img.width > maxW ? maxW / img.width : 1;
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      draftData.bgUrl = canvas.toDataURL('image/jpeg', 0.8);
      cmsImgPreview.style.backgroundImage = `url("${draftData.bgUrl}")`;
      applyHeroData(draftData);
    };
    img.src = event.target.result;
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
    adminSaveMsg.textContent = 'Не удалось сохранить фото. Попробуйте другое изображение.';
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
