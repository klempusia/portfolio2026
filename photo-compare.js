document.querySelectorAll('.photo-comparison').forEach(comparison => {
 const slider = comparison.querySelector('input');
 function render() {
  comparison.style.setProperty('--split', `${slider.value}%`);
 }
 function move(event) {
  const bounds = comparison.getBoundingClientRect();
  slider.value = Math.round((event.clientX - bounds.left) / bounds.width * 100);
  render();
 }
 slider.addEventListener('input', render);
 slider.addEventListener('pointerdown', event => {
  if (event.button !== 0 || !event.isPrimary) return;
  event.preventDefault();
  slider.focus({preventScroll: true});
  slider.setPointerCapture(event.pointerId);
  move(event);
 });
 slider.addEventListener('pointermove', event => {
  if (event.pointerType === 'mouse' || slider.hasPointerCapture(event.pointerId)) move(event);
 });
 render();
});
