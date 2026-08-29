const revealButton = document.getElementById('revealButton');
const heartTrigger = document.getElementById('heartTrigger');
const photoTrigger = document.getElementById('photoTrigger');
const closeCollageBtn = document.getElementById('closeCollageBtn');
const card = document.getElementById('card');
const birthdayCard = document.getElementById('birthdayCard');
const transitionScreen = document.getElementById('transitionScreen');
const photoCollageScreen = document.getElementById('photoCollageScreen');

if (revealButton && card && transitionScreen) {
  revealButton.addEventListener('click', () => {
    card.classList.add('is-hiding');
    transitionScreen.classList.add('is-visible');
    transitionScreen.setAttribute('aria-hidden', 'false');

    window.setTimeout(() => {
      card.style.display = 'none';
    }, 900);
  });
}

if (heartTrigger && birthdayCard && transitionScreen && card) {
  heartTrigger.addEventListener('click', () => {
    card.classList.add('is-hiding');
    transitionScreen.classList.add('is-visible');
    transitionScreen.setAttribute('aria-hidden', 'false');

    window.setTimeout(() => {
      card.style.display = 'none';
      birthdayCard.classList.add('is-visible');
      birthdayCard.setAttribute('aria-hidden', 'false');
      transitionScreen.classList.remove('is-visible');
      transitionScreen.setAttribute('aria-hidden', 'true');
    }, 700);
  });
}

if (photoTrigger && photoCollageScreen && birthdayCard) {
  photoTrigger.addEventListener('click', () => {
    birthdayCard.classList.add('is-hiding');
    photoCollageScreen.classList.add('is-visible');
    photoCollageScreen.setAttribute('aria-hidden', 'false');

    window.setTimeout(() => {
      birthdayCard.style.display = 'none';
    }, 900);
  });
}

if (closeCollageBtn && photoCollageScreen && birthdayCard && card) {
  closeCollageBtn.addEventListener('click', () => {
    photoCollageScreen.classList.remove('is-visible');
    photoCollageScreen.setAttribute('aria-hidden', 'true');
    birthdayCard.style.display = '';
    birthdayCard.classList.remove('is-visible');
    birthdayCard.classList.remove('is-hiding');
    birthdayCard.setAttribute('aria-hidden', 'true');
    card.style.display = '';
    card.classList.remove('is-hiding');
  });
}
