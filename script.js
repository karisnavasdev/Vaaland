(function () {
  const CA = '6uYAQyXYMQ5sTNPRZmYSVMGTAzgkTrK5mGtHpPYCpump';

  const copyBtn = document.getElementById('copy-ca');
  const caAddress = document.getElementById('ca-address');
  const copyFeedback = document.getElementById('copy-feedback');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');

  function copyCA() {
    navigator.clipboard.writeText(CA).then(function () {
      copyFeedback.textContent = 'Rune copied to clipboard!';
      setTimeout(function () {
        copyFeedback.textContent = '';
      }, 2500);
    }).catch(function () {
      const textarea = document.createElement('textarea');
      textarea.value = CA;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      copyFeedback.textContent = 'Rune copied to clipboard!';
      setTimeout(function () {
        copyFeedback.textContent = '';
      }, 2500);
    });
  }

  if (copyBtn) copyBtn.addEventListener('click', copyCA);
  if (caAddress) caAddress.addEventListener('click', copyCA);

  document.querySelectorAll('.gallery__item img').forEach(function (img) {
    img.addEventListener('click', function () {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add('active');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLightbox();
  });

  const header = document.querySelector('.header');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 50) {
      header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.5)';
    } else {
      header.style.boxShadow = 'none';
    }
  });
})();
