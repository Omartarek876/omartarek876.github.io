/* Embedded Systems Projects section + Embedded CV links.
   Adds one section to the portfolio and an Embedded CV button in the hero and contact rows. */
(function () {
  var EMB = "https://drive.google.com/file/d/1fXU_YtgnkJdWFwqY_MWjOQXHu-AGZGkI/view";
  var REPO = "https://github.com/Omartarek876/Embedded_Systems_Projects";

  var ITEMS = [
    {
      t: "AUTOSAR Port and DIO Driver",
      d: "Full AUTOSAR Port and DIO drivers for the Tiva-C, built to AUTOSAR standards and MISRA rules with complete pin configuration.",
      s: "AUTOSAR \u00b7 Tiva-C \u00b7 C"
    },
    {
      t: "Mines Detector Robot",
      d: "ATmega32 robot that sweeps an area in a zigzag path, detects mines with an IR sensor and servo, raises an alarm and steers away, built on DIO, timer, PWM and interrupt drivers.",
      s: "ATmega32 \u00b7 C \u00b7 sensors"
    },
    {
      t: "Door Lock Security System",
      d: "Door access control with RFID card entry over UART and a keypad password, with an LCD for visual feedback.",
      s: "ATmega32 \u00b7 RFID \u00b7 UART"
    },
    {
      t: "ATmega32 Drivers",
      d: "Reusable low-level drivers for the ATmega32 covering GPIO, UART, SPI, I2C, ADC, PWM, timers, external interrupts, EEPROM and watchdog, plus LCD, keypad, motor and sensor modules.",
      s: "ATmega32 \u00b7 C"
    }
  ];

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function cvButton() {
    var a = el("a", "v3-btn", "Download Embedded CV \u2193");
    a.href = EMB;
    a.setAttribute("download", "");
    return a;
  }

  function buildSection() {
    var sec = el("section", "v3-sec");
    sec.id = "v3-embedded";
    var wrap = el("div", "v3-wrap");
    wrap.appendChild(el("div", "v3-seclabel v3-reveal", "Beyond web QA"));
    wrap.appendChild(el("h2", "v3-reveal", "Embedded Systems Projects"));
    wrap.appendChild(
      el(
        "p",
        "v3-secnote v3-reveal",
        "Embedded and automotive work from my computer engineering degree: AUTOSAR drivers, ATmega32 firmware and hardware projects. It is the background behind the embedded and automotive testing roles I apply for, and the Embedded CV has the full detail."
      )
    );

    var grid = el("div", "v3-cov v3-reveal");
    grid.style.gridTemplateColumns = "repeat(auto-fit,minmax(340px,1fr))";
    ITEMS.forEach(function (it) {
      var card = el("div", "v3-covitem");
      card.appendChild(el("div", "t", it.t));
      card.appendChild(el("div", "d", it.d));
      var stack = el("div", "v3-stack", it.s);
      stack.style.margin = "6px 0 0";
      card.appendChild(stack);
      grid.appendChild(card);
    });
    wrap.appendChild(grid);

    var cta = el("div", "v3-cta v3-reveal");
    cta.style.alignItems = "center";
    var link = el("a", "v3-repolink", "View the project on GitHub ");
    link.href = REPO;
    link.target = "_blank";
    link.rel = "noopener";
    var arrow = el("span", null, "\u2192");
    link.appendChild(arrow);
    cta.appendChild(link);
    cta.appendChild(cvButton());
    wrap.appendChild(cta);

    sec.appendChild(wrap);
    return sec;
  }

  function methodSection() {
    var secs = document.querySelectorAll("section.v3-sec");
    for (var i = 0; i < secs.length; i++) {
      var label = secs[i].querySelector(".v3-seclabel");
      if (label && label.textContent.trim() === "Method") return secs[i];
    }
    return null;
  }

  function addSection() {
    if (document.getElementById("v3-embedded")) return;
    var anchor = methodSection();
    if (!anchor || !anchor.parentNode) return;
    anchor.parentNode.insertBefore(buildSection(), anchor);
  }

  function addNavLink() {
    var links = document.querySelector(".v3-links");
    if (!links || links.querySelector('a[href="#v3-embedded"]')) return;
    var a = el("a", null, "Embedded");
    a.href = "#v3-embedded";
    var after = null;
    var anchors = links.querySelectorAll("a");
    for (var i = 0; i < anchors.length; i++) {
      if (anchors[i].getAttribute("href") === "#v3-projects") after = anchors[i];
    }
    if (after && after.parentNode === links) links.insertBefore(a, after.nextSibling);
    else links.appendChild(a);
  }

  function addCvButtons() {
    var buttons = document.querySelectorAll("a.v3-btn");
    for (var i = 0; i < buttons.length; i++) {
      var b = buttons[i];
      if (b.textContent.indexOf("Download CV") !== 0) continue;
      var next = b.nextElementSibling;
      if (next && next.textContent && next.textContent.indexOf("Download Embedded CV") === 0) continue;
      b.parentNode.insertBefore(cvButton(), b.nextSibling);
    }
  }

  function apply() {
    addSection();
    addNavLink();
    addCvButtons();
  }

  function start() {
    apply();
    var tries = 0;
    var timer = setInterval(function () {
      apply();
      if (++tries > 40 || (document.getElementById("v3-embedded") && document.querySelector('a[href="#v3-embedded"]'))) {
        clearInterval(timer);
      }
    }, 150);

    var scheduled = false;
    var observer = new MutationObserver(function () {
      if (scheduled) return;
      scheduled = true;
      setTimeout(function () {
        scheduled = false;
        apply();
      }, 120);
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
