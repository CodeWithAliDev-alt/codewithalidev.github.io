/* ==========================================================================
   Ali Abbas Qureshi — portfolio interactions
   Vanilla JavaScript, no dependencies.
   ========================================================================== */
(function () {
  "use strict";

  var doc = document;
  var root = doc.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------- helpers */
  function $(selector, scope) {
    return (scope || doc).querySelector(selector);
  }

  function $$(selector, scope) {
    return Array.prototype.slice.call((scope || doc).querySelectorAll(selector));
  }

  function readJSON(id) {
    var node = doc.getElementById(id);
    if (!node) return null;
    try {
      return JSON.parse(node.textContent);
    } catch (error) {
      return null;
    }
  }

  function lockBody() {
    doc.body.classList.add("dialog-open");
  }

  function unlockBody() {
    if (!$("dialog[open]")) {
      doc.body.classList.remove("dialog-open");
    }
  }

  /* ------------------------------------------------------------- header */
  var header = $("[data-header]");
  var toTop = $(".to-top");

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("is-scrolled", y > 24);
    if (toTop) toTop.classList.toggle("is-visible", y > 640);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* ------------------------------------------------------------- mobile nav */
  var menuToggle = $(".menu-toggle");
  var mobileMenu = $("#mobile-menu");

  function setMenu(open) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    mobileMenu.inert = !open;
    mobileMenu.classList.toggle("is-open", open);
    if (header) header.classList.toggle("is-menu-open", open);
    if (open) {
      var firstLink = $("a", mobileMenu);
      if (firstLink) firstLink.focus({ preventScroll: true });
    }
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", function () {
      setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
    });

    $$("a", mobileMenu).forEach(function (link) {
      link.addEventListener("click", function () {
        setMenu(false);
        if (menuToggle) menuToggle.focus({ preventScroll: true });
      });
    });

    doc.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && mobileMenu.classList.contains("is-open")) {
        setMenu(false);
        menuToggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 1080 && mobileMenu.classList.contains("is-open")) {
        setMenu(false);
      }
    });
  }

  /* ------------------------------------------------------------- active nav */
  var navLinks = $$(".primary-nav a");
  var sectionIds = navLinks
    .map(function (link) {
      return link.getAttribute("href");
    })
    .filter(function (href) {
      return href && href.charAt(0) === "#";
    });

  if ("IntersectionObserver" in window && sectionIds.length) {
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = "#" + entry.target.id;
          navLinks.forEach(function (link) {
            link.classList.toggle("is-active", link.getAttribute("href") === id);
          });
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
    );

    sectionIds.forEach(function (href) {
      var section = $(href);
      if (section) navObserver.observe(section);
    });
  }

  /* ------------------------------------------------------------- reveal */
  var revealItems = $$(".reveal");

  if (!("IntersectionObserver" in window) || reduceMotion) {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    revealItems.forEach(function (item) {
      var siblings = item.parentElement ? Array.prototype.slice.call(item.parentElement.children) : [];
      var index = siblings.indexOf(item);
      if (index > 0) {
        item.style.setProperty("--reveal-delay", Math.min(index, 6) * 55 + "ms");
      }
      revealObserver.observe(item);
    });
  }

  /* ------------------------------------------------------------- project filters */
  var filterButtons = $$(".filter");
  var projectCards = $$(".project-card");

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var filter = button.getAttribute("data-filter") || "all";

      filterButtons.forEach(function (other) {
        var active = other === button;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-pressed", String(active));
      });

      projectCards.forEach(function (card) {
        var show = filter === "all" || card.getAttribute("data-category") === filter;
        card.hidden = !show;
        if (show) card.classList.add("is-visible");
      });
    });
  });

  /* ------------------------------------------------------------- project dialog */
  var projectDialog = $("#project-dialog");
  var projects = readJSON("project-data") || [];

  function fillProject(project) {
    $("#project-dialog-title").textContent = project.title;
    $("#project-dialog-category").textContent = project.category + " case study";
    $("#project-dialog-subtitle").textContent = project.subtitle;
    $("#project-dialog-description").textContent = project.description;

    var tags = $("#project-dialog-tags");
    tags.innerHTML = "";
    (project.tags || []).forEach(function (tag) {
      var span = doc.createElement("span");
      span.className = "tag";
      span.textContent = tag;
      tags.appendChild(span);
    });

    $("#project-dialog-features-title").textContent = project.featuresTitle || "Capabilities";
    var list = $("#project-dialog-features-list");
    list.innerHTML = "";
    (project.features || []).forEach(function (feature) {
      var li = doc.createElement("li");
      if (feature && typeof feature === "object") {
        if (feature.label) {
          var strong = doc.createElement("strong");
          strong.textContent = feature.label + ": ";
          li.appendChild(strong);
        }
        li.appendChild(doc.createTextNode(feature.text || ""));
      } else {
        li.textContent = String(feature);
      }
      list.appendChild(li);
    });

    var image = $("#project-dialog-image");
    image.src = project.image;
    image.alt = project.imageAlt || project.title;
    var imageLink = $("#project-dialog-image-link");
    imageLink.href = project.image;
    imageLink.setAttribute("aria-label", "Open full screenshot of " + project.title + " in a new tab");

    var actions = $("#project-dialog-actions");
    actions.innerHTML = "";

    if (project.link) {
      var live = doc.createElement("a");
      live.className = "button button--primary";
      live.href = project.link;
      live.target = "_blank";
      live.rel = "noopener";
      live.textContent = "Launch live application";
      actions.appendChild(live);
    }

    var discuss = doc.createElement("a");
    discuss.className = project.link ? "button button--ghost-dark" : "button button--primary";
    discuss.href =
      "mailto:Ali.QureshiMis@outlook.com?subject=" +
      encodeURIComponent("Project enquiry: " + project.title);
    discuss.textContent = "Discuss this project";
    actions.appendChild(discuss);
  }

  function openProject(id) {
    if (!projectDialog) return;
    var project = projects.filter(function (item) {
      return item.id === id;
    })[0];
    if (!project) return;
    fillProject(project);
    projectDialog.showModal();
    lockBody();
    var close = $(".dialog-close", projectDialog);
    if (close) close.focus({ preventScroll: true });
  }

  $$("[data-project]").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      openProject(trigger.getAttribute("data-project"));
    });
  });

  /* ------------------------------------------------------------- credential dialog */
  var credentialDialog = $("#credential-dialog");
  var credentialData = readJSON("credential-data") || [];

  function credentialFor(title) {
    return credentialData.filter(function (item) {
      return item.title === title;
    })[0];
  }

  function fillCredential(credential) {
    $("#credential-dialog-title").textContent = credential.title;
    $("#credential-dialog-issuer").textContent = credential.issuer || "";
    $("#credential-dialog-note").textContent = credential.note || "";

    var meta = $("#credential-dialog-meta");
    meta.innerHTML = "";
    var detailLabel = "Details";
    if (/hours/i.test(credential.valid)) detailLabel = "Hours";
    else if (/score/i.test(credential.valid)) detailLabel = "Result";
    else if (credential.valid) detailLabel = "Validity";
    [
      ["Issued", credential.date],
      [detailLabel, credential.valid],
      ["Credential ID", credential.meta],
    ].forEach(function (row) {
      if (!row[1]) return;
      var div = doc.createElement("div");
      var dt = doc.createElement("dt");
      var dd = doc.createElement("dd");
      dt.textContent = row[0];
      dd.textContent = row[1];
      div.appendChild(dt);
      div.appendChild(dd);
      meta.appendChild(div);
    });
  }

  $$(".js-credential").forEach(function (button) {
    button.addEventListener("click", function () {
      if (!credentialDialog) return;
      var credential =
        credentialFor(button.getAttribute("data-title")) || {
          title: button.getAttribute("data-title") || "Credential",
          issuer: button.getAttribute("data-issuer") || "",
          date: button.getAttribute("data-date") || "",
          valid: button.getAttribute("data-valid") || "",
          meta: button.getAttribute("data-meta") || "",
          note: button.getAttribute("data-note") || "",
        };
      fillCredential(credential);
      credentialDialog.showModal();
      lockBody();
      var close = $(".dialog-close", credentialDialog);
      if (close) close.focus({ preventScroll: true });
    });
  });

  /* ------------------------------------------------------------- dialog close */
  $$("dialog").forEach(function (dialog) {
    $$("[data-close-dialog]", dialog).forEach(function (button) {
      button.addEventListener("click", function () {
        dialog.close();
      });
    });

    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });

    dialog.addEventListener("close", function () {
      unlockBody();
    });
  });

  /* ------------------------------------------------------------- contact form */
  var form = $("#contact-form");
  var status = $("#form-status");

  function setStatus(message, isError) {
    if (!status) return;
    status.textContent = message;
    status.classList.toggle("is-error", Boolean(isError));
  }

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.reportValidity()) {
        setStatus("Please complete the required fields.", true);
        return;
      }

      var data = new FormData(form);
      var name = String(data.get("name") || "").trim();
      var email = String(data.get("email") || "").trim();
      var subject = String(data.get("subject") || "").trim();
      var message = String(data.get("message") || "").trim();

      if (!name || !email || !subject || !message) {
        setStatus("Please complete the required fields.", true);
        return;
      }

      var body = "Name: " + name + "\nEmail: " + email + "\n\n" + message;
      var href =
        "mailto:Ali.QureshiMis@outlook.com" +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);

      setStatus("Opening your email app with a pre-filled draft…", false);
      window.location.href = href;
    });
  }

  /* ------------------------------------------------------------- footer year */
  var year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
