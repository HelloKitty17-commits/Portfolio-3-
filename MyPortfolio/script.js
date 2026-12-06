
// Loading screen
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").classList.add("hide");
  }, 700);
});

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

// Scroll reveal animation
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach(element => {
  observer.observe(element);
});

// Animated hero text
const words = [
  "digital world.",
  "creative ideas.",
  "technology.",
  "future."
];

let wordIndex = 0;
const changingText = document.getElementById("changingText");

setInterval(() => {
  changingText.style.opacity = 0;

  setTimeout(() => {
    wordIndex = (wordIndex + 1) % words.length;
    changingText.textContent = words[wordIndex];
    changingText.style.opacity = 1;
  }, 350);
}, 2500);

// Custom cursor
const cursor = document.querySelector(".cursor");
const cursorDot = document.querySelector(".cursor-dot");

if (window.matchMedia("(pointer: fine)").matches) {
  document.addEventListener("mousemove", event => {
    cursor.style.left = event.clientX + "px";
    cursor.style.top = event.clientY + "px";

    cursorDot.style.left = event.clientX + "px";
    cursorDot.style.top = event.clientY + "px";
  });

  document.querySelectorAll("a, button").forEach(item => {
    item.addEventListener("mouseenter", () => {
      cursor.style.width = "55px";
      cursor.style.height = "55px";
    });

    item.addEventListener("mouseleave", () => {
      cursor.style.width = "35px";
      cursor.style.height = "35px";
    });
  });
}

// 3D orb movement
const orbWrap = document.getElementById("orbWrap");

if (window.matchMedia("(pointer: fine)").matches) {
  document.addEventListener("mousemove", event => {
    const x = (event.clientX / window.innerWidth - 0.5) * 20;
    const y = (event.clientY / window.innerHeight - 0.5) * 20;

    orbWrap.style.transform = `translate(${-x}px, ${-y}px)`;
  });
}

// Project card tilt
document.querySelectorAll(".project-card").forEach(card => {
  card.addEventListener("mousemove", event => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const rotateY = ((x / rect.width) - 0.5) * 8;
    const rotateX = ((0.5 - y / rect.height)) * 8;

    card.style.transform =
      `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});
