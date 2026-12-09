const media = document.querySelector('[data-hero-demo]');
const poster = media?.querySelector('img');
if (poster) {
  const controls = document.createElement('div');
  const zh = document.documentElement.lang.startsWith('zh');
  const actions = [
    ['+', zh ? '放大预览' : 'Zoom in', 0.25],
    ['−', zh ? '缩小预览' : 'Zoom out', -0.25],
    ['↺', zh ? '重置预览' : 'Reset view', 0],
  ];
  controls.className = 'hero-controls';
  let scale = 1;
  for (const [symbol, label, delta] of actions) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = symbol;
    button.setAttribute('aria-label', label);
    button.title = label;
    button.addEventListener('click', () => {
      scale = delta ? Math.min(2, Math.max(1, scale + delta)) : 1;
      poster.style.scale = scale;
    });
    controls.append(button);
  }
  media.append(controls);
}
