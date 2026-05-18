/* =========================
   REVEAL
========================= */

const portfolioItems = document.querySelectorAll(
  `
  .portfolio-title,
  .portfolio-text,
  .start-btn
  `
);

portfolioItems.forEach((item, index) => {

  item.style.opacity = "0";

  item.style.transform = `
    translateY(80px)
    scale(.9)
  `;

  item.style.transition = `
    opacity 1s ease,
    transform 1s cubic-bezier(.17,.89,.32,1.2)
  `;

  setTimeout(() => {

    item.style.opacity = "1";

    item.style.transform = `
      translateY(0)
      scale(1)
    `;

  }, 300 + (index * 250));

});

/* =========================
   PARALLAX BG
========================= */

const hero = document.querySelector(".portfolio-hero");

window.addEventListener("scroll", () => {

  let scrollY = window.scrollY;

  hero.style.backgroundPositionY = `${scrollY * 0.4}px`;

});

/* =========================
   LIGHT SCROLL REVEAL
========================= */

const portfolioItems = document.querySelectorAll(
  `
  .portfolio-title,
  .portfolio-text,
  .start-btn
  `
);

/* =========================
   INITIAL STATE
========================= */

portfolioItems.forEach((item) => {

  item.style.opacity = "0";

  item.style.transform = `
    translateY(40px)
  `;

  item.style.transition = `
    opacity .8s ease,
    transform .8s ease
  `;

});

/* =========================
   INTERSECTION OBSERVER
========================= */

const portfolioObserver = new IntersectionObserver((entries) => {

  entries.forEach((entry) => {

    if(entry.isIntersecting){

      entry.target.style.opacity = "1";

      entry.target.style.transform = `
        translateY(0)
      `;

    }

  });

},{
  threshold:0.2
});

/* =========================
   OBSERVE ITEMS
========================= */

portfolioItems.forEach((item) => {
  portfolioObserver.observe(item);
});

/* =========================
   LIGHT PARALLAX
========================= */

const portfolioSection = document.querySelector(".portfolio-section");

window.addEventListener("scroll", () => {

  let scrollY = window.scrollY;

  portfolioSection.style.backgroundPositionY =
    `${scrollY * 0.15}px`;

});