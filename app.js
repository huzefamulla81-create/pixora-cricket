
document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll("nav button");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((item) => {
        item.classList.remove("active");
      });

      button.classList.add("active");

      const section = button.textContent.trim();

      const heading = document.querySelector("main .heading");

      if (heading) {
        heading.textContent = "🏏 " + section + " Cricket";
      }
    });
  });
});

// Register app service worker
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js")
      .catch((error) => {
        console.log("Service worker error:", error);
      });
  });
}
