const cube = document.getElementById('cube');
const toggleBtn = document.getElementById('toggleBtn');

let paused = false;

toggleBtn.addEventListener('click', () => {
  paused = !paused;
  cube.classList.toggle('paused', paused);
  toggleBtn.textContent = paused ? 'Resume' : 'Pause';
});
