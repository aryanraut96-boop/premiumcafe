window.onload = function () {
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  console.log("Menu Toggle:", menuToggle);
  console.log("Nav Links:", navLinks);

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
      console.log("Menu clicked");
    });
  }
};
