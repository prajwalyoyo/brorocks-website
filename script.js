"use strict";

const menu = document.querySelector(".nav-menu");
if (menu) {
  const summary = menu.querySelector("summary");
  const mobile = matchMedia("(max-width: 680px)");
  const syncMenu = () => { menu.open = !mobile.matches; };
  syncMenu();
  mobile.addEventListener("change", syncMenu);
  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (mobile.matches) {
        menu.open = false;
        // Focus the anchor destination instead of leaving focus in the hidden menu.
        const target = document.getElementById(link.hash.slice(1));
        if (target) {
          target.tabIndex = -1;
          target.focus({ preventScroll: true });
        }
      }
    });
  });
  menu.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobile.matches && menu.open) {
      menu.open = false;
      summary.focus();
    }
  });
}

const votes = [...document.querySelectorAll("[data-vote]")];
const feedback = document.querySelector(".poll-status");
if (feedback) {
  votes.forEach((button) => {
    button.addEventListener("click", () => {
      votes.forEach((choice) => choice.setAttribute("aria-pressed", String(choice === button)));
      feedback.textContent = button.dataset.vote + " picked! Demo only; nothing was submitted.";
    });
  });
}
