(function(){
  const followBtn = document.getElementById('followBtn');
  if (!followBtn) return;

  function updateAria() {
    const active = followBtn.classList.contains('is-active');
    followBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
    followBtn.textContent = active ? 'Following' : 'Follow';
  }

  followBtn.addEventListener('click', function(){
    followBtn.classList.toggle('is-active');
    updateAria();
  });

  // Keyboard accessibility hint: Space/Enter are already handled by button default
  updateAria();
})();
