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

  document.querySelectorAll("form.contact-form").forEach((form) => {
    const button = form.querySelector(".form-submit");
    const status = form.querySelector(".form-status");
    if (!button || !status || !window.fetch) return;
    const text = isChinese
      ? { busy: "正在发送…", ok: "留言已收到，谢谢！我们会尽快回复您。", fail: "没有发送成功，请直接发邮件到 vopen88888@gmail.com。" }
      : { busy: "Sending…", ok: "Thank you! We have received your message and will reply soon.", fail: "Your message could not be sent. Please email us at vopen88888@gmail.com." };
    const show = (message, color) => {
      status.textContent = message;
      status.style.color = color;
      status.style.display = "block";
    };
    let sending = false;
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (sending) return;
      sending = true;
      const label = button.textContent;
      button.disabled = true;
      button.textContent = text.busy;
      status.style.display = "none";
      const abort = new AbortController();
      const timer = setTimeout(() => abort.abort(), 20000);
      try {
        const response = await fetch(form.action, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" },
          signal: abort.signal,
        });
        if (!response.ok) throw new Error(String(response.status));
        form.reset();
        show(text.ok, "#22c55e");
      } catch (error) {
        show(text.fail, "#f87171");
      } finally {
        clearTimeout(timer);
        button.disabled = false;
        button.textContent = label;
        sending = false;
      }
    });
  });

})();
