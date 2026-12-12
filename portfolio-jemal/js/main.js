(() => {
  "use strict";

  const SITE = window.SITE;
  const P = SITE.person;
  const L = SITE.links;
  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => [...context.querySelectorAll(selector)];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const escapeHTML = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[char]));

  const placeholder = (title) => "data:image/svg+xml," + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 800">
      <rect width="640" height="800" fill="#160D2B"/>
      <path d="M26 58V26h32M582 26h32v32M26 742v32h32M614 742v32h-32" fill="none" stroke="#D6BCFA" stroke-width="2" opacity=".55"/>
      <text x="320" y="390" fill="#F5F3FF" font-family="monospace" font-size="22" text-anchor="middle">${escapeHTML(title).slice(0, 28)}</text>
      <text x="320" y="424" fill="#B794F4" font-family="monospace" font-size="12" letter-spacing="3" text-anchor="middle">PORTRAIT</text>
    </svg>`
  );

  const button = (href, label, variant = "", small = false) => {
    if (!href) return "";
    const classes = ["btn", variant, small ? "btn-sm" : ""].filter(Boolean).join(" ");
    const external = /^https?:/.test(href);
    return `<a class="${classes}" href="${escapeHTML(href)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${escapeHTML(label)}</a>`;
  };

  const section = (number, label, heading, copy, body) => `
    <div class="wrap section-grid">
      <aside class="section-label reveal">
        <span class="section-number">${escapeHTML(number)}</span>
        <h2>${escapeHTML(label)}</h2>
        <p>${escapeHTML(copy)}</p>
      </aside>
      <div class="section-body">${body}</div>
    </div>`;

  /* Navigation */
  const navItems = [["about", "About"], ["skills", "Skills"], ["projects", "Projects"], ["certifications", "Certifications"], ["experience", "Experience"], ["contact", "Contact"]];
  $("#navLinks").innerHTML = navItems.map(([id, label]) => `<li><a href="#${id}">${escapeHTML(label)}</a></li>`).join("");

  const sidebar = $("#sidebar");
  const scrim = $("#scrim");
  const setMenu = (open) => {
    sidebar.classList.toggle("is-open", open);
    scrim.classList.toggle("is-visible", open);
  };

  $("#menuOpen").addEventListener("click", () => setMenu(true));
  $("#menuClose").addEventListener("click", () => setMenu(false));
  scrim.addEventListener("click", () => setMenu(false));
  $("#navLinks").addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
  });

  document.querySelectorAll("[data-social]").forEach((link) => {
    if (link.dataset.social === "github") link.href = L.github;
    if (link.dataset.social === "linkedin") link.href = L.linkedin;
    if (link.dataset.social === "email") link.href = `mailto:${L.email}`;
  });

  /* Hero */
  $("#top").innerHTML = `
    <div class="hero-bg" aria-hidden="true"><span class="orb orb-a"></span><span class="orb orb-b"></span><span class="orb orb-c"></span></div>
    <div class="hero-inner">
      <div class="hero-top">
        <span>Portfolio / 2026</span>
        <span>${escapeHTML(P.location)}</span>
      </div>
      <h1><span>${escapeHTML(P.name.split(" ")[0])}</span><span>${escapeHTML(P.name.split(" ").slice(1).join(" "))}</span></h1>
      <div class="hero-lower">
        <div>
          <p class="hero-role"><span id="typing"></span><span class="cursor" aria-hidden="true"></span></p>
          <p class="lead">${escapeHTML(P.tagline)}</p>
          <div class="actions">
            ${button("#projects", "See selected work")}
            ${button(`mailto:${L.email}`, "Email me", "btn-ghost")}
            ${button("#contact", "Contact page", "btn-ghost")}
          </div>
          <ul class="social-links">
            <li>${button(L.github, "GitHub")}</li>
            <li>${button(L.linkedin, "LinkedIn")}</li>
            <li>${button(L.resume, "Résumé")}</li>
          </ul>
        </div>
        <dl class="hero-meta">
          <div><dt>Focus</dt><dd>${escapeHTML(P.focus)}</dd></div>
          <div><dt>Status</dt><dd>${escapeHTML(P.availability)}</dd></div>
          <div><dt>Based in</dt><dd>${escapeHTML(P.location)}</dd></div>
        </dl>
      </div>
    </div>`;

  /* Typewriter */
  const roles = P.roles?.length ? P.roles : [P.title];
  const typingTarget = $("#typing");
  if (reduceMotion) {
    typingTarget.textContent = roles[0];
  } else {
    let roleIndex = 0, charIndex = 0, deleting = false;
    const tick = () => {
      const word = roles[roleIndex];
      charIndex += deleting ? -1 : 1;
      typingTarget.textContent = word.slice(0, charIndex);
      let delay = deleting ? 34 : 72;
      if (!deleting && charIndex === word.length) { deleting = true; delay = 1700; }
      else if (deleting && charIndex === 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; delay = 320; }
      window.setTimeout(tick, delay);
    };
    tick();
  }

  /* About */
  const facts = [["Location", P.location], ["Availability", P.availability], ["Focus", P.focus], ["Interests", P.interests]];
  $("#about").innerHTML = section("01", "About", "A support mindset, built for systems.", "Clear troubleshooting, careful documentation, and work that lasts.", `
    <div class="about-layout">
      <div class="about-main">
        <div class="section-head reveal"><h3>Reliable support starts with understanding the system.</h3></div>
        <div class="about-copy reveal reveal-delay-1">
          <p class="about-lead">${escapeHTML(P.bio[0])}</p>
          <p>${escapeHTML(P.bio[1])}</p>
          <dl class="about-facts">
            ${facts.map(([term, value]) => `<div class="about-fact"><dt>${escapeHTML(term)}</dt><dd>${escapeHTML(value)}</dd></div>`).join("")}
          </dl>
        </div>
      </div>
      <figure class="about-photo reveal reveal-delay-2">
        <img src="${escapeHTML(P.photo || placeholder(P.name))}" alt="${escapeHTML(P.photoAlt)}" loading="lazy" width="640" height="800">
      </figure>
    </div>`);

  /* Skills */
  $("#skills").innerHTML = section("02", "Skills", "The tools I reach for.", "A practical mix of support, development, and infrastructure.", `
    <div class="section-head reveal"><h3>Capabilities, grouped by how I use them.</h3><p>From daily support tools to the systems I am learning next.</p></div>
    <div class="skill-matrix">
      ${SITE.skills.map((group, index) => `
        <div class="skill-group reveal reveal-delay-${index % 3}">
          <h4>${escapeHTML(group.category)}</h4>
          <ul>${group.items.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}</ul>
        </div>`).join("")}
    </div>`);

  /* Projects */
  const projects = SITE.projects.filter((project) => project.featured !== false);
  $("#projects").innerHTML = section("03", "Projects", "Selected work with a purpose.", "Systems built to solve real operational problems.", `
    <div class="section-head reveal"><h3>Four projects, four different problems.</h3><p>Each case study covers the problem, the approach, and the result.</p></div>
    <div class="work-grid">
      ${projects.map((project, index) => `
        <article class="work-card reveal reveal-delay-${index % 3}">
          <div class="work-top"><span class="work-number">PRJ-${String(index + 1).padStart(2, "0")}</span><span class="work-type">Case study</span></div>
          <h3>${escapeHTML(project.title)}</h3>
          <p>${escapeHTML(project.description)}</p>
          ${project.details?.problem ? `<p class="work-problem">${escapeHTML(project.details.problem)}</p>` : ""}
          <ul class="work-tags">${project.technologies.map((tech) => `<li>${escapeHTML(tech)}</li>`).join("")}</ul>
          <div class="work-actions">
            <button class="btn btn-sm" type="button" data-project="${index}">Read case study</button>
            ${button(project.liveUrl, "Live demo", "btn-ghost", true)}
            ${button(project.githubUrl, "GitHub", "btn-ghost", true)}
          </div>
        </article>`).join("")}
    </div>`);

  /* Certifications */
  
  /* Certifications */
