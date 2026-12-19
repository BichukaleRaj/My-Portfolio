(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const ICONS = {
    search:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    database:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></svg>',
    layers:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 16 9 5 9-5"/></svg>',
    code:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="m8 9-4 3 4 3"/><path d="m16 9 4 3-4 3"/><path d="m14 4-4 16"/></svg>',
    send:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>',
    mail:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    phone:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.63 2.62a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.46-1.2a2 2 0 0 1 2.11-.45c.84.3 1.72.51 2.62.63A2 2 0 0 1 22 16.92z"/></svg>',
    pin:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    linkedin:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>',
    github:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>',
  };

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  let toastTimer = null;
  function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  // 1. Populate Hero & Meta
  document.getElementById("roleTopLine1").textContent = data.profile.roleTopLeft[0];
  document.getElementById("roleTopLine2").textContent = data.profile.roleTopLeft[1];
  document.getElementById("statusText").textContent = data.profile.statusBadge;
  document.getElementById("heroBio").textContent = data.profile.heroBio;
  document.getElementById("heroLocation").textContent = data.profile.location.toUpperCase();
  document.getElementById("heroTagline").textContent = data.profile.heroTagline;
  document.getElementById("quoteText").textContent = data.profile.quote;
  document.getElementById("quoteSignature").textContent = data.profile.shortSignature;
  document.getElementById("quoteFooter").textContent = data.profile.quoteFooter;
  document.getElementById("yearSpan").textContent = String(new Date().getFullYear());

  // Hero portrait graceful fallback to clean editorial monogram silhouette SVG
  const heroPortrait = document.getElementById("heroPortrait");
  heroPortrait.src = data.profile.photoPath;
  heroPortrait.addEventListener("error", () => {
    const fallback = document.getElementById("heroFigure");
    fallback.innerHTML = `
      <svg viewBox="0 0 420 560" width="100%" height="100%" aria-hidden="true" style="filter:drop-shadow(0 0 40px rgba(209,26,42,0.35));">
        <defs>
          <radialGradient id="rimGlow" cx="50%" cy="32%" r="48%">
            <stop offset="0%" stop-color="#ea2335" stop-opacity="0.72"/>
            <stop offset="55%" stop-color="#6b0c15" stop-opacity="0.25"/>
            <stop offset="100%" stop-color="#070708" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="suitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#19191c"/>
            <stop offset="50%" stop-color="#0a0a0c"/>
            <stop offset="100%" stop-color="#1c080b"/>
          </linearGradient>
        </defs>
        <circle cx="210" cy="210" r="190" fill="url(#rimGlow)"/>
        <path d="M210 105c-36 0-62 30-62 72 0 41 26 78 62 78s62-37 62-78c0-42-26-72-62-72Z" fill="url(#suitGrad)" stroke="#d11a2a" stroke-opacity="0.55" stroke-width="1.5"/>
        <path d="M74 560c12-128 54-224 136-224s124 96 136 224Z" fill="url(#suitGrad)" stroke="#d11a2a" stroke-opacity="0.5" stroke-width="1.5"/>
        <path d="M168 340 210 430 252 340" fill="none" stroke="#ea2335" stroke-opacity="0.4" stroke-width="1.5"/>
      </svg>`;
  });

  // Hero verified metrics
  const statsContainer = document.getElementById("heroStats");
  data.heroStats.forEach((stat) => {
    const row = el("div", "hero-stat");
    const val = el("div", "hero-stat-value", stat.value);
    const lbl = el("div", "hero-stat-label");
    stat.labelLines.forEach((line) => lbl.appendChild(el("span", "", line)));
    row.append(val, lbl);
    statsContainer.appendChild(row);
  });

  // 2. Render all Projects directly (no filter tabs) with GitHub repo link slot
  const projectsGrid = document.getElementById("projectsGrid");

  function makeRepoLink(proj) {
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
    span.innerHTML = `${ICONS.github}<span>Repo coming soon</span>`;
    return span;
  }

  function renderProjects() {
    projectsGrid.innerHTML = "";
    data.projects.forEach((proj) => {
      const card = el("div", proj.highlighted ? "project-card highlighted" : "project-card");
      card.setAttribute("role", "button");
      card.tabIndex = 0;
      card.setAttribute("aria-label", `Open details for ${proj.title}`);

      const preview = el("div", `project-preview theme-${proj.cardTheme}`);
      if (proj.image) {
        const img = el("img");
        img.src = proj.image;
        img.alt = `${proj.title} editorial preview`;
        img.loading = "lazy";
        preview.appendChild(img);
      }

      const chrome = el("div", "preview-chrome");
      chrome.appendChild(el("span", "", proj.cardEyebrow));
      const chipClass = proj.status === "Built" ? "preview-status-chip built" : "preview-status-chip";
      chrome.appendChild(el("span", chipClass, proj.status));

      const body = el("div", "preview-body");
      const headline = el("div", "preview-headline");
      proj.cardHeadline.forEach((ln) => headline.appendChild(el("span", "", ln)));
      body.appendChild(headline);
      body.appendChild(el("div", "preview-tag", proj.cardTag));

      preview.append(chrome, body);

      const meta = el("div", "project-meta");
      const left = el("div", "project-meta-left");
      left.appendChild(el("span", "project-num", proj.number));
      const titleGroup = el("div", "project-title-group");
      titleGroup.appendChild(el("span", "project-title", proj.title));
      titleGroup.appendChild(el("span", "project-sub", proj.subtitle));
      left.appendChild(titleGroup);
      meta.append(left, el("span", "project-arrow", "→"));

      card.append(preview, meta, makeRepoLink(proj));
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

  // 3. Education & Certifications & Featured Skills
  const eduList = document.getElementById("educationList");
  data.education
    .filter((item) => data.profile.showSchoolScores || item.type === "degree")
    .forEach((edu) => {
      const wrap = el("div", "edu-item");
      const top = el("div", "edu-top");
      top.append(el("span", "edu-degree", edu.degree), el("span", "edu-year", edu.period));
      wrap.appendChild(top);
      wrap.appendChild(el("div", "edu-school", `${edu.institution} · ${edu.detail}`));
      if (edu.sgpa) {
        const sgpaRow = el("div", "sgpa-row");
        edu.sgpa.forEach((s) => sgpaRow.appendChild(el("span", "sgpa-chip", `${s.label} SGPA: ${s.value}`)));
        wrap.appendChild(sgpaRow);
      }
      eduList.appendChild(wrap);
    });

  const certList = document.getElementById("certList");
  data.certifications.forEach((c) => {
    const item = el("div", "cert-item");
    const left = el("div");
    left.appendChild(el("div", "cert-name", c.title));
    left.appendChild(el("div", "cert-issuer", c.issuer));
    item.append(left, el("span", "cert-year", c.year));
    certList.appendChild(item);
  });

  const featuredSkills = document.getElementById("featuredSkills");
  data.featuredSkills.forEach((skill) => {
    featuredSkills.appendChild(el("span", "skill-chip", skill));
  });

  // 4. How I Build (Work Process 01–05)
  const processList = document.getElementById("processList");
  data.process.forEach((step) => {
    const item = el("div", "process-item");
    item.appendChild(el("div", "process-num", step.num));
    const icon = el("div", "process-icon");
    icon.innerHTML = ICONS[step.icon] || ICONS.code;
    const content = el("div", "process-content");
    content.appendChild(el("h4", "", step.title));
    content.appendChild(el("p", "", step.desc));
    item.append(icon, content);
    processList.appendChild(item);
  });

  // 5. Experience, Leadership, Goals, Hobbies
  const expGrid = document.getElementById("expGrid");
  data.experience.forEach((role) => {
    const card = el("article", "exp-card");
    card.appendChild(el("span", "exp-badge", role.badge));
    card.appendChild(el("h3", "exp-role", role.role));
    card.appendChild(el("div", "exp-org", role.org));
    const ul = el("ul", "exp-bullets");
    role.bullets.forEach((b) => ul.appendChild(el("li", "", b)));
    card.appendChild(ul);
    expGrid.appendChild(card);
  });

  const goalsStrip = document.getElementById("goalsStrip");
  [
    { title: "Academic Goal", text: data.goals.academic },
    { title: "Target Exam", text: data.goals.exam },
    { title: "Long-Term Ambition", text: data.goals.ambition },
  ].forEach((g) => {
    const card = el("div", "goal-card");
    card.append(el("h5", "", g.title), el("p", "", g.text));
    goalsStrip.appendChild(card);
  });

  const hobbiesChips = document.getElementById("hobbiesChips");
  data.hobbies.forEach((h) => {
    const chip = el("span", "hobby-chip");
    const strong = el("strong", "", h.name);
    chip.append(strong, document.createTextNode(` · ${h.detail}`));
    hobbiesChips.appendChild(chip);
  });

  // 6. Contact Icon Rows
  const contactLinks = document.getElementById("contactLinks");
  function makeContactRow({ icon, label, sub, href, copyText }) {
    const row = el(href ? "a" : "button", "contact-row");
    if (href) {
      row.href = href;
      if (href.startsWith("http")) {
        row.target = "_blank";
        row.rel = "noopener noreferrer";
      }
    } else {
      row.type = "button";
    }
    const ic = el("span", "contact-icon");
    ic.innerHTML = ICONS[icon];
    const txt = el("span");
    txt.appendChild(document.createTextNode(label));
    if (sub) txt.appendChild(el("span", "contact-row-sub", sub));
    row.append(ic, txt);

    if (copyText) {
      row.addEventListener("click", (e) => {
        if (!href) e.preventDefault();
        navigator.clipboard?.writeText(copyText).then(
          () => showToast(`Copied: ${copyText}`),
          () => showToast(copyText)
        );
      });
    }
    return row;
  }

  contactLinks.appendChild(
    makeContactRow({
      icon: "mail",
      label: data.profile.email,
      sub: "Click to copy email",
      copyText: data.profile.email,
    })
  );

  if (data.profile.showPhone) {
    contactLinks.appendChild(
      makeContactRow({
        icon: "phone",
        label: data.profile.phone,
        sub: "Click to copy phone",
        copyText: data.profile.phone,
      })
    );
  }

  contactLinks.appendChild(
    makeContactRow({
      icon: "linkedin",
      label: "LinkedIn",
      sub: data.profile.linkedinUrl ? "Connect on LinkedIn" : "Link coming soon",
      href: data.profile.linkedinUrl || "#contact",
    })
  );

  contactLinks.appendChild(
    makeContactRow({
      icon: "github",
      label: "GitHub",
      sub: data.profile.githubUrl ? "View repositories" : "Link coming soon",
      href: data.profile.githubUrl || "#contact",
    })
  );

  contactLinks.appendChild(
    makeContactRow({
      icon: "pin",
      label: data.profile.locationFull,
      sub: "Location",
    })
  );

  // 7. Project Detail Modal
  const projectModal = document.getElementById("projectModal");
  function openProjectModal(proj) {
    document.getElementById("modalMeta").textContent = `${proj.number} · ${proj.subtitle} · ${proj.status.toUpperCase()}`;
    document.getElementById("modalTitle").textContent = proj.title;
    document.getElementById("modalSummary").textContent = proj.summary;

    const flow = document.getElementById("modalFlow");
    flow.innerHTML = "";
    proj.architecture.forEach((step, idx) => {
      flow.appendChild(el("span", "flow-step", step));
      if (idx < proj.architecture.length - 1) {
        flow.appendChild(el("span", "flow-arrow", "→"));
      }
    });

    const bullets = document.getElementById("modalBullets");
    bullets.innerHTML = "";
    proj.highlights.forEach((b) => bullets.appendChild(el("li", "", b)));

    const tech = document.getElementById("modalTech");
    tech.innerHTML = "";
    proj.tech.forEach((t) => tech.appendChild(el("span", "", t)));

    const repoRow = document.getElementById("modalRepoRow");
    repoRow.innerHTML = "";
    repoRow.appendChild(makeRepoLink(proj));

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
  projectModal.addEventListener("click", (e) => {
    if (e.target === projectModal) closeModals();
  });

  // 8. Full Skills Modal
  const skillsModal = document.getElementById("skillsModal");
  const fullSkillsContainer = document.getElementById("fullSkillsContainer");
  data.skillGroups.forEach((grp) => {
    const block = el("div", "skill-group-block");
    block.appendChild(el("h4", "", grp.group));
    const pills = el("div", "skill-group-pills");
    grp.items.forEach((item) => {
      pills.appendChild(el("span", "skill-group-pill", item.name));
    });
    block.appendChild(pills);
    fullSkillsContainer.appendChild(block);
  });

  const coursesList = document.getElementById("coursesList");
  data.courses.forEach((c) => {
    coursesList.appendChild(el("li", "", `${c.title} — ${c.note}`));
  });

  document.getElementById("openSkillsModalBtn").addEventListener("click", () => {
    skillsModal.classList.add("open");
    document.body.style.overflow = "hidden";
  });
  document.getElementById("closeSkillsModal").addEventListener("click", closeModals);
  skillsModal.addEventListener("click", (e) => {
    if (e.target === skillsModal) closeModals();
  });

  // 8b. Send Enquiry Modal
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
          "Your enquiry has been sent directly to Raj. You can also copy a copy of your details below.";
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

  // 9. Mobile Menu
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const topNav = document.getElementById("topNav");
  mobileBtn.addEventListener("click", () => {
    const open = topNav.classList.toggle("open");
    mobileBtn.setAttribute("aria-expanded", String(open));
  });
  topNav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      topNav.classList.remove("open");
      mobileBtn.setAttribute("aria-expanded", "false");
    });
  });

  // 10. Grounded Client-Side "Ask Raj" Assistant
  const assistantFab = document.getElementById("assistantFab");
  const assistantDrawer = document.getElementById("assistantDrawer");
  const assistantMessages = document.getElementById("assistantMessages");
  const assistantForm = document.getElementById("assistantForm");
  const assistantInput = document.getElementById("assistantInput");

  function appendMessage(text, who) {
    const msg = el("div", `chat-msg ${who}`, text);
    assistantMessages.appendChild(msg);
    assistantMessages.scrollTop = assistantMessages.scrollHeight;
  }

  appendMessage(
    "Hi! I'm Raj's portfolio assistant. Ask me about his projects (Roamio, CampusAI, Quality Detector), FirebirdVR internship, skills, SGPA, certifications, or goals—all answers come strictly from verified profile data.",
    "bot"
  );

  function findAnswer(query) {
    const q = query.toLowerCase();
    let best = null;
    let bestScore = 0;

    data.assistantKnowledge.forEach((entry) => {
      let score = 0;
      entry.keywords.forEach((kw) => {
        if (q.includes(kw)) score += kw.includes(" ") ? 3 : kw.length > 4 ? 2 : 1;
      });
      if (score > bestScore) {
        bestScore = score;
        best = entry;
      }
    });

    if (best && bestScore > 0) return best.answer;
    return "I don't have a verified entry for that exact question yet. Try asking about Raj's projects (Roamio, CampusAI, Quality Detector), FirebirdVR internship, skills, education/SGPA, certifications, goals, or contact details.";
  }

  function handleQuestion(text) {
    const trimmed = text.trim();
    if (!trimmed) return;
    appendMessage(trimmed, "user");
    assistantInput.value = "";
    setTimeout(() => appendMessage(findAnswer(trimmed), "bot"), 180);
  }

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
    handleQuestion(assistantInput.value);
  });
  document.querySelectorAll(".quick-prompt").forEach((btn) => {
    btn.addEventListener("click", () => handleQuestion(btn.dataset.q));
  });

  // 11. Scroll Reveal
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((node) => observer.observe(node));
})();
