(() => {
  const langSelect = document.querySelector('#lang');
  const nav = document.querySelector('#main-nav');
  const toggle = document.querySelector('.menu-toggle');
  function apply(lang) {
    if (!Object.hasOwn(TEXT, lang)) lang = 'tr';
    document.documentElement.lang = lang;
    langSelect.value = lang;
    const words = TEXT[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (Object.hasOwn(words, key)) el.textContent = words[key];
    });
    const title = document.querySelector('title[data-i18n-title]');
    if (title && words[title.dataset.i18nTitle]) document.title = words[title.dataset.i18nTitle];
    try { localStorage.setItem('hobaa-language',lang); } catch (_) {}
  }
  let chosen = 'tr';
  try { chosen = localStorage.getItem('hobaa-language') || (navigator.language || 'tr').split('-')[0]; } catch (_) {}
  apply(chosen);
  langSelect.addEventListener('change', () => apply(langSelect.value));
  function close(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}
  toggle.addEventListener('click', () => { const open = nav.classList.toggle('open'); toggle.setAttribute('aria-expanded',String(open)); });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click',close));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
  window.addEventListener('resize',()=>{if(window.innerWidth>760)close();});
})();
