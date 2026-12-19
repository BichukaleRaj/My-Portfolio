(function () {
  const data = window.UI2_DATA;
  if (!data) return;

  const ICONS = {
    sparkles:
      '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z"/></svg>',
    cpu:
      '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="7" y="7" width="10" height="10" rx="1"/><path d="M9 1v3m6-3v3M9 20v3m6-3v3M20 9h3m-3 6h3M1 9h3m-3 6h3"/></svg>',
    cube:
      '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/></svg>',
    github:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>',
  };

  function el(tag, className, text) {
    const n = document.createElement(tag);
    if (className) n.className = className;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  let toastTimer = null;
  function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2500);
  }

  // 1. Hero & Profile
  document.getElementById("heroGreeting").textContent = data.profile.greeting;
  document.getElementById("heroTitle").textContent = data.profile.headline;
  document.getElementById("heroSubRole").textContent = data.profile.subRole;
  document.getElementById("heroBio").textContent = data.profile.bio;
  document.getElementById("heroPortrait").src = data.profile.portraitPath;
  document.getElementById("yearSpan").textContent = String(new Date().getFullYear());

  // 2. Stats Strip
  const statsBar = document.getElementById("statsBar");
  data.stats.forEach((s) => {
    const item = el("div", "stat-item");
    item.append(el("span", "stat-value", s.value), el("span", "stat-label", s.label));
    statsBar.appendChild(item);
  });

  // 3. Core Focus Cards (3-col "Services" layout)
  const focusGrid = document.getElementById("focusGrid");
  data.focusAreas.forEach((f) => {
    const wrap = el("div", f.featured ? "focus-card-wrap featured" : "focus-card-wrap");
    const card = el("article", "focus-card");
    const ic = el("div", "focus-icon");
    ic.innerHTML = ICONS[f.icon] || ICONS.cpu;
    card.append(ic, el("h3", "", f.title), el("p", "", f.desc));
    const tags = el("div", "focus-tags");
    f.tags.forEach((t) => tags.appendChild(el("span", "", t)));
    card.appendChild(tags);
    wrap.appendChild(card);
    focusGrid.appendChild(wrap);
  });

  // 4. Tabbed Highlights Cards
  const tabKeys = ["experience", "education", "certifications", "beyond"];
  let activeTab = "experience";
  const highlightsGrid = document.getElementById("highlightsGrid");
  const tabDots = document.getElementById("tabDots");

  function renderHighlights() {
    highlightsGrid.innerHTML = "";
    const items = data.highlightsTabs[activeTab] || [];
    items.forEach((item) => {
      const card = el("article", "highlight-card");
      card.append(
        el("div", "highlight-avatar", item.badge),
        el("h3", "", item.title),
        el("div", "highlight-sub", item.sub),
        el("span", "highlight-pill", item.pill),
        el("p", "", item.text)
      );
      highlightsGrid.appendChild(card);
    });

    tabDots.innerHTML = "";
    tabKeys.forEach((k) => {
      const dot = el("button", k === activeTab ? "tab-dot active" : "tab-dot");
      dot.type = "button";
      dot.setAttribute("aria-label", `Show ${k}`);
      dot.addEventListener("click", () => selectTab(k));
      tabDots.appendChild(dot);
    });
  }

  function selectTab(key) {
    activeTab = key;
    document.querySelectorAll(".tab-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === key);
    });
    renderHighlights();
  }

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => selectTab(btn.dataset.tab));
  });
  renderHighlights();

  // 5. Projects (always show all projects — no filter tabs — with GitHub repo link slot)
  const projectsGrid = document.getElementById("projectsGrid");

  function makeRepoBadge(proj) {
    if (proj.repoUrl) {
      const a = el("a", "repo-link-pill");
      a.href = proj.repoUrl;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.innerHTML = `${ICONS.github}<span>GitHub Repo</span>`;
      a.addEventListener("click", (e) => e.stopPropagation());
      return a;
    }
    const span = el("span", "repo-link-pill pending");
    span.innerHTML = `${ICONS.github}<span>GitHub · Link coming soon</span>`;
    return span;
  }

  function renderProjects() {
    projectsGrid.innerHTML = "";
    data.projects.forEach((proj) => {
      const cardCls = proj.highlighted ? "project-card project-card-featured" : "project-card";
      const card = el("div", cardCls);
      card.setAttribute("role", "button");
      card.tabIndex = 0;
      const preview = el("div", `project-preview theme-${proj.theme}`);
      if (proj.image) {
        const img = el("img");
        img.src = proj.image;
        img.alt = proj.title;
        img.loading = "lazy";
        preview.appendChild(img);
      }

      const overlay = el("div", "preview-overlay");
      const top = el("div", "preview-top");
      top.appendChild(el("span", proj.highlighted ? "preview-eyebrow-hot" : "", proj.cardEyebrow));
      const badgeCls = proj.highlighted
        ? "preview-badge fyp"
        : proj.status === "Built"
          ? "preview-badge built"
          : "preview-badge";
      top.appendChild(el("span", badgeCls, proj.status));

      const bottomBlock = el("div", "preview-bottom");
      const headline = el("div", "preview-headline");
      proj.cardLines.forEach((l) => headline.appendChild(el("span", "", l)));
      bottomBlock.appendChild(headline);

      if (proj.shortPitch) {
        bottomBlock.appendChild(el("p", "preview-pitch", proj.shortPitch));
      }

      if (proj.cardMetrics) {
        const metrics = el("div", "preview-metrics");
        proj.cardMetrics.forEach((m) => metrics.appendChild(el("span", "", m)));
        bottomBlock.appendChild(metrics);
      }

      overlay.append(top, bottomBlock);
      preview.appendChild(overlay);

      const meta = el("div", "project-meta");
      const left = el("div");
      left.append(el("div", "project-meta-title", proj.title), el("div", "project-meta-sub", proj.subtitle));
      const right = el("div", "project-meta-right");
      right.append(makeRepoBadge(proj), el("span", "project-num", proj.num));
      meta.append(left, right);

      card.append(preview, meta);
      card.addEventListener("click", () => openProjectModal(proj));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openProjectModal(proj);
        }
      });
      projectsGrid.appendChild(card);
    });
  }

  renderProjects();

  // 6. Contact Strip (clean labels, ZERO raw URLs shown!)
  const contactStrip = document.getElementById("contactStrip");
  function makeContactPill({ label, value, href, copyText }) {
    const pill = el(href ? "a" : "button", "contact-pill");
    if (href) {
      pill.href = href;
      pill.target = "_blank";
      pill.rel = "noopener noreferrer";
    } else {
      pill.type = "button";
    }
    pill.append(el("span", "contact-pill-label", label), el("span", "contact-pill-val", value));
    if (copyText) {
      pill.addEventListener("click", () => {
        navigator.clipboard?.writeText(copyText).then(
          () => showToast(`Copied: ${copyText}`),
          () => showToast(copyText)
        );
      });
    }
    return pill;
  }

  contactStrip.appendChild(makeContactPill({ label: "Email", value: data.profile.email, copyText: data.profile.email }));
  if (data.profile.showPhone) {
    contactStrip.appendChild(makeContactPill({ label: "Phone", value: data.profile.phone, copyText: data.profile.phone }));
  }
  contactStrip.appendChild(makeContactPill({ label: "LinkedIn", value: "Connect on LinkedIn", href: data.profile.linkedinUrl }));
  contactStrip.appendChild(makeContactPill({ label: "GitHub", value: "View Repositories", href: data.profile.githubUrl }));
  contactStrip.appendChild(makeContactPill({ label: "Location", value: data.profile.location }));

  // 7. Modals
  const projectModal = document.getElementById("projectModal");
  const skillsModal = document.getElementById("skillsModal");

  function openProjectModal(proj) {
    document.getElementById("modalMeta").textContent = `${proj.num} · ${proj.status.toUpperCase()} · ${proj.subtitle}`;
    document.getElementById("modalTitle").textContent = proj.title;
    document.getElementById("modalSummary").textContent = proj.summary;

    const flow = document.getElementById("modalFlow");
    flow.innerHTML = "";
    proj.architecture.forEach((step, idx) => {
      flow.appendChild(el("span", "flow-step", step));
      if (idx < proj.architecture.length - 1) flow.appendChild(el("span", "flow-arrow", "→"));
    });

    const bullets = document.getElementById("modalBullets");
    bullets.innerHTML = "";
    proj.highlights.forEach((b) => bullets.appendChild(el("li", "", b)));

    const tech = document.getElementById("modalTech");
    tech.innerHTML = "";
    proj.tech.forEach((t) => tech.appendChild(el("span", "", t)));

    const repoRow = document.getElementById("modalRepoRow");
    repoRow.innerHTML = "";
    repoRow.appendChild(makeRepoBadge(proj));

    document.getElementById("modalNote").textContent = proj.note;
    projectModal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModals() {
    projectModal.classList.remove("open");
    skillsModal.classList.remove("open");
    if (enquiryModal) enquiryModal.classList.remove("open");
    document.body.style.overflow = "";
  }

  document.getElementById("closeProjectModal").addEventListener("click", closeModals);
  document.getElementById("closeSkillsModal").addEventListener("click", closeModals);
  [projectModal, skillsModal].forEach((m) =>
    m.addEventListener("click", (e) => {
      if (e.target === m) closeModals();
    })
  );

  // Full Skills Modal
  const fullSkillsContainer = document.getElementById("fullSkillsContainer");
  data.skillGroups.forEach((grp) => {
    const block = el("div", "skill-group-block");
    block.appendChild(el("h4", "", grp.group));
    const pills = el("div", "skill-group-pills");
    grp.items.forEach((i) => {
      pills.appendChild(el("span", "skill-group-pill", i.name));
    });
    block.appendChild(pills);
    fullSkillsContainer.appendChild(block);
  });

  const coursesList = document.getElementById("coursesList");
  data.courses.forEach((c) => coursesList.appendChild(el("li", "", c)));

  document.getElementById("openSkillsModalBtn").addEventListener("click", () => {
    skillsModal.classList.add("open");
    document.body.style.overflow = "hidden";
  });

  // 7b. Send Enquiry Modal
  const enquiryModal = document.getElementById("enquiryModal");
  const enquiryForm = document.getElementById("enquiryForm");
  const enquiryError = document.getElementById("enquiryError");
  const enquirySuccess = document.getElementById("enquirySuccess");
  const enquirySuccessText = document.getElementById("enquirySuccessText");
  const enquiryMailtoLink = document.getElementById("enquiryMailtoLink");
  let lastEnquirySummary = "";

  function openEnquiryModal() {
    enquiryModal.classList.add("open");
    document.body.style.overflow = "hidden";
    document.getElementById("enqName").focus();
  }

  function readEnquiryValues() {
    return {
      name: document.getElementById("enqName").value.trim(),
      email: document.getElementById("enqEmail").value.trim(),
      phone: document.getElementById("enqPhone").value.trim(),
      organization: document.getElementById("enqOrg").value.trim(),
      address: document.getElementById("enqAddress").value.trim(),
      message: document.getElementById("enqMessage").value.trim(),
    };
  }

  function formatEnquiryText(v) {
    return [
      `Client Name: ${v.name}`,
      `Email Address: ${v.email}`,
      `Contact Number: ${v.phone}`,
      `Organization: ${v.organization || "N/A"}`,
      `Address: ${v.address}`,
      v.message ? `Message: ${v.message}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  }

  function validateEnquiry(v) {
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email);
    const phoneDigits = v.phone.replace(/\D/g, "");
    const checks = [
      ["enqName", v.name.length >= 2, "Please enter your full name."],
      ["enqEmail", emailOk, "Please enter a valid email address."],
      ["enqPhone", phoneDigits.length >= 7, "Please enter a valid contact number."],
      ["enqAddress", v.address.length >= 4, "Please enter your address."],
    ];
    let firstMsg = "";
    checks.forEach(([id, ok, msg]) => {
      const input = document.getElementById(id);
      input.classList.toggle("invalid", !ok);
      if (!ok && !firstMsg) firstMsg = msg;
    });
    return firstMsg;
  }

  document.getElementById("openEnquiryBtn").addEventListener("click", openEnquiryModal);
  document.getElementById("closeEnquiryModal").addEventListener("click", closeModals);
  enquiryModal.addEventListener("click", (e) => {
    if (e.target === enquiryModal) closeModals();
  });

  enquiryForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const v = readEnquiryValues();
    const err = validateEnquiry(v);
    if (err) {
      enquiryError.textContent = err;
      return;
    }
    enquiryError.textContent = "";
    const summary = formatEnquiryText(v);
    lastEnquirySummary = summary;

    const subject = encodeURIComponent(`Portfolio Enquiry from ${v.name}`);
    const body = encodeURIComponent(summary);
    const mailtoHref = `mailto:${data.profile.email}?subject=${subject}&body=${body}`;
    enquiryMailtoLink.href = mailtoHref;

    if (data.profile.enquiryEndpoint) {
      const btn = document.getElementById("enquirySubmitBtn");
      btn.disabled = true;
      btn.textContent = "Sending...";
      try {
        const res = await fetch(data.profile.enquiryEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(v),
        });
        if (!res.ok) throw new Error("Request failed");
        enquiryForm.hidden = true;
        enquirySuccess.hidden = false;
        enquirySuccessText.textContent =
          "Your enquiry has been sent directly to Raj. You can also copy your details below.";
        showToast("Enquiry sent!");
      } catch {
        enquiryForm.hidden = true;
        enquirySuccess.hidden = false;
        enquirySuccessText.textContent =
          "Could not submit automatically—click Open Mail App or Copy Summary to send it to Raj.";
      } finally {
        btn.disabled = false;
        btn.textContent = "Send Enquiry →";
      }
      return;
    }

    enquiryForm.hidden = true;
    enquirySuccess.hidden = false;
    enquirySuccessText.textContent =
      "Your enquiry details are formatted and ready. Click Open Mail App to email Raj directly, or Copy Summary to paste anywhere.";
    window.location.href = mailtoHref;
    showToast("Enquiry prepared!");
  });

  document.getElementById("copyEnquiryBtn").addEventListener("click", () => {
    const v = readEnquiryValues();
    const err = validateEnquiry(v);
    if (err) {
      enquiryError.textContent = err;
      return;
    }
    enquiryError.textContent = "";
    const txt = formatEnquiryText(v);
    navigator.clipboard?.writeText(txt).then(
      () => showToast("Enquiry details copied!"),
      () => showToast("Select and copy your details manually.")
    );
  });

  document.getElementById("copyEnquiryDoneBtn").addEventListener("click", () => {
    navigator.clipboard?.writeText(lastEnquirySummary).then(
      () => showToast("Enquiry summary copied!"),
      () => showToast("Could not copy automatically.")
    );
  });

  document.getElementById("newEnquiryBtn").addEventListener("click", () => {
    enquiryForm.reset();
    enquiryForm.querySelectorAll(".invalid").forEach((n) => n.classList.remove("invalid"));
    enquiryError.textContent = "";
    enquirySuccess.hidden = true;
    enquiryForm.hidden = false;
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModals();
      assistantDrawer.classList.remove("open");
      assistantFab.setAttribute("aria-expanded", "false");
    }
  });

  // 8. Mobile Nav & Active Section Highlight
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const mainNav = document.getElementById("mainNav");
  mobileBtn.addEventListener("click", () => {
    const open = mainNav.classList.toggle("open");
    mobileBtn.setAttribute("aria-expanded", String(open));
  });
  mainNav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      mainNav.querySelectorAll("a").forEach((x) => x.classList.remove("active"));
      a.classList.add("active");
      mainNav.classList.remove("open");
      mobileBtn.setAttribute("aria-expanded", "false");
    });
  });

  // 9. Grounded "Ask Raj" Assistant
  const assistantFab = document.getElementById("assistantFab");
  const assistantDrawer = document.getElementById("assistantDrawer");
  const assistantMessages = document.getElementById("assistantMessages");
  const assistantForm = document.getElementById("assistantForm");
  const assistantInput = document.getElementById("assistantInput");

  function appendMsg(text, who) {
    assistantMessages.appendChild(el("div", `chat-msg ${who}`, text));
    assistantMessages.scrollTop = assistantMessages.scrollHeight;
  }

  const welcomeMsg =
    "Hi! I'm Raj's portfolio assistant. Pick any topic below or ask freely about CampusAI (Final Year Project), Roamio, Quality Detector, FirebirdVR, CSI leadership, skills, SGPA, certifications, goals, hobbies, or contact info.";

  appendMsg(welcomeMsg, "bot");

  function answerFor(query) {
    const q = query.toLowerCase();
    const tokens = q.split(/[^a-z0-9+]+/).filter(Boolean);
    let best = null;
    let bestScore = 0;
    data.assistantKnowledge.forEach((entry) => {
      let score = 0;
      entry.keywords.forEach((kw) => {
        if (kw.includes(" ")) {
          if (q.includes(kw)) score += 4;
        } else if (tokens.includes(kw)) {
          score += kw.length > 4 ? 3 : 2;
        } else if (kw.length > 3 && q.includes(kw)) {
          score += 1.5;
        }
      });
      if (score > bestScore) {
        bestScore = score;
        best = entry;
      }
    });
    return best
      ? best.answer
      : "I don't have a verified entry for that exact question yet. Try one of the quick topic buttons below—CampusAI, CampusAI Stats, Roamio, Quality Detector, FirebirdVR, Leadership, Skills, Education & SGPA, Certifications, Goals, Hobbies, or Contact!";
  }

  function submitQ(text) {
    const t = text.trim();
    if (!t) return;
    appendMsg(t, "user");
    assistantInput.value = "";
    setTimeout(() => appendMsg(answerFor(t), "bot"), 140);
  }

  document.getElementById("clearAssistant").addEventListener("click", () => {
    assistantMessages.innerHTML = "";
    appendMsg(welcomeMsg, "bot");
  });

  assistantFab.addEventListener("click", () => {
    const open = assistantDrawer.classList.toggle("open");
    assistantFab.setAttribute("aria-expanded", String(open));
    if (open) assistantInput.focus();
  });
  document.getElementById("closeAssistant").addEventListener("click", () => {
    assistantDrawer.classList.remove("open");
    assistantFab.setAttribute("aria-expanded", "false");
  });
  assistantForm.addEventListener("submit", (e) => {
    e.preventDefault();
    submitQ(assistantInput.value);
  });
  document.querySelectorAll(".quick-prompt").forEach((b) => b.addEventListener("click", () => submitQ(b.dataset.q)));

  // 10. Scroll Reveal
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("in-view");
          io.unobserve(en.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll(".reveal").forEach((n) => io.observe(n));
})();
