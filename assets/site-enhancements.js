(function () {
  const isChinese = document.documentElement.lang.toLowerCase().startsWith("zh");
  const file = (location.pathname.split("/").pop() || "index.html").split("?")[0];
  const nav = document.querySelector("nav");
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");
  const logo = document.querySelector(".nav-logo");

  if (logo) logo.setAttribute("href", "index.html");

  if (nav && !nav.querySelector(".language-switch")) {
    const language = document.createElement("a");
    language.className = "language-switch";
    language.href = isChinese ? `../${file}` : `zh-cn/${file}`;
    language.textContent = isChinese ? "EN" : "中文";
    language.setAttribute("aria-label", isChinese ? "Switch to English" : "切换到中文");
    nav.insertBefore(language, hamburger && hamburger.parentNode === nav ? hamburger : null);
  }

  if (mobileMenu && !mobileMenu.querySelector(".language-switch")) {
    const mobileLanguage = document.createElement("a");
    mobileLanguage.className = "language-switch";
    mobileLanguage.href = isChinese ? `../${file}` : `zh-cn/${file}`;
    mobileLanguage.textContent = isChinese ? "English" : "中文";
    mobileMenu.appendChild(mobileLanguage);
  }

  document.querySelectorAll('a[href="#"]').forEach((link) => {
    if (link.classList.contains("nav-logo")) return;
    link.addEventListener("click", (event) => event.preventDefault());
    link.classList.add("disabled-link");
    link.setAttribute("aria-disabled", "true");
  });

  document.querySelectorAll("video").forEach((video) => {
    video.setAttribute("controlsList", "nodownload noremoteplayback");
    video.disablePictureInPicture = true;
    video.addEventListener("contextmenu", (event) => event.preventDefault());
  });

  document.querySelectorAll(".wire-saw-field").forEach((section) => {
    const video = section.querySelector("video");
    if (!video) return;
    section.querySelectorAll(".ws-jump").forEach((button) => {
      button.addEventListener("click", () => {
        video.currentTime = Number(button.dataset.t) || 0;
        video.play().catch(() => {});
        video.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });
  });

})();
