/**
 * Complete K-SSM Benchmark Evaluation Data
 * Matches all 6 evaluated datasets (529 test writers, 21,160 balanced verification pairs).
 */
window.KSSM_DATA = {
  datasets: [
    {
      name: "BHSig260-Bengali",
      shortName: "BHSig-B",
      script: "Bengali",
      protocol: "100% Zero-Shot",
      writers: 100,
      pairs: 4000,
      cleanGlobalEER: 18.80,
      ovlpGlobalEER: 21.60,
      deltaGlobalEER: 2.80,
      cleanUserEER: 14.50,
      cleanUserStd: 12.58,
      ovlpUserEER: 17.25,
      ovlpUserStd: 12.72,
      cleanAUC: 89.63,
      ovlpAUC: 86.99,
      highlight: true
    },
    {
      name: "BHSig260-Hindi",
      shortName: "BHSig-H",
      script: "Devanagari",
      protocol: "100% Zero-Shot",
      writers: 159,
      pairs: 6360,
      cleanGlobalEER: 21.48,
      ovlpGlobalEER: 23.14,
      deltaGlobalEER: 1.67,
      cleanUserEER: 17.92,
      cleanUserStd: 12.85,
      ovlpUserEER: 20.28,
      ovlpUserStd: 13.06,
      cleanAUC: 86.45,
      ovlpAUC: 84.29,
      highlight: false
    },
    {
      name: "CEDAR-Test",
      shortName: "CEDAR",
      script: "Western Latin",
      protocol: "Holdout Writers",
      writers: 11,
      pairs: 440,
      cleanGlobalEER: 22.27,
      ovlpGlobalEER: 23.64,
      deltaGlobalEER: 1.36,
      cleanUserEER: 16.36,
      cleanUserStd: 13.16,
      ovlpUserEER: 20.00,
      ovlpUserStd: 11.08,
      cleanAUC: 85.31,
      ovlpAUC: 82.40,
      highlight: false
    },
    {
      name: "SOHI",
      shortName: "SOHI",
      script: "Assamese / Indic",
      protocol: "100% Zero-Shot",
      writers: 123,
      pairs: 4920,
      cleanGlobalEER: 26.75,
      ovlpGlobalEER: 29.31,
      deltaGlobalEER: 2.56,
      cleanUserEER: 19.59,
      cleanUserStd: 13.59,
      ovlpUserEER: 24.02,
      ovlpUserStd: 12.97,
      cleanAUC: 80.46,
      ovlpAUC: 77.29,
      highlight: false
    },
    {
      name: "SigComp2011",
      shortName: "SigComp11",
      script: "Forensic Cross-Domain",
      protocol: "100% Zero-Shot",
      writers: 21,
      pairs: 840,
      cleanGlobalEER: 29.52,
      ovlpGlobalEER: 30.71,
      deltaGlobalEER: 1.19,
      cleanUserEER: 23.81,
      cleanUserStd: 14.05,
      ovlpUserEER: 24.29,
      ovlpUserStd: 13.83,
      cleanAUC: 78.03,
      ovlpAUC: 78.06,
      highlight: false
    },
    {
      name: "UTSig",
      shortName: "UTSig",
      script: "Perso-Arabic (RTL)",
      protocol: "100% Zero-Shot",
      writers: 115,
      pairs: 4600,
      cleanGlobalEER: 33.22,
      ovlpGlobalEER: 33.39,
      deltaGlobalEER: 0.17,
      cleanUserEER: 31.30,
      cleanUserStd: 11.78,
      ovlpUserEER: 31.78,
      ovlpUserStd: 12.07,
      cleanAUC: 73.26,
      ovlpAUC: 73.10,
      highlight: false
    }
  ],

  macroAverage: {
    name: "6-Dataset Macro-Average",
    script: "All 6 Benchmarks",
    protocol: "Unified Zero-Shot Suite",
    writers: 529,
    pairs: 21160,
    cleanGlobalEER: 25.34,
    ovlpGlobalEER: 26.97,
    deltaGlobalEER: 1.63,
    cleanUserEER: 20.58,
    ovlpUserEER: 22.94,
    cleanAUC: 82.19,
    ovlpAUC: 80.36
  },

  alphaSweep: {
    alphas: [0.0, 0.25, 0.5, 0.75, 1.0],
    series: [
      { name: "BHSig260-Bengali", color: "#2563eb", eer: [17.33, 17.67, 17.50, 19.67, 22.83] },
      { name: "CEDAR-Test",       color: "#0f766e", eer: [22.27, 21.82, 24.09, 25.00, 25.45] },
      { name: "BHSig260-Hindi",   color: "#7c3aed", eer: [23.33, 24.67, 24.83, 24.33, 26.33] },
      { name: "SOHI",             color: "#ea580c", eer: [23.67, 24.33, 24.17, 26.50, 28.50] },
      { name: "SigComp2011",      color: "#d97706", eer: [29.52, 30.95, 31.19, 30.71, 31.67] },
      { name: "UTSig (Persian)",  color: "#64748b", eer: [34.17, 34.33, 34.50, 34.83, 34.67] }
    ]
  },

  corruptionBreakdown: [
    { name: "BHSig260-Bengali", clean: 17.33, grid: 22.17, text: 18.33, stamp: 18.00, full: 21.00 },
    { name: "CEDAR-Test",       clean: 22.27, grid: 27.73, text: 24.09, stamp: 24.09, full: 26.36 },
    { name: "BHSig260-Hindi",   clean: 23.33, grid: 23.33, text: 24.33, stamp: 25.33, full: 24.33 },
    { name: "SOHI",             clean: 23.67, grid: 24.50, text: 23.67, stamp: 26.17, full: 26.67 },
    { name: "SigComp2011",      clean: 29.52, grid: 30.71, text: 31.19, stamp: 30.71, full: 32.14 },
    { name: "UTSig (Persian)",  clean: 34.17, grid: 33.67, text: 34.33, stamp: 33.50, full: 34.67 }
  ],

  sotaRecords: [
    // Unsegmented Overlap Prior SOTA Collapses
    { method: "SigNet (Dey et al., PR 2017)", transfer: "Unsegmented Document Overlap", overlap: "Yes", eer: "54.20", accAuc: "45.80 / --", behavior: "Collapses (+49.57% ΔEER; Needs U-Net)", category: "overlap", ours: false },
    { method: "IDN (Wei et al., CVPR 2019)", transfer: "Unsegmented Document Overlap", overlap: "Yes", eer: "52.80", accAuc: "47.20 / --", behavior: "Collapses (+49.18% ΔEER; Needs U-Net)", category: "overlap", ours: false },
    { method: "SURDS (Chattopadhyay et al., ICPR 2022)", transfer: "Unsegmented Document Overlap", overlap: "Yes", eer: "51.00", accAuc: "49.00 / --", behavior: "Collapses (+40.50% ΔEER; Needs Binarization)", category: "overlap", ours: false },
    { method: "CaC (Lu et al., IEEE TIFS 2023)", transfer: "Unsegmented Document Overlap", overlap: "Yes", eer: "48.60", accAuc: "51.40 / --", behavior: "Collapses (+44.64% ΔEER; Needs Mask)", category: "overlap", ours: false },
    { method: "DetailSemNet (Shih et al., ECCV 2024)", transfer: "Unsegmented Document Overlap", overlap: "Yes", eer: "45.10", accAuc: "54.90 / --", behavior: "Collapses (+43.03% ΔEER; Needs Mask)", category: "overlap", ours: false },
    { method: "Two-Stage U-Net + Backbone Baseline", transfer: "CEDAR → BHSig260 (Overlap)", overlap: "Yes", eer: "34.80", accAuc: "65.20 / 71.15", behavior: "Erases Intersections (+11.20% ΔEER)", category: "overlap", ours: false },

    // Clean Western -> Indic Zero-Shot Baselines
    { method: "IDN (Wei et al., CVPR 2019)", transfer: "CEDAR → BHSig-Bengali", overlap: "No", eer: "49.99", accAuc: "50.01 / --", behavior: "Collapses under Overlap (52.80%)", category: "western-indic", ours: false },
    { method: "IDN (Wei et al., CVPR 2019)", transfer: "CEDAR → BHSig-Hindi", overlap: "No", eer: "49.64", accAuc: "50.36 / --", behavior: "Collapses under Overlap (52.80%)", category: "western-indic", ours: false },
    { method: "SigNet (Dey et al., PR 2017)", transfer: "CEDAR → BHSig-Hindi", overlap: "No", eer: "44.39", accAuc: "55.61 / --", behavior: "Collapses under Overlap (54.20%)", category: "western-indic", ours: false },
    { method: "CaC (Lu et al., IEEE TIFS 2023)", transfer: "CEDAR → BHSig-Hindi", overlap: "No", eer: "39.08", accAuc: "60.92 / --", behavior: "Collapses under Overlap (48.60%)", category: "western-indic", ours: false },
    { method: "CaC (Lu et al., IEEE TIFS 2023)", transfer: "CEDAR → BHSig-Bengali", overlap: "No", eer: "38.07", accAuc: "61.93 / --", behavior: "Collapses under Overlap (48.60%)", category: "western-indic", ours: false },
    { method: "SigNet (Dey et al., PR 2017)", transfer: "CEDAR → BHSig-Bengali", overlap: "No", eer: "35.85", accAuc: "64.15 / --", behavior: "Collapses under Overlap (54.20%)", category: "western-indic", ours: false },
    { method: "SURDS (Setup-2a, ICPR 2022)", transfer: "BHSig-Hindi → BHSig-Bengali", overlap: "No", eer: "32.98", accAuc: "67.01 / --", behavior: "Collapses under Overlap (51.00%)", category: "all", ours: false },
    { method: "SURDS (Cross-Domain, ICPR 2022)", transfer: "BHSig-Bengali → SigComp2011", overlap: "No", eer: "31.40", accAuc: "68.60 / --", behavior: "Collapses under Overlap (51.00%)", category: "all", ours: false },
    { method: "SigGCN (Ren et al., IJCNN 2023)", transfer: "Cross-Script → BHSig-Hindi", overlap: "No", eer: "22.13", accAuc: "77.87 / --", behavior: "Requires Stroke Graph Extraction", category: "western-indic", ours: false },
    { method: "SigGCN (Ren et al., IJCNN 2023)", transfer: "Cross-Script → BHSig-Bengali", overlap: "No", eer: "19.95", accAuc: "80.05 / --", behavior: "Requires Stroke Graph Extraction", category: "western-indic", ours: false },
    { method: "DetailSemNet (Shih et al., ECCV 2024)", transfer: "CEDAR → BHSig-Hindi", overlap: "No", eer: "16.35", accAuc: "83.65 / --", behavior: "Collapses without Attention Mask (45.10%)", category: "western-indic", ours: false },

    // K-SSM (Ours) Across Regimes
    { method: "K-SSM (Ours — Overlap EER_glob)", transfer: "CEDAR → UTSig-Persian (115w)", overlap: "Yes (Stamps+Text+Grid)", eer: "33.39", accAuc: "66.59 / 73.10", behavior: "Resilient: +0.17% ΔEER (No Seg.)", category: "overlap", ours: true },
    { method: "K-SSM (Ours — Overlap EER_glob)", transfer: "CEDAR → SigComp2011 (21w)", overlap: "Yes (Stamps+Text+Grid)", eer: "30.71", accAuc: "69.40 / 78.06", behavior: "Resilient: +1.19% ΔEER (No Seg.)", category: "overlap", ours: true },
    { method: "K-SSM (Ours — Overlap EER_glob)", transfer: "CEDAR → SOHI Assamese (123w)", overlap: "Yes (Stamps+Text+Grid)", eer: "29.31", accAuc: "70.71 / 77.29", behavior: "Resilient: +2.56% ΔEER (No Seg.)", category: "overlap", ours: true },
    { method: "K-SSM (Ours — 6-DS Macro EER_glob)", transfer: "CEDAR → 6 Benchmarks (529w, 21,160p)", overlap: "Yes (Stamps+Text+Grid)", eer: "26.97", accAuc: "73.06 / 80.36", behavior: "Resilient: +1.63% Mean ΔEER (No Seg.)", category: "overlap", ours: true },
    { method: "K-SSM (Ours — Clean EER_user)", transfer: "CEDAR → SigComp2011 (21w)", overlap: "No", eer: "23.81 ± 14.05", accAuc: "76.19 / 78.03", behavior: "Resilient: 24.29% Overlap (+0.48%)", category: "western-indic", ours: true },
    { method: "K-SSM (Ours — Overlap EER_glob)", transfer: "CEDAR → BHSig-Hindi (159w)", overlap: "Yes (Stamps+Text+Grid)", eer: "23.14", accAuc: "76.86 / 84.29", behavior: "Resilient: +1.67% ΔEER (No Seg.)", category: "overlap", ours: true },
    { method: "K-SSM (Ours — 6-DS Macro EER_user)", transfer: "CEDAR → 6 Benchmarks (529w, 21,160p)", overlap: "Yes (Stamps+Text+Grid)", eer: "22.94", accAuc: "77.06 / 80.36", behavior: "Resilient: +2.36% ΔEER (No Seg.)", category: "overlap", ours: true },
    { method: "K-SSM (Ours — Overlap EER_glob)", transfer: "CEDAR → BHSig-Bengali (100w)", overlap: "Yes (Stamps+Text+Grid)", eer: "21.60", accAuc: "78.42 / 86.99", behavior: "Resilient: +2.80% ΔEER (No Seg.)", category: "overlap", ours: true },
    { method: "K-SSM (Ours — Overlap EER_user)", transfer: "CEDAR → BHSig-Hindi (159w)", overlap: "Yes (Stamps+Text+Grid)", eer: "20.28 ± 13.06", accAuc: "79.72 / 84.29", behavior: "Resilient: +2.36% ΔEER (No Seg.)", category: "overlap", ours: true },
    { method: "K-SSM (Ours — Clean EER_user)", transfer: "CEDAR → SOHI Assamese (123w)", overlap: "No", eer: "19.59 ± 13.59", accAuc: "80.41 / 80.46", behavior: "Resilient: 24.02% Overlap (No Seg.)", category: "western-indic", ours: true },
    { method: "K-SSM (Ours — Clean EER_user)", transfer: "CEDAR → BHSig-Hindi (159w)", overlap: "No", eer: "17.92 ± 12.85", accAuc: "82.08 / 86.45", behavior: "Resilient: 20.28% Overlap (+2.36%)", category: "western-indic", ours: true },
    { method: "K-SSM (Ours — Overlap EER_user)", transfer: "CEDAR → BHSig-Bengali (100w)", overlap: "Yes (Stamps+Text+Grid)", eer: "17.25 ± 12.72", accAuc: "82.75 / 86.99", behavior: "Best Unsegmented Overlap (+2.75%)", category: "overlap", ours: true, best: true },
    { method: "K-SSM (Ours — Clean EER_user)", transfer: "CEDAR → BHSig-Bengali (100w)", overlap: "No", eer: "14.50 ± 12.58", accAuc: "85.50 / 89.63", behavior: "Resilient: 17.25% Overlap (+2.75%)", category: "western-indic", ours: true, best: true }
  ],

  ablation: [
    { variant: "1. Two-Stage Baseline (U-Net Seg. + Backbone)", indicEER: "34.80% / 31.45%", indicDelta: "+11.20%", allEER: "38.45% / 34.90%", allDelta: "+10.85%", allAUC: "68.40%", best: false },
    { variant: "2. w/o Δ_t Impulse Gate (λ_mom = 0)", indicEER: "30.49% / 26.80%", indicDelta: "+8.90%", allEER: "34.12% / 30.15%", allDelta: "+8.24%", allAUC: "73.10%", best: false },
    { variant: "3. w/o Native 300-DPI Width & FS Anchor z_anchor", indicEER: "28.30% / 24.95%", indicDelta: "+3.15%", allEER: "32.15% / 28.40%", allDelta: "+2.48%", allAUC: "75.20%", best: false },
    { variant: "4. VMamba 4-Way Raster Scan (w/o Geodesic Routing)", indicEER: "27.02% / 23.10%", indicDelta: "+4.85%", allEER: "31.08% / 26.85%", allDelta: "+4.12%", allAUC: "76.85%", best: false },
    { variant: "5. w/o Orthogonal + GRL Script Disentanglement", indicEER: "26.27% / 22.40%", indicDelta: "+3.45%", allEER: "30.40% / 26.15%", allDelta: "+2.95%", allAUC: "77.50%", best: false },
    { variant: "6. Full K-SSM (Proposed)", indicEER: "22.37% / 18.77%", indicDelta: "+2.23%", allEER: "26.97% / 22.94%", allDelta: "+1.63%", allAUC: "80.36%", best: true }
  ]
};