/**
 * K-SSM Project Page Controller & Interactive Beer-Lambert / Delta_t Coasting Simulator
 */
(function () {
  const state = {
    script: "hindi",
    mode: "kssm",
    alpha: 0.85,
    stamp: true,
    text: true,
    grid: true,
    showFrame: true
  };

  /* -----------------------------------------------------------------------
   * 1. Procedural Multi-Script Signature Stroke Generator
   * ----------------------------------------------------------------------- */
  function generateStrokePoints(script, offsetX, width, height) {
    const pts = [];
    const N = 220;
    const cy = height * 0.54;

    if (script === "hindi") {
      // Top Shirorekha bar (0 deg) + angular Devanagari descenders
      for (let i = 0; i < 65; i++) {
        const t = i / 64;
        pts.push({
          x: offsetX + 24 + t * (width - 48),
          y: cy - 38 + Math.sin(t * Math.PI) * 2.5,
          breakAfter: i === 64
        });
      }
      for (let i = 0; i < N - 65; i++) {
        const t = i / (N - 66);
        const x = offsetX + 32 + t * (width - 64) + Math.sin(t * 22) * 8;
        const y = cy - 32 + Math.abs(Math.sin(t * 11)) * 68 + Math.cos(t * 17) * 10;
        pts.push({ x, y, breakAfter: false });
      }
    } else if (script === "bengali") {
      // Matra bar + sweeping rounded Bengali ligatures
      for (let i = 0; i < 55; i++) {
        const t = i / 54;
        pts.push({
          x: offsetX + 26 + t * (width - 52),
          y: cy - 34 + Math.cos(t * 6) * 2.5,
          breakAfter: i === 54
        });
      }
      for (let i = 0; i < N - 55; i++) {
        const t = i / (N - 56);
        const x = offsetX + 30 + t * (width - 60) + Math.cos(t * 18) * 14;
        const y = cy - 18 + Math.sin(t * 14) * 38 + Math.sin(t * 5) * 18;
        pts.push({ x, y, breakAfter: false });
      }
    } else if (script === "latin") {
      // 45-degree slanted Western cursive loops
      for (let i = 0; i < N; i++) {
        const t = i / (N - 1);
        const x = offsetX + 28 + t * (width - 56) + Math.sin(t * 26) * 16;
        const y = cy + Math.sin(t * 13) * 44 * (0.45 + 0.55 * Math.sin(t * Math.PI)) - Math.cos(t * 26) * 12;
        pts.push({ x, y, breakAfter: false });
      }
    } else {
      // Right-to-left sweeping Perso-Arabic ballistic arcs
      for (let i = 0; i < N; i++) {
        const t = i / (N - 1);
        const x = offsetX + (width - 28) - t * (width - 56) + Math.sin(t * 15) * 18;
        const y = cy - 12 + Math.sin(t * 7.5) * 42 + Math.cos(t * 19) * 14;
        pts.push({ x, y, breakAfter: false });
      }
    }
    return pts;
  }

  function isOccluded(x, y, panelOffsetX, panelW, H) {
    const localX = x - panelOffsetX;
    let hit = false;
    if (state.stamp) {
      const sx = panelW * 0.62;
      const sy = H * 0.52;
      const r = Math.hypot(localX - sx, y - sy);
      if ((r > 36 && r < 52) || (r < 22)) hit = true;
    }
    if (state.text) {
      if (y > H * 0.72 && y < H * 0.84 && localX > 36 && localX < panelW - 36) hit = true;
    }
    if (state.grid) {
      if (Math.abs(y - H * 0.36) < 4 || Math.abs(y - H * 0.68) < 4 || Math.abs(localX - panelW * 0.35) < 4) {
        hit = true;
      }
    }
    return hit && state.alpha > 0.05;
  }

  function renderSimulator() {
    const canvas = document.getElementById("simCanvas");
    const gateCanvas = document.getElementById("simGateCanvas");
    if (!canvas || !gateCanvas) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = 760, H = 280;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const paperBg = isDark ? "#0f172a" : "#ffffff";
    const divider = isDark ? "#334155" : "#cbd5e1";
    const inkColor = isDark ? "#e2e8f0" : "#0f172a";
    const halfW = W / 2;

    // Clear both panels
    ctx.fillStyle = paperBg;
    ctx.fillRect(0, 0, W, H);

    // Panel divider
    ctx.strokeStyle = divider;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(halfW, 10);
    ctx.lineTo(halfW, H - 10);
    ctx.stroke();
    ctx.setLineDash([]);

    // Panel labels
    ctx.font = "700 12px Inter, sans-serif";
    ctx.fillStyle = isDark ? "#94a3b8" : "#475569";
    ctx.textAlign = "left";
    ctx.fillText("1. Overlapped Query Input I(x, y)", 14, 22);
    ctx.fillText(
      state.mode === "kssm"
        ? "2. K-SSM Beer-Lambert Unmixed Ŝ(x, y) + Frenet Frame"
        : "2. Two-Stage U-Net Mask (Erased Intersections)",
      halfW + 14,
      22
    );

    const leftPts = generateStrokePoints(state.script, 0, halfW, H);
    const rightPts = generateStrokePoints(state.script, halfW, halfW, H);

    // Helper: Draw overlays on left panel
    function drawOverlays(offsetX, alphaScale) {
      if (alphaScale <= 0) return;
      ctx.save();
      if (state.grid) {
        ctx.strokeStyle = `rgba(100, 116, 139, ${0.55 * alphaScale})`;
        ctx.lineWidth = 1.6;
        [0.36, 0.68].forEach((frac) => {
          ctx.beginPath();
          ctx.moveTo(offsetX + 14, H * frac);
          ctx.lineTo(offsetX + halfW - 14, H * frac);
          ctx.stroke();
        });
        ctx.beginPath();
        ctx.moveTo(offsetX + halfW * 0.35, 34);
        ctx.lineTo(offsetX + halfW * 0.35, H - 20);
        ctx.stroke();
      }
      if (state.text) {
        ctx.fillStyle = `rgba(71, 85, 105, ${0.75 * alphaScale})`;
        ctx.font = "700 14px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("AUTHORIZED SIGNATORY — BANK VERIFIED", offsetX + halfW / 2, H * 0.79);
      }
      if (state.stamp) {
        const sx = offsetX + halfW * 0.62;
        const sy = H * 0.52;
        ctx.strokeStyle = `rgba(220, 38, 38, ${0.82 * alphaScale})`;
        ctx.fillStyle = `rgba(220, 38, 38, ${0.14 * alphaScale})`;
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(sx, sy, 44, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(sx, sy, 35, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = `rgba(220, 38, 38, ${0.85 * alphaScale})`;
        ctx.font = "800 10px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("OFFICIAL", sx, sy - 3);
        ctx.fillText("APPROVED", sx, sy + 10);
      }
      ctx.restore();
    }

    // Draw Left Panel: Signature + Overlays
    drawOverlays(0, state.alpha);
    ctx.strokeStyle = inkColor;
    ctx.lineWidth = 2.6;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    leftPts.forEach((p, i) => {
      if (i === 0 || leftPts[i - 1].breakAfter) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.stroke();

    // Draw Right Panel: K-SSM Unmixed OR U-Net Hole-Punched
    const occlusionFlags = [];
    if (state.mode === "kssm") {
      // Faint ghost of rejected clutter
      drawOverlays(halfW, state.alpha * 0.12);

      // Continuous recovered stroke density S_hat
      ctx.strokeStyle = "#2563eb";
      ctx.lineWidth = 3.0;
      ctx.beginPath();
      rightPts.forEach((p, i) => {
        const occ = isOccluded(p.x, p.y, halfW, halfW, H);
        occlusionFlags.push(occ);
        if (i === 0 || rightPts[i - 1].breakAfter) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      ctx.stroke();

      // Overlay Frenet-Serret Moving Frame (T, N) arrows
      if (state.showFrame) {
        for (let i = 14; i < rightPts.length - 14; i += 24) {
          if (rightPts[i].breakAfter || rightPts[i - 1].breakAfter) continue;
          const dx = rightPts[i + 2].x - rightPts[i - 2].x;
          const dy = rightPts[i + 2].y - rightPts[i - 2].y;
          const norm = Math.hypot(dx, dy) || 1;
          const tx = dx / norm, ty = dy / norm;
          const nx = -ty, ny = tx;
          const len = 18;

          // Tangent T (Blue)
          ctx.strokeStyle = "#2563eb";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(rightPts[i].x, rightPts[i].y);
          ctx.lineTo(rightPts[i].x + tx * len, rightPts[i].y + ty * len);
          ctx.stroke();

          // Normal N (Teal)
          ctx.strokeStyle = "#0f766e";
          ctx.beginPath();
          ctx.moveTo(rightPts[i].x, rightPts[i].y);
          ctx.lineTo(rightPts[i].x + nx * (len * 0.78), rightPts[i].y + ny * (len * 0.78));
          ctx.stroke();
        }
      }
    } else {
      // U-Net mode: punches holes wherever stamp/text/grid intersects pen stroke
      ctx.strokeStyle = inkColor;
      ctx.lineWidth = 2.6;
      for (let i = 1; i < rightPts.length; i++) {
        const pPrev = rightPts[i - 1];
        const pCurr = rightPts[i];
        const occ = isOccluded(pCurr.x, pCurr.y, halfW, halfW, H);
        occlusionFlags.push(occ);
        if (pPrev.breakAfter) continue;
        if (occ) {
          // Draw red erased-gap marker
          ctx.fillStyle = "rgba(220, 38, 38, 0.28)";
          ctx.beginPath();
          ctx.arc(pCurr.x, pCurr.y, 4, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.moveTo(pPrev.x, pPrev.y);
          ctx.lineTo(pCurr.x, pCurr.y);
          ctx.stroke();
        }
      }
    }

    // Update Badges
    const modeBadge = document.getElementById("simModeBadge");
    const stateStatus = document.getElementById("simStateStatus");
    if (state.mode === "kssm") {
      modeBadge.textContent = "K-SSM Unmixed Ŝ(x,y) — Stroke Intact";
      modeBadge.classList.remove("danger");
      stateStatus.textContent = "Momentum Preserved (h_t ≈ h_{t-1})";
      stateStatus.classList.remove("danger");
    } else {
      modeBadge.textContent = "Two-Stage U-Net — Intersecting Ink Erased";
      modeBadge.classList.add("danger");
      stateStatus.textContent = "State Corrupted by Stroke Fragmentation";
      stateStatus.classList.add("danger");
    }

    // Render Bottom Signal Trace: Delta_t^eff & State Trajectory h_t
    renderGateTrace(gateCanvas, occlusionFlags, isDark);
  }

  function renderGateTrace(canvas, occlusionFlags, isDark) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = 760, H = 200;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const bg = isDark ? "#0f172a" : "#ffffff";
    const grid = isDark ? "#26334d" : "#e2e8f0";
    const text = isDark ? "#cbd5e1" : "#475569";

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const pad = { top: 20, right: 20, bottom: 32, left: 48 };
    const plotW = W - pad.left - pad.right;
    const plotH = H - pad.top - pad.bottom;
    const L = Math.max(occlusionFlags.length, 100);

    // Grid lines
    ctx.strokeStyle = grid;
    ctx.lineWidth = 1;
    [0, 0.5, 1.0].forEach((v) => {
      const y = pad.top + plotH * (1 - v);
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(W - pad.right, y);
      ctx.stroke();

      ctx.fillStyle = text;
      ctx.font = "600 11px Inter, sans-serif";
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText(v.toFixed(1), pad.left - 8, y);
    });

    // Shaded occlusion intervals
    for (let i = 0; i < L; i++) {
      if (occlusionFlags[i]) {
        const x = pad.left + (i / (L - 1)) * plotW;
        ctx.fillStyle = "rgba(220, 38, 38, 0.16)";
        ctx.fillRect(x, pad.top, Math.max(3, plotW / L + 1), plotH);
      }
    }

    // Compute simulated Delta_t gate & hidden state h_t
    const deltaCurve = [];
    const stateCurve = [];
    let h = 0.25;

    for (let i = 0; i < L; i++) {
      const t = i / (L - 1);
      const occ = !!occlusionFlags[i];
      const baseSignal = 0.52 + 0.30 * Math.sin(t * 10.5) + 0.12 * Math.cos(t * 21);

      if (state.mode === "kssm") {
        // K-SSM: Delta_t drops near 0 on occluded tokens -> h_t coasts flat!
        const dt = occ ? 0.04 : 0.88 - 0.12 * Math.abs(Math.sin(t * 12));
        deltaCurve.push(dt);
        h = (1 - dt * 0.22) * h + (dt * 0.22) * baseSignal;
        stateCurve.push(h);
      } else {
        // Un-gated / U-Net: Hard impulse spike & hole drop corrupts h_t
        const dt = occ ? 0.96 : 0.78;
        deltaCurve.push(dt);
        const corruptedInput = occ ? (0.08 + 0.85 * ((i % 2) * state.alpha)) : baseSignal;
        h = 0.55 * h + 0.45 * corruptedInput;
        stateCurve.push(h);
      }
    }

    // Plot Delta_t^eff
    ctx.strokeStyle = "#2563eb";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    deltaCurve.forEach((v, i) => {
      const x = pad.left + (i / (L - 1)) * plotW;
      const y = pad.top + plotH * (1 - v);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    // Plot latent state trajectory ||h_t||
    ctx.strokeStyle = state.mode === "kssm" ? "#10b981" : "#dc2626";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    stateCurve.forEach((v, i) => {
      const x = pad.left + (i / (L - 1)) * plotW;
      const y = pad.top + plotH * (1 - Math.max(0.02, Math.min(0.98, v)));
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    // X-axis title
    ctx.fillStyle = text;
    ctx.font = "600 11.5px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Geodesic Arc-Length Token Sequence (t = 1 … L = 640)", pad.left + plotW / 2, H - 10);
  }

  /* -----------------------------------------------------------------------
   * 2. Populate Benchmark Tables Dynamically from KSSM_DATA
   * ----------------------------------------------------------------------- */
  function populateTables() {
    const dsBody = document.getElementById("datasetTableBody");
    if (dsBody) {
      const rows = window.KSSM_DATA.datasets.map((d) => `
        <tr class="${d.highlight ? "row-best" : ""}">
          <td><strong>${d.name}</strong> <span style="color:var(--text-muted)">(${d.script})</span></td>
          <td>${d.protocol}</td>
          <td>${d.writers}w / ${d.pairs.toLocaleString()}p</td>
          <td>${d.cleanGlobalEER.toFixed(2)}%</td>
          <td>${d.ovlpGlobalEER.toFixed(2)}%</td>
          <td class="tag-good">+${d.deltaGlobalEER.toFixed(2)}%</td>
          <td>${d.cleanUserEER.toFixed(2)}% / <strong>${d.ovlpUserEER.toFixed(2)}%</strong></td>
          <td>${d.cleanAUC.toFixed(2)}% / ${d.ovlpAUC.toFixed(2)}%</td>
        </tr>
      `);
      const m = window.KSSM_DATA.macroAverage;
      rows.push(`
        <tr class="row-ours">
          <td><strong>${m.name}</strong></td>
          <td>${m.protocol}</td>
          <td><strong>${m.writers}w / ${m.pairs.toLocaleString()}p</strong></td>
          <td><strong>${m.cleanGlobalEER.toFixed(2)}%</strong></td>
          <td><strong>${m.ovlpGlobalEER.toFixed(2)}%</strong></td>
          <td class="tag-good"><strong>+${m.deltaGlobalEER.toFixed(2)}%</strong></td>
          <td><strong>${m.cleanUserEER.toFixed(2)}% / ${m.ovlpUserEER.toFixed(2)}%</strong></td>
          <td><strong>${m.cleanAUC.toFixed(2)}% / ${m.ovlpAUC.toFixed(2)}%</strong></td>
        </tr>
      `);
      dsBody.innerHTML = rows.join("");
    }

    const corrBody = document.getElementById("corruptionTableBody");
    if (corrBody) {
      const rows = window.KSSM_DATA.corruptionBreakdown.map((r) => `
        <tr>
          <td><strong>${r.name}</strong></td>
          <td>${r.clean.toFixed(2)}%</td>
          <td>${r.grid.toFixed(2)}%</td>
          <td>${r.text.toFixed(2)}%</td>
          <td>${r.stamp.toFixed(2)}%</td>
          <td><strong>${r.full.toFixed(2)}%</strong></td>
        </tr>
      `);
      rows.push(`
        <tr class="row-ours">
          <td><strong>6-Dataset Mean</strong></td>
          <td><strong>25.05%</strong></td>
          <td><strong>27.02%</strong></td>
          <td><strong>25.99%</strong></td>
          <td><strong>26.30%</strong></td>
          <td><strong>27.53%</strong></td>
        </tr>
      `);
      corrBody.innerHTML = rows.join("");
    }

    const ablBody = document.getElementById("ablationTableBody");
    if (ablBody) {
      ablBody.innerHTML = window.KSSM_DATA.ablation
        .map((r) => `
          <tr class="${r.best ? "row-best" : ""}">
            <td>${r.variant}</td>
            <td>${r.indicEER}</td>
            <td class="${r.best ? "tag-good" : ""}">${r.indicDelta}</td>
            <td>${r.allEER}</td>
            <td class="${r.best ? "tag-good" : ""}">${r.allDelta}</td>
            <td>${r.allAUC}</td>
          </tr>
        `)
        .join("");
    }

    renderSotaTable("all");
  }

  function renderSotaTable(filter) {
    const body = document.getElementById("sotaTableBody");
    if (!body) return;
    const filtered = window.KSSM_DATA.sotaRecords.filter((rec) => {
      if (filter === "all") return true;
      return rec.category === filter;
    });

    body.innerHTML = filtered
      .map((r) => {
        const rowCls = r.best ? "row-best" : r.ours ? "row-ours" : "";
        const behCls = r.ours ? "tag-good" : "tag-bad";
        return `
          <tr class="${rowCls}">
            <td>${r.method}</td>
            <td>${r.transfer}</td>
            <td>${r.overlap}</td>
            <td><strong>${r.eer}</strong></td>
            <td>${r.accAuc}</td>
            <td class="${behCls}">${r.behavior}</td>
          </tr>
        `;
      })
      .join("");
  }

  /* -----------------------------------------------------------------------
   * 3. Event Listeners, Tabs, Theme Switcher & BibTeX Copy
   * ----------------------------------------------------------------------- */
  function initUI() {
    // Theme persistence
    const savedTheme = localStorage.getItem("kssm-theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);

    const themeBtn = document.getElementById("themeToggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const cur = document.documentElement.getAttribute("data-theme");
        const next = cur === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("kssm-theme", next);
        renderSimulator();
        window.KSSM_CHARTS.renderAll();
      });
    }

    // Simulator controls
    document.getElementById("simScript")?.addEventListener("change", (e) => {
      state.script = e.target.value;
      renderSimulator();
    });

    document.getElementById("simAlpha")?.addEventListener("input", (e) => {
      state.alpha = parseFloat(e.target.value);
      document.getElementById("simAlphaVal").textContent = state.alpha.toFixed(2);
      renderSimulator();
    });

    document.querySelectorAll(".seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".seg-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.mode = btn.dataset.mode;
        renderSimulator();
      });
    });

    ["simStamp", "simText", "simGrid", "simFrame"].forEach((id) => {
      document.getElementById(id)?.addEventListener("change", (e) => {
        const keyMap = { simStamp: "stamp", simText: "text", simGrid: "grid", simFrame: "showFrame" };
        state[keyMap[id]] = e.target.checked;
        renderSimulator();
      });
    });

    // Methodology Stage Stepper Tabs
    document.querySelectorAll(".stage-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".stage-btn").forEach((b) => b.classList.remove("active"));
        document.querySelectorAll(".stage-panel").forEach((p) => p.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById(btn.dataset.stage)?.classList.add("active");
      });
    });

    // Benchmark Result Tabs
    document.querySelectorAll(".res-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".res-tab-btn").forEach((b) => b.classList.remove("active"));
        document.querySelectorAll(".res-tab-panel").forEach((p) => p.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById(btn.dataset.tab)?.classList.add("active");
        window.KSSM_CHARTS.renderAll();
      });
    });

    // SOTA Table Filters
    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderSotaTable(btn.dataset.filter);
      });
    });

    // BibTeX Copy Button
    const copyBtn = document.getElementById("copyBibtexBtn");
    const toast = document.getElementById("toast");
    copyBtn?.addEventListener("click", async () => {
      const code = document.getElementById("bibtexCode")?.textContent || "";
      try {
        await navigator.clipboard.writeText(code);
        toast.textContent = "BibTeX copied to clipboard.";
      } catch {
        toast.textContent = "Select and copy the BibTeX block manually.";
      }
      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 2400);
    });

    window.addEventListener("resize", () => {
      window.KSSM_CHARTS.renderAll();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    populateTables();
    initUI();
    renderSimulator();
    window.KSSM_CHARTS.renderAll();
  });
})();