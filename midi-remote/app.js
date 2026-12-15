(() => {
  // --- Live Status helper ---
  const monitorEl = document.getElementById("midi-monitor");
  let monitorTimer = null;

  function flashStatus(label) {
    if (!monitorEl) return;
    monitorEl.textContent = label;
    monitorEl.classList.add("flash");
    clearTimeout(monitorTimer);
    monitorTimer = setTimeout(() => {
      monitorEl.classList.remove("flash");
    }, 800);
  }

  // --- Device Preview Tabs ---
  const tabs = document.querySelectorAll(".device-tab");
  const panels = document.querySelectorAll(".device-panel");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      panels.forEach((panel) => {
        panel.classList.toggle("active", panel.id === `panel-${target}`);
      });
    });
  });

  // --- Interactive Transpose Controls ---
  const NOTES = ["C", "D♭", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"];
  let transpose = 0; // -5 ... +6
  let octave = 0;    // -3 ... +3

  const totalReadout = document.getElementById("total-offset-readout");
  const breakdownEl = document.getElementById("offset-breakdown");
  const keyBadge = document.getElementById("key-signature-badge");
  const transposeValEl = document.getElementById("transpose-val");
  const octaveValEl = document.getElementById("octave-val");
  const ledBar = document.getElementById("transpose-bar");
  const octavePills = document.querySelectorAll(".oct-pill");

  if (ledBar) {
    for (let i = -5; i <= 6; i++) {
      const seg = document.createElement("span");
      seg.className = i === 0 ? "led-seg center" : "led-seg";
      seg.dataset.step = String(i);
      ledBar.appendChild(seg);
    }
  }

  function formatSigned(n) {
    return n > 0 ? `+${n}` : String(n);
  }

  function renderTranspose(notify = false) {
    const total = octave * 12 + transpose;
    const noteIndex = ((total % 12) + 12) % 12;
    const noteName = NOTES[noteIndex];

    if (totalReadout) {
      totalReadout.textContent = formatSigned(total);
      totalReadout.classList.toggle("shifted", total !== 0);
    }
    if (breakdownEl) {
      breakdownEl.textContent = `Transpose ${formatSigned(transpose)} · Octave ${formatSigned(octave)}`;
    }
    if (keyBadge) {
      keyBadge.textContent = total === 0 ? "Original Key" : `Sounds ${noteName}`;
    }
    if (transposeValEl) {
      transposeValEl.textContent = `${formatSigned(transpose)} steps`;
    }
    if (octaveValEl) {
      octaveValEl.textContent = `${formatSigned(octave)} oct`;
    }

    if (ledBar) {
      ledBar.querySelectorAll(".led-seg").forEach((seg) => {
        const step = Number(seg.dataset.step);
        const lit =
          transpose === 0
            ? step === 0
            : transpose > 0
              ? step > 0 && step <= transpose
              : step < 0 && step >= transpose;
        seg.classList.toggle("lit", lit);
      });
    }

    octavePills.forEach((pill) => {
      pill.classList.toggle("active", Number(pill.dataset.oct) === octave);
    });

    if (notify) {
      flashStatus(total === 0 ? "Reset to original key" : `Key ${formatSigned(total)} (${noteName})`);
    }
  }

  document.getElementById("tr-down")?.addEventListener("click", () => {
    transpose = Math.max(-5, transpose - 1);
    renderTranspose(true);
  });

  document.getElementById("tr-up")?.addEventListener("click", () => {
    transpose = Math.min(6, transpose + 1);
    renderTranspose(true);
  });

  document.getElementById("oct-down")?.addEventListener("click", () => {
    octave = Math.max(-3, octave - 1);
    renderTranspose(true);
  });

  document.getElementById("oct-up")?.addEventListener("click", () => {
    octave = Math.min(3, octave + 1);
    renderTranspose(true);
  });

  octavePills.forEach((pill) => {
    pill.addEventListener("click", () => {
      octave = Number(pill.dataset.oct);
      renderTranspose(true);
    });
  });

  document.getElementById("reset-transpose")?.addEventListener("click", () => {
    transpose = 0;
    octave = 0;
    renderTranspose(true);
  });

  renderTranspose(false);

  // --- Interactive Mixer Strips ---
  const strips = document.querySelectorAll(".mixer-strip");
  strips.forEach((strip) => {
    const zone = strip.dataset.zone;
    const fader = strip.querySelector(".studio-fader");
    const valEl = strip.querySelector(".fader-val");
    const muteBtn = strip.querySelector(".mute-btn");
    const soloBtn = strip.querySelector(".solo-btn");

    fader?.addEventListener("input", () => {
      if (valEl) valEl.textContent = fader.value;
      flashStatus(`Zone ${zone} Vol ${fader.value}`);
    });

    muteBtn?.addEventListener("click", () => {
      const muted = muteBtn.classList.toggle("mute-active");
      strip.classList.toggle("muted", muted);
      flashStatus(`Zone ${zone} ${muted ? "Muted" : "Unmuted"}`);
    });

    soloBtn?.addEventListener("click", () => {
      const wasActive = soloBtn.classList.contains("solo-active");
      strips.forEach((other) => {
        other.classList.remove("soloed");
        other.querySelector(".solo-btn")?.classList.remove("solo-active");
      });
      if (!wasActive) {
        soloBtn.classList.add("solo-active");
        strip.classList.add("soloed");
        flashStatus(`Zone ${zone} Solo`);
      } else {
        flashStatus("Solo off");
      }
    });
  });

  // --- Interactive Shortcut Pads ---
  document.querySelectorAll(".action-pad").forEach((pad) => {
    pad.addEventListener("click", () => {
      pad.classList.add("triggered");
      flashStatus(pad.dataset.midi || "Sent");
      setTimeout(() => pad.classList.remove("triggered"), 180);
    });
  });

  // --- Keyboard Brand Filter ---
  const filterPills = document.querySelectorAll(".filter-pill");
  const kbCards = document.querySelectorAll(".kb-card");

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const brand = pill.dataset.brand;
      filterPills.forEach((p) => {
        const active = p === pill;
        p.classList.toggle("active", active);
        p.setAttribute("aria-selected", String(active));
      });
      kbCards.forEach((card) => {
        const show = brand === "all" || card.dataset.brand === brand;
        card.classList.toggle("hidden", !show);
      });
    });
  });
})();
