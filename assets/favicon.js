// Keep the tab icon in sync with the browser's preferred color scheme.
// The adaptive SVG remains the fallback when JavaScript is unavailable.
(() => {
  const icon = document.getElementById('site-favicon');
  if (!icon || !window.matchMedia) return;
  const theme = window.matchMedia('(prefers-color-scheme: dark)');
  const update = () => {
    icon.setAttribute('href', icon.getAttribute(theme.matches ? 'data-dark' : 'data-light'));
  };
  update();
  if (theme.addEventListener) theme.addEventListener('change', update);
  else if (theme.addListener) theme.addListener(update);
})();
