<<<<<<< HEAD
# KSSM
Coming Soon!!!
=======
# K-SSM Project Page

Official static academic project page for **K-SSM** (*Coasting Through the Clutter: Zero-Shot Cross-Script Signature Verification via Kinematic-Selective State Spaces*).

## Features
- **Zero-Dependency Static Site:** Runs directly on GitHub Pages or locally without build tools or bundlers.
- **Interactive Beer-Lambert & $\Delta_t$ Coasting Simulator:** Real-time HTML5 Canvas comparison of K-SSM optical unmixing + Frenet-Serret moving frames + $\Delta_t \to 0$ impulse gating vs. destructive two-stage U-Net segmentation across 4 scripts.
- **Interactive 6-Benchmark Charts & Tables:** HiDPI Canvas plots for Clean vs. Overlapped EER, Beer-Lambert $\alpha$-sensitivity sweeps ($\alpha \in [0, 1]$), granular corruption breakdowns, filterable Cross-Script SOTA tables, and the 6-variant Diagnostic Ablation Study.
- **MathJax 3 + Light/Dark Theme:** Complete LaTeX equation rendering and persistent theme toggle.

## Quick Setup & GitHub Pages Deployment

1. Copy your paper figures into `static/images/`:
   ```bash
   mkdir -p static/images
   cp /path/to/ICCV2025-Author-Kit/figures/teaser.png static/images/teaser.png
   cp /path/to/ICCV2025-Author-Kit/figures/arch.png static/images/arch.png
   touch .nojekyll
>>>>>>> bdaeacf (Initial commit)
