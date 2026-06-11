function toggleScene() {
  const scene = document.getElementById('scene');
  const btn = document.querySelector('.toggle-btn');

  scene.classList.toggle('night');

  if (scene.classList.contains('night')) {
    btn.textContent = '☀️ Day Mode';
  } else {
    btn.textContent = '🌙 Night Mode';
  }
}