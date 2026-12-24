'use strict';

const root = document.documentElement;
root.classList.add('js');
const themeToggle = document.querySelector('.theme-toggle');
const themeIcon = document.querySelector('.theme-icon');
const themeColor = document.querySelector('meta[name="theme-color"]');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
function savedTheme() {
  try { return localStorage.getItem('portfolio-theme'); } catch { return null; }
}
function applyTheme(theme) {
  root.dataset.theme = theme;
  const dark = theme === 'dark';
  themeToggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  themeIcon.textContent = dark ? '☀' : '☾';
  themeColor.content = dark ? '#111a16' : '#f8f7f2';
}
const stored = savedTheme();
applyTheme(stored === 'dark' || stored === 'light' ? stored : (prefersDark.matches ? 'dark' : 'light'));
themeToggle.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  try { localStorage.setItem('portfolio-theme', next); } catch {}
});
prefersDark.addEventListener('change', event => {
  if (!['dark', 'light'].includes(savedTheme())) applyTheme(event.matches ? 'dark' : 'light');
});

const navigation = document.getElementById('navigation');
const menuToggle = document.querySelector('.menu-toggle');
function setMenu(open) {
  navigation.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}
menuToggle.addEventListener('click', () => setMenu(menuToggle.getAttribute('aria-expanded') !== 'true'));
navigation.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuToggle.focus();
  }
});
window.matchMedia('(max-width: 680px)').addEventListener('change', () => setMenu(false));
document.getElementById('year').textContent = new Date().getFullYear();
