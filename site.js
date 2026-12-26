'use strict';
(() => {
  const keyFor = raw => {
    const code = String(raw || '').toLowerCase().replaceAll('_', '-');
    const base = code.split('-')[0];
    if (base === 'zh') {
      if (code.includes('-hans')) return 'zh-Hans';
      return /-(hant|tw|hk|mo)(-|$)/.test(code) ? 'zh-Hant' : 'zh-Hans';
    }
    if (base === 'pt') return 'pt-BR';
    return Object.prototype.hasOwnProperty.call(copy, base) ? base : undefined;
  };
  const params = new URLSearchParams(location.search);
  const auto = [...(navigator.languages || []),navigator.language].map(keyFor).find(Boolean) || 'en';
  const locale = keyFor(params.get('lang')) || auto;
  const strings = copy[locale];
  const selector = document.getElementById('lang');
  document.documentElement.lang = locale;
  document.title = strings.brand + ' · ' + strings[document.body.dataset.page];
  for (const field of document.querySelectorAll('[data-i18n]')) {
    field.textContent = field.dataset.i18n.split('.').reduce((obj, key) => obj[key], strings);
  }
  selector.value = locale;
  for (const a of document.querySelectorAll('[data-go]')) {
    const dest = new URL(a.href);
    dest.searchParams.set('lang', locale);
    a.href = dest.href;
  }
  selector.addEventListener('change', () => {
    const dest = new URL(location.href);
    dest.searchParams.set('lang', selector.value);
    location.replace(dest);
  });
  if (['#support','#steps'].includes(location.hash)) document.getElementById(location.hash.slice(1))?.scrollIntoView();
})();
