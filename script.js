const cards = document.querySelectorAll('.video-card');
const modal = document.getElementById('videoModal');
const modalVideo = document.getElementById('modalVideo');
const closeBtn = document.querySelector('.close');

cards.forEach(card => {
  card.addEventListener('click', () => {
    modal.style.display = 'flex';
    modalVideo.src = card.dataset.video + "?autoplay=1";
  });
});

closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
  modalVideo.src = "";
});
