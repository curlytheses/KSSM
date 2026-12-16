/**
 * Zero-dependency HiDPI HTML5 Canvas Chart Renderer for K-SSM Benchmarks
 */
(function () {
  function getThemeColors() {
    const style = getComputedStyle(document.documentElement);
    return {
      bg: style.getPropertyValue("--surface").trim() || "#ffffff",
      grid: style.getPropertyValue("--chart-grid").trim() || "#e2e8f0",
      text: style.getPropertyValue("--chart-text").trim() || "#334155",
      cleanGlob: style.getPropertyValue("--c-clean-glob").trim() || "#94a3b8",
      ovlpGlob: style.getPropertyValue("--c-ovlp-glob").trim() || "#475569",
      cleanUser: style.getPropertyValue("--c-clean-user").trim() || "#3b82f6",
      ovlpUser: style.getPropertyValue("--c-ovlp-user").trim() || "#1d4ed8"
    };
  }

  function setupHiDPI(canvas, logicalW, logicalH) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = logicalW * dpr;
    canvas.height = logicalH * dpr;
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  }

  function drawOverviewChart() {
    const canvas = document.getElementById("chartOverviewCanvas");
    if (!canvas) return;
    const W = 1040, H = 340;
    const ctx = setupHiDPI(canvas, W, H);
    const colors = getThemeColors();
    const data = window.KSSM_DATA.datasets;

    ctx.fillStyle = colors.bg;
    ctx.fillRect(0, 0, W, H);

    const pad = { top: 28, right: 24, bottom: 52, left: 56 };
    const plotW = W - pad.left - pad.right;
    const plotH = H - pad.top - pad.bottom;
    const maxY = 40;

    // Horizontal grid & Y axis labels
    ctx.font = "600 12px Inter, sans-serif";
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    for (let yVal = 0; yVal <= maxY; yVal += 10) {
      const y = pad.top + plotH * (1 - yVal / maxY);
      ctx.strokeStyle = colors.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(W - pad.right, y);
      ctx.stroke();

      ctx.fillStyle = colors.text;
      ctx.fillText(yVal + "%", pad.left - 10, y);
    }

    // Grouped bars
    const groupW = plotW / data.length;
    const barW = Math.min(28, (groupW - 36) / 4);
    const barGap = 4;

    data.forEach((ds, idx) => {
      const gx = pad.left + idx * groupW + groupW / 2;
      const totalBarsW = barW * 4 + barGap * 3;
      const startX = gx - totalBarsW / 2;

      const vals = [
        { v: ds.cleanGlobalEER, c: colors.cleanGlob },
        { v: ds.ovlpGlobalEER,  c: colors.ovlpGlob },
        { v: ds.cleanUserEER,   c: colors.cleanUser },
        { v: ds.ovlpUserEER,    c: colors.ovlpUser }
      ];

      vals.forEach((item, bIdx) => {
        const bx = startX + bIdx * (barW + barGap);
        const bh = (item.v / maxY) * plotH;
        const by = pad.top + plotH - bh;

        ctx.fillStyle = item.c;
        ctx.beginPath();
        ctx.roundRect(bx, by, barW, bh, [4, 4, 0, 0]);
        ctx.fill();

        ctx.fillStyle = colors.text;
        ctx.font = "600 10.5px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "bottom";
        ctx.fillText(item.v.toFixed(1), bx + barW / 2, by - 4);
      });

      // X-axis label
      ctx.fillStyle = colors.text;
      ctx.font = "700 12px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText(ds.shortName, gx, pad.top + plotH + 10);

      ctx.font = "500 11px Inter, sans-serif";
      ctx.fillStyle = "#0f766e";
      ctx.fillText("Δ +" + ds.deltaGlobalEER.toFixed(2) + "%", gx, pad.top + plotH + 28);
    });
  }

  function drawAlphaChart() {
    const canvas = document.getElementById("chartAlphaCanvas");
    if (!canvas) return;
    const W = 1040, H = 370;
    const ctx = setupHiDPI(canvas, W, H);
    const colors = getThemeColors();
    const { alphas, series } = window.KSSM_DATA.alphaSweep;

    ctx.fillStyle = colors.bg;
    ctx.fillRect(0, 0, W, H);

    const pad = { top: 28, right: 175, bottom: 52, left: 60 };
    const plotW = W - pad.left - pad.right;
    const plotH = H - pad.top - pad.bottom;
    const minY = 12, maxY = 38;

    // Grid
    ctx.font = "600 12px Inter, sans-serif";
    for (let yVal = 15; yVal <= 35; yVal += 5) {
      const y = pad.top + plotH * (1 - (yVal - minY) / (maxY - minY));
      ctx.strokeStyle = colors.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(pad.left + plotW, y);
      ctx.stroke();

      ctx.fillStyle = colors.text;
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText(yVal + "%", pad.left - 10, y);
    }

    // X ticks
    alphas.forEach((a, i) => {
      const x = pad.left + (i / (alphas.length - 1)) * plotW;
      ctx.strokeStyle = colors.grid;
      ctx.beginPath();
      ctx.moveTo(x, pad.top);
      ctx.lineTo(x, pad.top + plotH);
      ctx.stroke();

      ctx.fillStyle = colors.text;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText("α = " + a.toFixed(2), x, pad.top + plotH + 12);
    });

    // Series lines & right-hand legend
    series.forEach((s, sIdx) => {
      ctx.strokeStyle = s.color;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      s.eer.forEach((val, i) => {
        const x = pad.left + (i / (alphas.length - 1)) * plotW;
        const y = pad.top + plotH * (1 - (val - minY) / (maxY - minY));
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();

      s.eer.forEach((val, i) => {
        const x = pad.left + (i / (alphas.length - 1)) * plotW;
        const y = pad.top + plotH * (1 - (val - minY) / (maxY - minY));
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(x, y, 4.2, 0, Math.PI * 2);
        ctx.fill();
      });

      // Legend item
      const lx = pad.left + plotW + 18;
      const ly = pad.top + 18 + sIdx * 28;
      ctx.fillStyle = s.color;
      ctx.fillRect(lx, ly - 5, 14, 10);
      ctx.fillStyle = colors.text;
      ctx.font = "600 12px Inter, sans-serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(s.name, lx + 20, ly);
    });

    // Axis title
    ctx.fillStyle = colors.text;
    ctx.font = "700 12.5px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Beer-Lambert Overlap Opacity Factor (α)", pad.left + plotW / 2, H - 12);
  }

  function drawCorruptionChart() {
    const canvas = document.getElementById("chartCorruptionCanvas");
    if (!canvas) return;
    const W = 1040, H = 350;
    const ctx = setupHiDPI(canvas, W, H);
    const colors = getThemeColors();
    const rows = window.KSSM_DATA.corruptionBreakdown;

    ctx.fillStyle = colors.bg;
    ctx.fillRect(0, 0, W, H);

    const pad = { top: 44, right: 24, bottom: 48, left: 56 };
    const plotW = W - pad.left - pad.right;
    const plotH = H - pad.top - pad.bottom;
    const maxY = 40;

    const keys = [
      { k: "clean", label: "Clean",        c: "#10b981" },
      { k: "text",  label: "Text Only",    c: "#3b82f6" },
      { k: "stamp", label: "Stamp Only",   c: "#f59e0b" },
      { k: "grid",  label: "Grid Only",    c: "#8b5cf6" },
      { k: "full",  label: "Full Overlap", c: "#ef4444" }
    ];

    // Top legend
    let legX = pad.left;
    ctx.font = "600 12px Inter, sans-serif";
    ctx.textBaseline = "middle";
    keys.forEach((item) => {
      ctx.fillStyle = item.c;
      ctx.fillRect(legX, 14, 12, 12);
      ctx.fillStyle = colors.text;
      ctx.textAlign = "left";
      ctx.fillText(item.label, legX + 18, 20);
      legX += ctx.measureText(item.label).width + 44;
    });

    // Y grid
    for (let yVal = 0; yVal <= maxY; yVal += 10) {
      const y = pad.top + plotH * (1 - yVal / maxY);
      ctx.strokeStyle = colors.grid;
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(W - pad.right, y);
      ctx.stroke();

      ctx.fillStyle = colors.text;
      ctx.textAlign = "right";
      ctx.fillText(yVal + "%", pad.left - 10, y);
    }

    const groupW = plotW / rows.length;
    const barW = Math.min(22, (groupW - 34) / 5);
    const gap = 3;

    rows.forEach((row, idx) => {
      const gx = pad.left + idx * groupW + groupW / 2;
      const startX = gx - (barW * 5 + gap * 4) / 2;

      keys.forEach((item, kIdx) => {
        const val = row[item.k];
        const bx = startX + kIdx * (barW + gap);
        const bh = (val / maxY) * plotH;
        const by = pad.top + plotH - bh;

        ctx.fillStyle = item.c;
        ctx.beginPath();
        ctx.roundRect(bx, by, barW, bh, [3, 3, 0, 0]);
        ctx.fill();
      });

      ctx.fillStyle = colors.text;
      ctx.font = "700 12px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText(row.name, gx, pad.top + plotH + 12);
    });
  }

  window.KSSM_CHARTS = {
    renderAll() {
      drawOverviewChart();
      drawAlphaChart();
      drawCorruptionChart();
    }
  };
})();