/* =========================
   REVEAL ELEMENTS
========================= */

const revealElements = document.querySelectorAll(
  `
  .hello-box,
  .im-box,
  .will-text,
  .main-photo-wrapper,
  .portfolio-btn,
  .pixel-tag,
  .about-description,
  .sticker
  `
);

/* =========================
   INITIAL STATE
========================= */

revealElements.forEach((el, index) => {

  el.style.opacity = "0";

  el.style.transform = `
    translateY(120px)
    scale(.85)
  `;

  el.style.transition = `
    opacity .9s ease,
    transform 1.1s cubic-bezier(.17,.89,.32,1.2)
  `;

  el.dataset.delay = index * 120;

});

/* =========================
   INTERSECTION OBSERVER
========================= */

const observer = new IntersectionObserver((entries) => {

  entries.forEach((entry) => {

    if(entry.isIntersecting){

      const el = entry.target;

      setTimeout(() => {

        el.style.opacity = "1";

        el.style.transform = `
          translateY(0)
          scale(1)
        `;

      }, el.dataset.delay);

    }

  });

},{
  threshold:0.15
});

/* =========================
   OBSERVE
========================= */

revealElements.forEach((el) => {
  observer.observe(el);
});

/* =========================
   FLOATING STICKERS
========================= */

const stickers = document.querySelectorAll(".sticker");

stickers.forEach((sticker, index) => {

  sticker.animate(
    [
      {
        transform:"translateY(0px)"
      },
      {
        transform:"translateY(-14px)"
      },
      {
        transform:"translateY(0px)"
      }
    ],
    {
      duration:3000 + (index * 350),
      iterations:Infinity,
      easing:"ease-in-out"
    }
  );

});

/* =========================
   PARALLAX EFFECT
========================= */

window.addEventListener("scroll", () => {

  const scrollY = window.scrollY;

  stickers.forEach((sticker, index) => {

    const speed = (index + 1) * 0.03;

    sticker.style.transform = `
      translateY(${scrollY * speed}px)
    `;

  });

});