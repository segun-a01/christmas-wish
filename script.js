const root = document.querySelector('.xmas');
const scene = document.querySelector('.scene');
const badge = document.querySelector('.wish-badge');
const wrap = document.querySelector('.wrap');

function setOpen(open) {
  root.classList.toggle('opened', open);
  scene.classList.toggle('is-play', open);
  badge.classList.toggle('is-on', open);
  scene.inert = !open;
  if (!open) window.scrollTo(0, 0);
}
setOpen(false);

let startX = null;
wrap.addEventListener('pointerdown', e => startX = e.clientX);
wrap.addEventListener('pointerup', e => {
  if (startX !== null && Math.abs(e.clientX - startX) > 40) setOpen(true);
  startX = null;
});
document.querySelector('.open-btn').addEventListener('click', () => setOpen(true));
document.querySelector('.rewrap-btn').addEventListener('click', () => setOpen(false));

document.querySelector('.wish-btn').addEventListener('click', e => {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.querySelector('span').textContent = 'Wish sent';
  for (let i = 0; i < 40; i++) {
    const s = document.createElement('span');
    s.className = 'spark';
    s.textContent = '✦';
    s.style.left = box.left + box.width / 2 + 'px';
    s.style.top = box.top + 'px';
    document.body.appendChild(s);
    const x = (Math.random() - .5) * 360, y = -Math.random() * 320;
    s.animate(
      [{ transform: 'none', opacity: 1 }, { transform: `translate(${x}px, ${y}px) rotate(200deg)`, opacity: 0 }],
      { duration: 900 + Math.random() * 700, easing: 'ease-out' }
    ).onfinish = () => s.remove();
  }
});
