document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll(".count");
  const speed = 90; // smaller = faster

  window.addEventListener("load", () => {
    counters.forEach((counter) => {
      const updateCount = () => {
        const target = +counter.getAttribute("data-target");
        const count = +counter.innerText.replace(/\D/g, "");

        const increment = target / speed;

        if (count < target) {
          counter.innerText =
            Math.ceil(count + increment).toLocaleString() + "+";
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
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
    },
    navigation: {
      nextEl: ".btn-next",
      prevEl: ".btn-prev",
    },
  });

  var swiper2 = new Swiper(".mySwiper", {
    slidesPerView: 4,
    spaceBetween: 30,
    centeredSlides: true,
    loop: true,
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
    },
    navigation: {
      nextEl: ".btn-next2",
      prevEl: ".btn-prev2",
    },
  });

  // Artist Card Button
  // const artCardBtn = document.querySelector(".artCard-btn");

  // artCardBtn.forEach((button) => {
  //   button.addEventListener("click", () => {
  //     button.classList.toggle("followed");
  //     button.textContent = button.classList.contains("Followed")
  //       ? "Followed"
  //       : "Follow";
  //   });
  // });

  const buttons = document.querySelectorAll(".artCard-btn");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      button.classList.toggle("followed");
      button.textContent = button.classList.contains("followed")
        ? "Followed"
        : "Follow";
    });
  });

// GSAP Animation




});
