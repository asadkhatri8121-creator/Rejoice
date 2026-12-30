
document.addEventListener("DOMContentLoaded", () => {

  // PRELOADER
  const loader = document.getElementById("loader");

  function hideLoader() {
    loader.classList.add("hide");
  }

  window.addEventListener("load", () => {
    setTimeout(hideLoader, 900);
  });

  // Fallback for slow external resources
  setTimeout(hideLoader, 3500);


  // CUSTOM CURSOR
  const cursor = document.getElementById("cursor");
  const dot = document.getElementById("cursorDot");

  if (window.matchMedia("(pointer: fine)").matches) {

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;

    window.addEventListener("mousemove", event => {
      mouseX = event.clientX;
      mouseY = event.clientY;

      dot.style.left = mouseX + "px";
      dot.style.top = mouseY + "px";
    });

    function animateCursor() {
      cursorX += (mouseX - cursorX) * 0.16;
      cursorY += (mouseY - cursorY) * 0.16;

      cursor.style.left = cursorX + "px";
      cursor.style.top = cursorY + "px";

      requestAnimationFrame(animateCursor);
    }

    animateCursor();

    document.querySelectorAll("a, button, .experience-row, .work-card")
      .forEach(element => {

        element.addEventListener("mouseenter", () => {
          cursor.classList.add("hover");
        });

        element.addEventListener("mouseleave", () => {
          cursor.classList.remove("hover");
        });

      });
  }


  // MENU
  const menuButton = document.getElementById("menuButton");
  const menuClose = document.getElementById("menuClose");
  const menuPanel = document.getElementById("menuPanel");

  function openMenu() {
    menuPanel.classList.add("open");
    menuButton.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeMenu() {
    menuPanel.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  menuButton.addEventListener("click", openMenu);
  menuClose.addEventListener("click", closeMenu);

  menuPanel.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });


  // SCROLL REVEAL
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries, obs) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          obs.unobserve(entry.target);
        }

      });

    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -35px 0px"
    });

    revealElements.forEach(element => observer.observe(element));

  } else {
    revealElements.forEach(element => element.classList.add("show"));
  }


  // NAVIGATION ACTIVE STATE
  const sections = document.querySelectorAll("main section[id]");

  if ("IntersectionObserver" in window) {

    const navObserver = new IntersectionObserver(entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {
          menuPanel.querySelectorAll("nav a").forEach(link => {
            link.classList.toggle(
              "current",
              link.getAttribute("href") === "#" + entry.target.id
            );
          });
        }

      });

    }, {
      rootMargin: "-40% 0px -50% 0px"
    });

    sections.forEach(section => navObserver.observe(section));
  }


  // HERO PARALLAX
  const heroImage = document.querySelector(".hero-image");

  if (window.matchMedia("(min-width: 701px)").matches) {

    window.addEventListener("scroll", () => {

      const scroll = window.scrollY;

      if (scroll < window.innerHeight) {
        heroImage.style.backgroundPositionY =
          `calc(50% + ${scroll * 0.12}px)`;
      }

    }, { passive: true });

  }


  // EXPERIENCE IMAGE INTERACTION
  document.querySelectorAll(".experience-row").forEach(row => {

    row.addEventListener("mouseenter", () => {
      row.style.zIndex = "2";
    });

    row.addEventListener("mouseleave", () => {
      row.style.zIndex = "1";
    });

  });


  // FOOTER BACK TO TOP
  document.querySelector(".back-top").addEventListener("click", event => {
    event.preventDefault();

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });

});
