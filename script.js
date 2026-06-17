/* ==========================
   MENU MOBILE
========================== */

const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

/* ==========================
   SCROLL ANIMATION
========================== */

const reveals = document.querySelectorAll('.reveal');

function revealElements() {

  reveals.forEach(element => {

    const windowHeight = window.innerHeight;
    const elementTop = element.getBoundingClientRect().top;

    if(elementTop < windowHeight - 100){
      element.classList.add('active');
    }

  });

}

window.addEventListener('scroll', revealElements);
revealElements();

/* ==========================
   MODAL GALLERY
========================== */

const modal = document.getElementById('imageModal');
const modalImg = document.getElementById('modalImg');

document.querySelectorAll('.gallery-item')
.forEach(img => {

  img.addEventListener('click', () => {

    modal.style.display = 'block';
    modalImg.src = img.src;

  });

});

document.querySelector('.close')
.addEventListener('click', () => {
  modal.style.display = 'none';
});

/* ==========================
   BACK TO TOP
========================== */

const backToTop =
document.getElementById('backToTop');

window.addEventListener('scroll', () => {

  if(window.scrollY > 400){
    backToTop.style.display = 'block';
  }else{
    backToTop.style.display = 'none';
  }

});

backToTop.addEventListener('click', () => {

  window.scrollTo({
    top:0,
    behavior:'smooth'
  });

});

/* ==========================
   SCORE COUNTER
========================== */

const score =
document.getElementById('score');

let count = 0;

const target = 9999;

const interval = setInterval(() => {

  count += 57;

  score.textContent = count;

  if(count >= target){
    score.textContent = target;
    clearInterval(interval);
  }

}, 20);