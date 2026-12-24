const root = document.documentElement;
const languageButton = document.getElementById('language');

function setLanguage(lang) {
  root.lang = lang;
  root.dir = lang === 'ar' ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-en][data-ar]').forEach(el => {
    el.textContent = el.dataset[lang];
  });

  languageButton.textContent = lang === 'ar' ? 'English' : 'العربية';

  try {
    localStorage.setItem('hodex-language', lang);
  } catch (_) {}
}

let language = navigator.language.startsWith('ar') ? 'ar' : 'en';

try {
  const saved = localStorage.getItem('hodex-language');
  if (saved === 'ar' || saved === 'en') language = saved;
} catch (_) {}

setLanguage(language);

languageButton.addEventListener('click', () => {
  setLanguage(root.lang === 'ar' ? 'en' : 'ar');
});

document.getElementById('year').textContent =
  new Date().getFullYear();
