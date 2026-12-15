const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
const servicesToggle = document.querySelector('.services-toggle');
const servicesPanel = document.querySelector('#services-navigation');
const servicesDropdown = document.querySelector('.services-dropdown');
const mobileNavigation = window.matchMedia('(max-width: 700px)');
const categoryToggles = [...document.querySelectorAll('.category-toggle')];

function resetCategories() {
  categoryToggles.forEach(button => {
    const links = document.getElementById(button.getAttribute('aria-controls'));
    button.setAttribute('aria-expanded', 'false');
    links.hidden = mobileNavigation.matches;
  });
}

categoryToggles.forEach(button => {
  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') !== 'true';
    // Keep the mobile menu compact by showing one category at a time.
    resetCategories();
    button.setAttribute('aria-expanded', String(open));
    document.getElementById(button.getAttribute('aria-controls')).hidden = !open;
  });
});
resetCategories();

function closeServices() {
  if (!servicesToggle || !servicesPanel) return;
  servicesToggle.setAttribute('aria-expanded', 'false');
  servicesPanel.hidden = true;
  resetCategories();
}

function closeMenu() {
  if (!menu || !navigation) return;
  menu.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('is-open');
  closeServices();
}

if (menu && navigation) {
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    navigation.classList.toggle('is-open', open);
    if (!open) closeServices();
  });
  navigation.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });
}

if (servicesToggle && servicesPanel) {
  servicesToggle.addEventListener('click', () => {
    const open = servicesToggle.getAttribute('aria-expanded') !== 'true';
    servicesToggle.setAttribute('aria-expanded', String(open));
    servicesPanel.hidden = !open;
  });
  document.addEventListener('click', event => {
    if (!servicesDropdown.contains(event.target)) closeServices();
  });
  document.addEventListener('focusin', event => {
    if (!servicesDropdown.contains(event.target)) closeServices();
  });
}

document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (servicesToggle?.getAttribute('aria-expanded') === 'true') {
    closeServices();
    servicesToggle.focus();
  } else if (menu?.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menu.focus();
  }
});

mobileNavigation.addEventListener('change', () => {
  closeMenu();
  resetCategories();
});

const pointerLighting = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
const mouseGlow = document.createElement('div');
mouseGlow.className = 'mouse-glow';
mouseGlow.setAttribute('aria-hidden', 'true');
document.body.append(mouseGlow);
let pointerFrame = 0;
document.addEventListener('pointermove', event => {
  if (!pointerLighting.matches || event.pointerType === 'touch') return;
  cancelAnimationFrame(pointerFrame);
  pointerFrame = requestAnimationFrame(() => {
    mouseGlow.style.setProperty('--mouse-x', `${event.clientX}px`);
    mouseGlow.style.setProperty('--mouse-y', `${event.clientY}px`);
    mouseGlow.classList.add('is-active');
    const card = event.target.closest('.service-card, .customer-card');
    if (card) {
      const bounds = card.getBoundingClientRect();
      card.style.setProperty('--hover-x', `${event.clientX - bounds.left}px`);
      card.style.setProperty('--hover-y', `${event.clientY - bounds.top}px`);
    }
  });
}, { passive: true });
function hidePointerLighting() {
  cancelAnimationFrame(pointerFrame);
  mouseGlow.classList.remove('is-active');
}
document.documentElement.addEventListener('pointerleave', hidePointerLighting);
window.addEventListener('blur', hidePointerLighting);
pointerLighting.addEventListener('change', hidePointerLighting);
