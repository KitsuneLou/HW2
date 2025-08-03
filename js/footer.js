function footer() {
  const btn = document.querySelector('#toggle-footer-details');
  const details = document.querySelector('#footer-details');
  
  function toggleFooterDetails() {
    if (details.classList.contains('footer-details-hidden')) {
      details.classList.remove('footer-details-hidden');
      details.classList.add('footer-details-visible');
      btn.textContent = 'Less details ▲';
    } else {
      details.classList.remove('footer-details-visible');
      details.classList.add('footer-details-hidden');
      btn.textContent = 'More details ▼';
    }
  }
  
  if (btn && details) {
    btn.addEventListener('click', toggleFooterDetails);
  }
}

document.addEventListener('DOMContentLoaded', footer);
