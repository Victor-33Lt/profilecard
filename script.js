const toggleBtn = document.getElementById('theme-toggle');
const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');

function getSystemTheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getActiveTheme() {
  if (colorSchemeMeta && (colorSchemeMeta.content === 'light' || colorSchemeMeta.content === 'dark')) {
    return colorSchemeMeta.content;
  }
  return getSystemTheme();
}

function updateToggleLabel() {
  if (!toggleBtn) return;
  const active = getActiveTheme();
  toggleBtn.textContent = active === 'dark' ? '☀️ 라이트 모드' : '🌙 다크 모드';
}

if (toggleBtn && colorSchemeMeta) {
  updateToggleLabel();

  toggleBtn.addEventListener('click', () => {
    const next = getActiveTheme() === 'dark' ? 'light' : 'dark';
    const system = getSystemTheme();
    try {
      if (next === system) {
        localStorage.removeItem('profilecard-theme');
      } else {
        localStorage.setItem('profilecard-theme', next);
      }
    } catch {
      // ignore storage errors
    }
    colorSchemeMeta.content = next === system ? 'light dark' : next;
    updateToggleLabel();
  });

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', updateToggleLabel);
}
