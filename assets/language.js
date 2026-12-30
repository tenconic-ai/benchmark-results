(() => {
  'use strict';
  const labels = {
    en: ['Benchmark results', 'Language', 'Tenconic AI benchmark results', 'Case results'],
    ko: ['벤치마크 결과', '언어', '텐코닉 AI 벤치마크 결과', '과제별 결과'],
    zh: ['基准测试结果', '语言', 'Tenconic AI 基准测试结果', '算例结果'],
    ja: ['ベンチマーク結果', '言語', 'Tenconic AI ベンチマーク結果', '問題別の結果']
  };
  const selected = () => Object.hasOwn(labels, location.hash.slice(1)) ? location.hash.slice(1) : '';
  let active = selected() || 'en';
  window.currentLanguage = () => active;
  document.documentElement.lang = active;
  function applyLanguage(code) {
    active = code;
    document.documentElement.lang = code;
    const [caption, label, home, cases] = labels[code];
    const select = document.getElementById('language');
    select.value = code;
    select.setAttribute('aria-label', label);
    document.getElementById('caption').textContent = caption;
    document.getElementById('wordmark').setAttribute('aria-label', home);
    const region = document.querySelector('.scroller');
    if (region) region.setAttribute('aria-label', cases);
    document.querySelectorAll('a.local').forEach(a => {
      a.setAttribute('href', a.getAttribute('href').split('#')[0] + '#' + code);
    });
    document.dispatchEvent(new Event('languagechange'));
    const heading = document.querySelector('h1');
    document.title = heading && !document.querySelector('.card') ? heading.innerText.trim() + ' · Tenconic AI' : home;
  }
  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('language').addEventListener('change', e => {
      const code = e.target.value;
      applyLanguage(code);
      location.hash = code;
    });
    window.addEventListener('hashchange', () => {
      const code = selected();
      if (code && code !== active) applyLanguage(code);
    });
    applyLanguage(active);
  });
})();
