function toggleScene() {
  const scene = document.getElementById('scene');
  const btn = document.querySelector('.toggle-btn');

  scene.classList.toggle('night');

  if (scene.classList.contains('night')) {
    btn.textContent = '🌙 Night Mode';
  } else {
    btn.textContent = '☀️ Day Mode';
  }
}
