function scroller() {
  const track = document.querySelector('.scroller-track');
  if (!track) return;
  track.innerHTML += track.innerHTML;
  let pos = 0;
  const speed = 20;
  function animate() {
    pos -= speed;
    if (pos <= -track.scrollWidth / 2) {
      pos = 0;
    }
    track.style.transform = 'translateX(' + pos + 'px)';
    requestAnimationFrame(animate);
  }
  animate();
}

document.addEventListener('DOMContentLoaded', scroller);


