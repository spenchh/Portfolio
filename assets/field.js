(() => {
  const links = document.querySelectorAll('[data-image-viewer]');
  if (!links.length || typeof HTMLDialogElement === 'undefined') return;
  const dialog = document.createElement('dialog');
  dialog.className = 'image-dialog';
  dialog.setAttribute('aria-label', 'Project image');
  const header = document.createElement('header');
  const caption = document.createElement('span');
  const close = document.createElement('button');
  close.type = 'button'; close.textContent = 'Close';
  const image = document.createElement('img');
  header.append(caption, close); dialog.append(header, image);
  document.body.append(dialog);
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
  });
  links.forEach(link => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const thumbnail = link.querySelector('img');
    image.src = link.href; image.alt = thumbnail.alt;
    caption.textContent = link.closest('figure').querySelector('figcaption')?.textContent || thumbnail.alt;
    dialog.showModal();
  }));
})();

// The rail follows the section in view and keeps keyboard navigation in sync
(() => {
  const links = [...document.querySelectorAll('.rail a, .home .guide-header nav a[href^="#"]')];
  const sections = [...document.querySelectorAll('.home .snap')];
  if (!sections.length) return;
  const railFill = document.getElementById('rail-fill');
  const update = () => {
    const center = innerHeight / 2;
    const active = sections.reduce((best, section) => Math.abs(section.getBoundingClientRect().top + section.offsetHeight / 2 - center) < Math.abs(best.getBoundingClientRect().top + best.offsetHeight / 2 - center) ? section : best);
    links.forEach(link => link.setAttribute('aria-current', String(link.hash === '#' + active.id)));
    const travel = document.documentElement.scrollHeight - innerHeight;
    if (railFill) railFill.style.transform = `scaleY(${travel > 0 ? Math.min(1, Math.max(0, scrollY / travel)) : 0})`;
  };
  let pending = false;
  addEventListener('scroll', () => { if (!pending) { pending = true; requestAnimationFrame(() => { update(); pending = false; }); } }, { passive: true });
  addEventListener('resize', update);
  update();
})();
