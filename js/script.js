// js/script.js

// =========================
// BOTÓN HERO
// =========================

const button = document.querySelector('.hero-btn');

button.addEventListener('mouseenter', () => {

  button.style.transform =
    'translateY(-5px) scale(1.02)';

});

button.addEventListener('mouseleave', () => {

  button.style.transform =
    'translateY(0px) scale(1)';

});

// =========================
// MARQUEE INFINITO
// =========================

const marqueeTrack =
  document.querySelector('.marquee-track');

marqueeTrack.innerHTML += marqueeTrack.innerHTML;
// =========================
// SCROLL SUAVE + DINÁMICO
// =========================

const lenis = new Lenis({
  duration: 1.2,
  smoothWheel: true,
  smoothTouch: false,
  easing: (t) => 1 - Math.pow(1 - t, 4),
});

// LOOP
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// =========================
// ANIMACIÓN AL HACER SCROLL
// =========================

const observer = new IntersectionObserver((entries) => {

  entries.forEach((entry) => {

    if(entry.isIntersecting){

      entry.target.classList.add('show-element');

    }

  });

}, {
  threshold: 0.15
});

// ELEMENTOS
const hiddenElements =
  document.querySelectorAll(
    '.hero-container, .about-left, .about-right, .sticker'
  );

hiddenElements.forEach((el) => {

  el.classList.add('hidden-element');

  observer.observe(el);

});
// =========================
// FLOAT RANDOM ELEMENTS
// =========================

const floatingItems =
  document.querySelectorAll('.float-item');

floatingItems.forEach((item, index) => {

  item.style.animationDelay =
    `${index * 0.2}s`;

});
// =========================
// PROJECTS SLIDER
// =========================

const sliderTrack =
  document.querySelector('.slider-track');

const nextBtn =
  document.querySelector('.next-btn');

const prevBtn =
  document.querySelector('.prev-btn');

nextBtn.addEventListener('click', () => {

  sliderTrack.scrollBy({
    left:320,
    behavior:'smooth'
  });

});

prevBtn.addEventListener('click', () => {

  sliderTrack.scrollBy({
    left:-320,
    behavior:'smooth'
  });

});
// =========================
// CV BUTTON EFFECT
// =========================

const cvBtn =
  document.querySelector('.cv-btn');

if(cvBtn){

  cvBtn.addEventListener('mouseenter', () => {

    cvBtn.style.transform =
      'translateY(-6px) scale(1.03)';

  });

  cvBtn.addEventListener('mouseleave', () => {

    cvBtn.style.transform =
      'translateY(0px) scale(1)';

  });

}
// DUPLICA AUTOMÁTICAMENTE EL TEXTO DE LA CINTA
// PARA QUE EL LOOP SEA MÁS FLUIDO

const tickerTrack = document.querySelector('.ticker-track');

tickerTrack.innerHTML += tickerTrack.innerHTML;

const stickers = document.querySelectorAll(".sticker");

stickers.forEach((sticker, index) => {

  sticker.animate(
    [
      { transform: "translateY(0px)" },
      { transform: "translateY(-12px)" },
      { transform: "translateY(0px)" }
    ],
    {
      duration: 3000 + (index * 400),
      iterations: Infinity
    }
  );

});

