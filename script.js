/* Page switching, mobile menu, footer year and project pop-ups */
(function () {
  var R = ["home", "about", "journey", "projects", "contact"],
    first = true;
  var nav = document.querySelector(".site-nav"),
    menu = document.querySelector(".menu-toggle");

  menu.addEventListener("click", function () {
    var o = menu.getAttribute("aria-expanded") !== "true";
    menu.setAttribute("aria-expanded", String(o));
    nav.classList.toggle("open", o);
  });

  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) {
      nav.classList.remove("open");
      menu.setAttribute("aria-expanded", "false");
    }
  });

  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  function show() {
    var t = (location.hash || "").slice(1),
      h = t === "experience" ? "journey" : t;
    if (R.indexOf(h) < 0) {
      h = "home";
      t = "";
    }
    R.forEach(function (r) {
      document.getElementById("p-" + r).classList.toggle("on", r === h);
    });
    nav.querySelectorAll("a").forEach(function (a) {
      if (a.getAttribute("href") === "#" + h)
        a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    if (t === "experience") {
      var e = document.getElementById("experience");
      if (e) e.scrollIntoView();
    } else if (!first) window.scrollTo(0, 0);
    first = false;
  }

  window.addEventListener("hashchange", show);
  show();

  var d = document.querySelector("#project-dialog");
  if (d) {
    var c = d.querySelector(".project-dialog-content");
    document.querySelectorAll(".project-card-open").forEach(function (b) {
      b.addEventListener("click", function () {
        var t = document.querySelector("#project-details-" + b.dataset.project);
        if (t) {
          c.replaceChildren(t.content.cloneNode(true));
          d.showModal();
        }
      });
    });
    var x = d.querySelector(".project-dialog-close");
    if (x)
      x.addEventListener("click", function () {
        d.close();
      });
    d.addEventListener("click", function (e) {
      if (e.target === d) d.close();
    });
  }
})();

/* Project carousel (two cards per page on computers, one on phones) */
(function () {
  var tr = document.querySelector(".pc-track");
  if (!tr) return;
  var cards = [].slice.call(tr.children),
    pg = 0,
    prev = document.querySelector(".pc-prev"),
    next = document.querySelector(".pc-next"),
    cnt = document.querySelector(".pc-count");

  function per() {
    return window.innerWidth > 860 ? 2 : 1;
  }

  function pad(n) {
    return (n < 10 ? "0" : "") + n;
  }

  function go(n) {
    var P = per(),
      pages = Math.ceil(cards.length / P);
    pg = Math.min(Math.max(n, 0), pages - 1);
    var i = pg * P,
      w = cards[0].offsetWidth + 24;
    tr.style.transform = "translateX(" + (-i * w) + "px)";
    prev.disabled = pg === 0;
    next.disabled = pg >= pages - 1;
    cnt.textContent = pad(pg + 1) + " / " + pad(pages);
    cards.forEach(function (c, k) {
      c.toggleAttribute("inert", !(k >= i && k < i + P));
    });
  }

  prev.addEventListener("click", function () {
    go(pg - 1);
  });
  next.addEventListener("click", function () {
    go(pg + 1);
  });
  window.addEventListener("resize", function () {
    go(pg);
  });
  window.addEventListener("hashchange", function () {
    setTimeout(function () {
      go(pg);
    }, 0);
  });
  go(0);
})();

/* Footer phone copy button and the back-to-top button */
(function () {
  var b = document.querySelector(".ft-copy");
  if (b) {
    var n = b.querySelector(".ft-phone-num"),
      t = b.dataset.copy;

    function done(ok) {
      n.textContent = ok ? "Copied!" : "Copy failed";
      b.classList.add("copied");
      setTimeout(function () {
        b.classList.remove("copied");
        n.textContent = t;
      }, 1800);
    }

    function fb() {
      var a = document.createElement("textarea");
      a.value = t;
      a.setAttribute("readonly", "");
      a.style.position = "fixed";
      a.style.opacity = "0";
      document.body.appendChild(a);
      a.select();
      var ok = false;
      try {
        ok = document.execCommand("copy");
      } catch (e) {}
      document.body.removeChild(a);
      done(ok);
    }

    b.addEventListener("click", function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(t).then(
          function () {
            done(true);
          },
          fb
        );
      } else fb();
    });
  }

  var up = document.querySelector(".to-top");
  if (up) {
    function tg() {
      up.classList.toggle("show", window.scrollY > 300);
    }

    window.addEventListener("scroll", tg, { passive: true });
    tg();
    up.addEventListener("click", function () {
      var r = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: r ? "auto" : "smooth" });
    });
  }
})();
