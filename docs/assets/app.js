(() => {
  const body = document.body;
  const menu = document.querySelector(".menu");
  const overlay = document.querySelector(".menu-overlay");
  const progress = document.querySelector(".progress span");

  const close = () => {
    body.classList.remove("nav-open");
    if (overlay) overlay.hidden = true;
    if (menu) menu.setAttribute("aria-expanded", "false");
  };

  if (menu) menu.addEventListener("click", () => {
    const open = !body.classList.contains("nav-open");
    body.classList.toggle("nav-open", open);
    if (overlay) overlay.hidden = !open;
    menu.setAttribute("aria-expanded", String(open));
  });
  if (overlay) overlay.addEventListener("click", close);
  document.querySelector(".left")?.addEventListener("click", (event) => {
    if (event.target.closest("a")) close();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
  });

  document.querySelectorAll(".copy-btn").forEach((button) => {
    button.addEventListener("click", async () => {
      const text = button.closest(".code-block")?.querySelector("code")?.innerText || "";
      try {
        await navigator.clipboard.writeText(text);
        button.textContent = "Copied";
        setTimeout(() => { button.textContent = "Copy"; }, 1200);
      } catch (_) {
        button.textContent = "Copy";
        button.title = "Clipboard unavailable — select manually";
      }
    });
  });

  const links = [...document.querySelectorAll(".toc a")];
  const sections = [...document.querySelectorAll(".wp-section")];
  const update = () => {
    let active = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= 110) active = section;
    }
    links.forEach((link) => link.classList.toggle("on", link.getAttribute("href") === `#${active?.id}`));
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    if (progress) progress.style.transform = `scaleX(${ratio})`;
  };
  window.addEventListener("scroll", update, { passive: true });
  update();
})();