$("#certifications").innerHTML = section(
  "04",
  "Certifications",
  "Proof of continued learning.",
  "Support, cloud, and networking credentials.",
  `
    <div class="section-head reveal">
      <h3>Credentials and verification.</h3>
      <p>Newest first. Click Verify to view the certificate.</p>
    </div>
    <div class="cert-list">
      ${SITE.certifications.map((cert, index) => `
        <div class="cert-row reveal reveal-delay-${index % 3}">
          <h4>${escapeHTML(cert.name)}</h4>
          <p>${escapeHTML(cert.issuer)}</p>
          <time>${escapeHTML(cert.date)}</time>
          <button class="btn btn-ghost btn-sm" type="button" data-cert="${index}">
            Verify
          </button>
        </div>
      `).join("")}
    </div>
  `
);

/* Certification dialog */
const certDialog = $("#certDialog");
const certDialogBody = $(".dialog-body", certDialog);

document.addEventListener("click", (event) => {
  const certTrigger = event.target.closest("[data-cert]");

  if (certTrigger) {
    const cert = SITE.certifications[Number(certTrigger.dataset.cert)];

    certDialogBody.innerHTML = `
      <p class="dialog-kicker">Certification // Verification</p>
      <h3 id="certTitle">${escapeHTML(cert.name)}</h3>
      <p>${escapeHTML(cert.issuer)} · ${escapeHTML(cert.date)}</p>
      ${cert.badge
        ? `<img class="cert-image" src="${escapeHTML(cert.badge)}" alt="${escapeHTML(cert.name)} certificate" loading="lazy">`
        : `<p>No certificate image added yet.</p>`}
      <div class="dialog-actions">
        ${cert.url
          ? `<a class="btn btn-sm" href="${escapeHTML(cert.url)}" target="_blank" rel="noopener noreferrer">Open verification page</a>`
          : ""}
        <button class="btn btn-ghost btn-sm" type="button" data-cert-close>
          Close
        </button>
      </div>
    `;

    certDialog.showModal();
    return;
  }

  if (event.target === certDialog || event.target.closest("[data-cert-close]")) {
    certDialog.close();
  }
});

  /* Experience */
  $("#experience").innerHTML = section("05", "Experience", "Where I have worked and studied.", "Support roles, education, and community work.", `
    <div class="section-head reveal"><h3>Background at a glance.</h3><p>Roles that shaped how I approach systems and people.</p></div>
    <div class="exp-grid">
      ${SITE.experience.map((item, index) => `
        <article class="exp-card reveal reveal-delay-${index % 3}">
          <div class="exp-side">
            <span class="exp-type">${escapeHTML(item.type)}</span>
            <span class="exp-date">${escapeHTML(item.start)} – ${escapeHTML(item.end)}</span>
          </div>
          <div>
            <h3>${escapeHTML(item.role)} <span>@ ${escapeHTML(item.org)}</span></h3>
            <p>${escapeHTML(item.summary)}</p>
            ${item.bullets?.length ? `<ul>${item.bullets.map((bullet) => `<li>${escapeHTML(bullet)}</li>`).join("")}</ul>` : ""}
            ${item.tech?.length ? `<ul class="exp-tags">${item.tech.map((tech) => `<li>${escapeHTML(tech)}</li>`).join("")}</ul>` : ""}
          </div>
        </article>`).join("")}
    </div>`);

  /* Contact */
  $("#contact").innerHTML = section("06", "Contact", "Let us talk about systems.", "Roles, projects, or a quick question.", `
    <div class="contact-copy reveal">
      <p class="contact-lead">${escapeHTML(SITE.contact.heading)}</p>
      <p class="contact-text">${escapeHTML(SITE.contact.text)}</p>
      <a class="contact-email" href="mailto:${escapeHTML(L.email)}">${escapeHTML(L.email)}</a>
    </div>
    <div class="contact-grid">
      <div class="reveal reveal-delay-1">
        <ul class="about-facts">
          <div class="about-fact"><dt>Location</dt><dd>${escapeHTML(P.location)}</dd></div>
          <div class="about-fact"><dt>Availability</dt><dd>${escapeHTML(P.availability)}</dd></div>
          <div class="about-fact"><dt>Focus</dt><dd>${escapeHTML(P.focus)}</dd></div>
          <div class="about-fact"><dt>Response</dt><dd>Within two business days</dd></div>
        </ul>
      </div>
      <form class="contact-form reveal reveal-delay-2" id="contactForm" novalidate>
        <div class="honeypot" aria-hidden="true"><label>Leave empty <input name="_gotcha" tabindex="-1" autocomplete="off"></label></div>
        <div class="form-row">
          <label>Name <input name="name" required autocomplete="name"></label>
          <label>Email <input name="email" type="email" required autocomplete="email"></label>
        </div>
        <label>Subject <input name="subject" required></label>
        <label>Message <textarea name="message" rows="5" required></textarea></label>
        <button class="btn" type="submit">Send message</button>
        <p class="form-status" id="formStatus" role="status" aria-live="polite"></p>
      </form>
    </div>`);

  /* Footer */
  $("#footer").innerHTML = `<div class="footer-inner">
    <p>© ${new Date().getFullYear()} ${escapeHTML(P.name)}</p>
    <div class="footer-links">
      <a href="${escapeHTML(L.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>
      <a href="${escapeHTML(L.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      <a href="mailto:${escapeHTML(L.email)}">Email</a>
      <a href="#top">Back to top</a>
    </div>
  </div>`;

  /* Project dialog */
  const dialog = $("#projectDialog");
  const dialogBody = $(".dialog-body", dialog);
  const projectDetail = (project) => {
    const details = project.details || {};
    const block = (title, body) => body ? `<h4>${escapeHTML(title)}</h4>${body}` : "";
    const text = (value) => value ? `<p>${escapeHTML(value)}</p>` : "";
    const shots = (details.screenshots || []).map((shot) => `<img src="${escapeHTML(shot.src)}" alt="${escapeHTML(shot.alt)}" loading="lazy">`).join("");
    return `
      <p class="dialog-kicker">Case study // Specification</p>
      <h3 id="projectTitle">${escapeHTML(project.title)}</h3>
      <ul class="work-tags">${project.technologies.map((tech) => `<li>${escapeHTML(tech)}</li>`).join("")}</ul>
      ${block("Problem", text(details.problem))}
      ${block("Role", text(details.role))}
      ${block("Approach", text(details.approach))}
      ${block("Key features", details.features?.length ? `<ul>${details.features.map((feature) => `<li>${escapeHTML(feature)}</li>`).join("")}</ul>` : "")}
      ${block("Challenges", text(details.challenges))}
      ${block("Results", text(details.results))}
      ${block("Screenshots", shots)}
      <div class="dialog-actions"><button class="btn btn-ghost btn-sm" type="button" data-close>Close</button></div>`;
  };

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-project]");
    if (trigger) {
      dialogBody.innerHTML = projectDetail(projects[Number(trigger.dataset.project)]);
      dialog.showModal();
      return;
    }
    if (event.target === dialog || event.target.closest("[data-close]")) dialog.close();
  });

  /* Contact form */
  const form = $("#contactForm");
  const status = $("#formStatus");
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      status.className = "form-status is-error";
      status.textContent = "Please complete every field with a valid email.";
      return;
    }
    if (!SITE.contact.formEndpoint) {
      status.className = "form-status is-error";
      status.textContent = "The form is not connected yet. Please email me directly.";
      return;
    }
    try {
      const response = await fetch(SITE.contact.formEndpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!response.ok) throw new Error("Request failed");
      form.reset();
      status.className = "form-status is-ok";
      status.textContent = "Message sent. Thank you!";
    } catch {
      status.className = "form-status is-error";
      status.textContent = "Could not send. Please try again or email me directly.";
    }
  });

  /* Scroll progress */
  const progressBar = $("#scrollProgress");
  const updateProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  /* Reveal */
  const revealItems = $$(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
    revealItems.forEach((item) => revealObserver.observe(item));
  }

  /* Scroll spy */
  const navAnchors = $$("#navLinks a");
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        navAnchors.forEach((anchor) => {
          const active = anchor.getAttribute("href") === id;
          anchor.classList.toggle("is-active", active);
          active ? anchor.setAttribute("aria-current", "true") : anchor.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    $$("main section[id]").forEach((item) => spy.observe(item));
  }
})();
