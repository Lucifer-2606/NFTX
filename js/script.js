const counters = document.querySelectorAll(".count");
const speed = 90; // smaller = faster

window.addEventListener("load", () => {
  counters.forEach((counter) => {
    const updateCount = () => {
      const target = +counter.getAttribute("data-target");
      const count = +counter.innerText.replace(/\D/g, "");

      const increment = target / speed;

      if (count < target) {
        counter.innerText = Math.ceil(count + increment).toLocaleString() + "+";
        setTimeout(updateCount, 20);
      } else {
        counter.innerText = target.toLocaleString() + "+";
      }
    };

    updateCount();
  });
});
// Swiper 1st Card

let swiper = new Swiper(".swiper", {
  centeredSlides: true,
  slidesPerView: 3,
  spaceBetween: 30,
  loop: true,
  // autoplay: {
  //   delay: 4000,
  //   disableOnInteraction: false,
  // },
  navigation: {
    nextEl: ".btn-next",
    prevEl: ".btn-prev",
  },
});
