// Gallery lightbox: tap a photo to enlarge it, then step with Previous/Next, arrow keys, Esc or a tap outside.
const lightbox = document.getElementById("lightbox");
const shots = [...document.querySelectorAll("[data-lightbox]")];
if (lightbox && shots.length) {
  const big = lightbox.querySelector("img");
  let index = 0;
  const show = (i) => {
    index = (i + shots.length) % shots.length;
    big.src = shots[index].dataset.lightbox;
    big.alt = shots[index].querySelector("img")?.alt ?? "";
  };
  shots.forEach((shot, i) => shot.addEventListener("click", () => { show(i); lightbox.showModal(); }));
  lightbox.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") show(index + 1);
    if (e.key === "ArrowLeft") show(index - 1);
  });
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) lightbox.close(); });
  lightbox.querySelector("[data-close]")?.addEventListener("click", () => lightbox.close());
  lightbox.querySelector("[data-next]")?.addEventListener("click", () => show(index + 1));
  lightbox.querySelector("[data-prev]")?.addEventListener("click", () => show(index - 1));
}
