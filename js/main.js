// Progressive enhancement only: all content is already in the HTML.
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Videos load and play only while visible; never autoplay with reduced motion
const videoIO = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    const v = e.target;
    if (e.isIntersecting) {
      if (v.hasAttribute('data-lazy')) {
        v.removeAttribute('data-lazy');
        v.preload = 'auto';
        v.load();
      }
      if (!reduced) v.play().catch(() => {});
    } else {
      v.pause();
    }
  }),
  { rootMargin: '200px 0px' }
);
document.querySelectorAll('video').forEach((v) => {
  if (reduced) { v.controls = true; v.removeAttribute('autoplay'); }
  videoIO.observe(v);
});

// Before / after sliders (native range input drives a clip-path)
document.querySelectorAll('.compare').forEach((c) => {
  const range = c.querySelector('.compare__range');
  const set = () => c.style.setProperty('--pos', `${range.value}%`);
  range.addEventListener('input', set);
  set();
});

// French pages: offer the English version to visitors whose browser isn't French
const banner = document.querySelector('.lang-banner');
if (banner) {
  let dismissed = false;
  try { dismissed = sessionStorage.getItem('lang-banner') === 'off'; } catch (e) { /* storage blocked */ }
  const langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
  const prefersFrench = langs.some((l) => /^fr\b/i.test(l));
  if (!dismissed && !prefersFrench) banner.hidden = false;
  banner.querySelector('.lang-banner__x').addEventListener('click', () => {
    banner.hidden = true;
    try { sessionStorage.setItem('lang-banner', 'off'); } catch (e) { /* storage blocked */ }
  });
}
