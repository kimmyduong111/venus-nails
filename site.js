const $ = selector => document.querySelector(selector);
const toggle = $('#toggle');
function setMenu(open) {
  $('#nav').classList.toggle('active', open);
  toggle.setAttribute('aria-expanded', open);
  toggle.textContent = open ? 'Close' : 'Menu';
}
toggle.onclick = () => setMenu(toggle.getAttribute('aria-expanded') !== 'true');
$('header').addEventListener('click', e => {
  if (e.target.closest('a')) setMenu(false);
});

function updateHours() {
  const day = new Intl.DateTimeFormat('en-US', {
    weekday: 'short', timeZone: 'America/Los_Angeles'
  }).format(new Date());
  $('#today').textContent = day === 'Sun' ? '11 am – 5 pm' : '9:30 am – 7 pm';
}
updateHours();
setInterval(updateHours, 60000);

const names = ['Oxblood almond', 'Classic French', 'Dark chocolate', 'Pink pearl', 'Cherry dots'];
const dialog = $('dialog');
let slide = 0;
let look = 1;
function show(image, index) {
  image.src = 'images/' + index + '.webp';
  image.alt = names[index] + ' manicure';
}
function moveSlide(step) {
  slide = (slide + step + names.length) % names.length;
  show($('#cover'), slide);
  $('output').textContent = '0' + (slide + 1);
  $('.track').style.setProperty('--progress', (slide + 1) * 20 + '%');
}
function moveLook(step) {
  look = 1 + (look - 1 + step + 4) % 4;
  show($('dialog img'), look);
  $('dialog span').textContent = names[look];
}
names.slice(1).forEach((name, i) => {
  const button = document.createElement('button');
  const image = new Image();
  image.loading = 'lazy';
  show(image, i + 1);
  image.alt = '';
  button.append(image, name);
  button.onclick = () => {
    look = i + 1;
    moveLook(0);
    dialog.showModal();
  };
  $('#looks').append(button);
});
$('.controls button').onclick = () => moveSlide(-1);
$('.controls button:last-child').onclick = () => moveSlide(1);
$('dialog div button').onclick = () => moveLook(-1);
$('dialog div button:last-child').onclick = () => moveLook(1);
$('dialog > button').onclick = () => dialog.close();
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && $('#nav').classList.contains('active')) {
    setMenu(false);
    toggle.focus();
  }
  if (dialog.open && ['ArrowLeft','ArrowRight'].includes(e.key)) {
    moveLook(e.key === 'ArrowRight' ? 1 : -1);
  }
});
