// Page Loader
window.onload = function () {
  setTimeout(() => {
    const loader = document.getElementById("onload-loader");
    const content = document.getElementById("onload-content");

    loader.classList.add("fade-out");

    setTimeout(() => {
      loader.classList.add("onload-hidden");
      content.classList.remove("onload-hidden");

      // ✅ Start counters AFTER loader hides
      startCounters();
    }, 500);
  }, 1000);
};

document.addEventListener("DOMContentLoaded", () => {
  // ✅ Counter Function (called after loader)
  function startCounters() {
    const counters = document.querySelectorAll(".count");
    const totalDuration = 3000; // total time for animation (2s)
    const easeOutQuad = (t) => t * (2 - t);

    // ✅ Reset all counters to 0 at start
    counters.forEach((counter) => {
      counter.innerText = "0 +";
    });

    // Start counting animation
    counters.forEach((counter) => {
      const target = Number(counter.getAttribute("data-target")) || 0;
      let startTime = null;

      const updateCount = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / totalDuration, 1);

        const easedProgress = easeOutQuad(progress);
        const current = Math.floor(target * easedProgress);

        // Animate number normally
        if (progress < 1) {
          counter.innerText = current.toLocaleString() + " +";
          requestAnimationFrame(updateCount);
        } else {
          // After reaching target, format final value (K / L)
          counter.innerText = formatNumber(target) + " +";
        }
      };

      requestAnimationFrame(updateCount);
    });
  }

  // ✅ Format numbers for thousands (K) and lakhs (L)
  function formatNumber(num) {
    if (num >= 100000) {
      return Math.floor(num / 100000) + "L";
    } else if (num >= 1000) {
      return Math.floor(num / 1000) + "K";
    } else {
      return num.toString();
    }
  }

  // Make function available globally for the loader callback
  window.startCounters = startCounters;
  // Swiper 1st Card

  let swiper = new Swiper(".swiper1", {
    slidesPerView: 3,
    spaceBetween: 20,
    centeredSlides: true,
    loop: true,
    breakpoints: {
      320: {
        slidesPerView: 1,
      },

      768: {
        slidesPerView: 2,
      },
      1200: {
        slidesPerView: 3,
      },
    },
    autoplay: {
      delay: 2000,
      disableOnInteraction: false,
    },
    navigation: {
      nextEl: ".btn-next",
      prevEl: ".btn-prev",
    },
  });
  let swiper2 = new Swiper(".mySwiper", {
    slidesPerView: 4,
    spaceBetween: 30,
    centeredSlides: true,
    loop: true,
    breakpoints: {
      320: {
        slidesPerView: 1,
      },
      576: {
        slidesPerView: 2,
        spaceBetween: 10,
      },
      768: {
        slidesPerView: 3,
        spaceBetween: 20,
      },
      1200: {
        slidesPerView: 4,
        spaceBetween: 30,
      },
    },
    autoplay: {
      delay: 2000,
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
});

// Cursor Initialization

const cursor = document.querySelector(".cursor");
const anchor = document.querySelectorAll("a");
const cursorBtn = document.querySelectorAll("button");

document.addEventListener("mousemove", function (e) {
  var x = e.clientX;
  var y = e.clientY;
  cursor.style.transform = `translate3d(calc(${e.clientX}px - 50%), calc(${e.clientY}px - 50%), 0)`;
});

document.addEventListener("mousedown", function () {
  cursor.classList.add("click");
});

document.addEventListener("mouseup", function () {
  cursor.classList.remove("click");
});

anchor.forEach((item) => {
  item.addEventListener("mouseover", () => {
    cursor.classList.add("hover");
  });
  item.addEventListener("mouseleave", () => {
    cursor.classList.remove("hover");
  });
});

cursorBtn.forEach((item) => {
  item.addEventListener("mouseover", () => {
    cursor.classList.add("hover");
  });
  item.addEventListener("mouseleave", () => {
    cursor.classList.remove("hover");
  });
});
