(() => {
  const cv = document.querySelector(".academic-cv");
  if (!cv) return;
  const guide = cv.querySelector(".cv-guide");
  const head = guide.querySelector("#face");
  const chapters = guide.querySelector(".cv-chapters");
  const sections = Array.from(cv.querySelectorAll(".cv-content > section"));
  const labels = sections.map((section) => section.getAttribute("aria-label") || section.querySelector("h2").textContent.trim());
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const clamp = (value) => Math.max(0, Math.min(1, value));
  const smooth = (value) => clamp(value) ** 2 * (3 - 2 * clamp(value));
  const format = (n) => String(n).padStart(2, "0");
  const smiles = new Set(["education", "technical-skills", "leadership-and-activities", "awards-and-honors"]);
  const choices = Array.from(cv.querySelectorAll(".cv-choice"));
  const previousLinks = {
    "#international-journal-publications": "cv-journal",
    "#international-conference-publications": "cv-conference",
    "#domestic-conference-publications": "cv-conference",
    "#intellectual-property": "cv-patent",
  };
  function showResults(section, selected) {
    for (const choice of section.querySelectorAll(".cv-choice")) {
      const expanded = choice === selected;
      choice.setAttribute("aria-expanded", String(expanded));
      document.getElementById(choice.getAttribute("aria-controls")).hidden = !expanded;
    }
    sync();
  }
  function restoreCategory() {
    const id = previousLinks[location.hash] || location.hash.slice(1);
    const selected = choices.find((choice) => choice.id === id);
    if (selected) {
      const section = selected.closest("section");
      showResults(section, selected);
      section.scrollIntoView({ block: "start" });
    }
  }
  for (const choice of choices) {
    const section = choice.closest("section");
    choice.addEventListener("click", () => {
      const open = choice.getAttribute("aria-expanded") === "false";
      showResults(section, open ? choice : null);
      // Returning from a paper should restore the same group without adding history for each toggle.
      history.replaceState(history.state, "", "#" + (open ? choice.id : section.id));
      if (open && choice.getBoundingClientRect().bottom > window.innerHeight - 160) {
        section.scrollIntoView({ block: "start", behavior: reduced.matches ? "instant" : "smooth" });
      }
    });
    const tile = choice.querySelector(".cv-app");
    choice.addEventListener("pointermove", (event) => {
      if (reduced.matches || event.pointerType !== "mouse") return;
      const rect = choice.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      tile.style.rotate = `${-y} ${x} 0 ${Math.hypot(x, y) * 24}deg`;
    });
    choice.addEventListener("pointerleave", () => tile.style.removeProperty("rotate"));
  }

  // A skill hint can be previewed with a pointer or pinned by tapping the tool.
  let hint = null,
    pinned = false;
  function setHint(tool, pin = false) {
    hint?.setAttribute("aria-expanded", "false");
    hint = tool;
    pinned = pin;
    hint?.setAttribute("aria-expanded", "true");
  }
  for (const tool of cv.querySelectorAll(".cv-tool")) {
    tool.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "mouse" && !pinned) setHint(tool);
    });
    tool.addEventListener("pointerleave", () => {
      if (hint === tool && !pinned) setHint(null);
    });
    tool.addEventListener("focus", () => {
      if (tool.matches(":focus-visible")) setHint(tool);
    });
    tool.addEventListener("click", () => {
      if (hint === tool && pinned) setHint(null);
      else setHint(tool, true);
    });
    tool.addEventListener("blur", () => {
      if (hint === tool) setHint(null);
    });
  }
  document.addEventListener("pointerdown", (event) => {
    if (hint && !hint.contains(event.target)) setHint(null);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (hint) return setHint(null);
    const choice = event.target.closest(".academic-cv section")?.querySelector('.cv-choice[aria-expanded="true"]');
    if (choice) {
      choice.click();
      choice.focus({ preventScroll: true });
    }
  });
  let active = -1,
    frame = 0;
  function jumpLink(selector, i) {
    const link = guide.querySelector(selector);
    if (sections[i]) {
      link.href = "#" + sections[i].id;
      link.setAttribute("aria-label", "Go to " + labels[i]);
    } else {
      link.removeAttribute("href");
      link.removeAttribute("aria-label");
    }
  }
  function update() {
    frame = 0;
    const { top, bottom } = cv.getBoundingClientRect();
    const nav = parseFloat(getComputedStyle(document.body).paddingTop) || 62;
    const y = Math.max(0, nav - top);
    const size = guide.querySelector(".cv-illustration").offsetWidth;
    const guideStyle = getComputedStyle(guide);
    const mobile = guideStyle.getPropertyValue("--cv-compact") === "1";
    const padding = parseFloat(getComputedStyle(sections[0]).paddingTop);
    const bar = mobile ? guide.offsetHeight : 0;
    const height = window.innerHeight - nav;
    // Cap the reading line so even the shortest section can be reached by its anchor.
    const line = nav + Math.max(bar + 30, Math.min(145, height * 0.28));
    const starts = sections.map((section) => section.getBoundingClientRect().top);
    let index = 0;
    while (index + 1 < starts.length && starts[index + 1] <= line) index++;
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1) {
      const requested = sections.findIndex((section) => "#" + section.id === location.hash);
      index = requested >= index ? requested : sections.length - 1;
    }
    const fraction = clamp((line - starts[index]) / Math.max(1, (starts[index + 1] ?? bottom) - starts[index]));
    const progress = mobile ? smooth(y / (size * 0.74)) : smooth(y / Math.max(1, starts[1] - starts[0]));
    const motion = reduced.matches ? Number(progress >= 0.95) : progress;
    const ready = mobile ? progress === 1 : progress > 0.32;
    cv.style.setProperty("--cv-nav", nav + "px");
    guide.style.setProperty("--cv-rotation", (reduced.matches ? 0 : (index + fraction) * 22) + "deg");
    guide.style.setProperty("--cv-scale", 1 - motion * (mobile ? 1 - 52 / size : 0.25));
    if (mobile) {
      guide.style.setProperty("--cv-lift", ((size - bar) / 2 + padding) * (1 - motion) + "px");
      guide.style.setProperty("--cv-bar-opacity", smooth((motion - 0.45) / 0.55));
      guide.style.removeProperty("--cv-drift");
      guide.style.removeProperty("--cv-offset");
    } else {
      const space = Math.max(0, (height - size) / 2 - padding);
      const drift = (space * 0.74 + (reduced.matches ? 0 : 14 * Math.sin((index + fraction) * Math.PI))) * motion;
      const clearance = bottom - nav - size - 120;
      guide.style.setProperty("--cv-drift", Math.min(drift, Math.max(0, clearance)) + "px");
      guide.style.setProperty("--cv-offset", -size * 0.1 * motion + "px");
    }
    chapters.hidden = !ready;
    if (index !== active) {
      active = index;
      guide.querySelector(".cv-current").textContent = labels[index];
      guide.querySelector(".cv-index").textContent = format(index + 1) + " / " + format(sections.length);
      jumpLink(".cv-previous", index - 1);
      jumpLink(".cv-next", index + 1);
      head.dataset.expression = smiles.has(sections[index].id) ? "smile" : "auto";
    }
    const lookY = Math.round((0.5 - fraction) * 16) / 10;
    const lookX = index || y > 50 ? "0.65" : "0.1";
    if (head.dataset.lookX !== lookX) head.dataset.lookX = lookX;
    if (head.dataset.lookY !== String(lookY)) head.dataset.lookY = lookY;
  }
  function sync() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  // Leave the first screen and the sticky portrait in place. Later rows enter only once.
  function revealOnScroll() {
    if (reduced.matches || !("IntersectionObserver" in window)) return;
    const inset = 52;
    const targets = cv.querySelectorAll(".cv-content section > h2, .cv-record, .cv-choice, .cv-toolset");
    const pending = Array.from(targets).filter((item) => item.getBoundingClientRect().top >= innerHeight - inset);
    const reveals = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          reveals.unobserve(target);
          target.classList.replace("cv-pending", "cv-entering");
        }
      },
      { rootMargin: `0px 0px -${inset}px` }
    );
    for (const item of pending) {
      item.classList.add("cv-pending");
      reveals.observe(item);
    }
    cv.addEventListener("focusin", (event) => {
      const item = event.target.closest(".cv-pending, .cv-entering");
      if (!item) return;
      reveals.unobserve(item);
      item.classList.remove("cv-pending", "cv-entering");
    });
    cv.addEventListener("animationend", (event) => {
      if (event.animationName === "cv-arrive") event.target.classList.remove("cv-entering");
    });
    reduced.addEventListener(
      "change",
      () => {
        reveals.disconnect();
        for (const item of pending) item.classList.remove("cv-pending", "cv-entering");
      },
      { once: true }
    );
  }

  window.addEventListener("scroll", sync, { passive: true });
  window.addEventListener("resize", sync);
  window.addEventListener("pageshow", sync);
  window.addEventListener("hashchange", sync);
  window.addEventListener("hashchange", restoreCategory);
  reduced.addEventListener("change", sync);
  const observer = new ResizeObserver(sync);
  observer.observe(cv);
  observer.observe(document.body);
  restoreCategory();
  update();
  revealOnScroll();
})();
