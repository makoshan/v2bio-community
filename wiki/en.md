---
title: "v2bio · Bioelectric Human Interface Hub (EN)"
description: "English portal for the bilingual Bioelectric Human Interface community: controlled glossary, low-noise sEMG PCB design, dry electrodes, and weekly digests."
created: 2026-11-29
modified: 2026-11-29
status: in progress
confidence: highly likely
importance: 8
css-extension: dropcaps-kanzlei
...

<div class="abstract">
> **v2bio** bridges two previously disconnected worlds in **Bioelectric Human-Computer Interaction (HCI)**: global research on neuromotor foundation models (`emg2qwerty`, `emg2pose`, cross-donning decoding) and rapid, low-cost hardware iteration in the Shenzhen PCB/FPC supply chain.
>
> Inspired by Stewart Brand's *Whole Earth Catalog* ("Access to tools"), *Lobste.rs*, and early *EthFans* crowdsourced scholarship, every core specification here is maintained bilingually in Git with hover-preview annotations, margin sidenotes, and bench-verification gates.
</div>

# Core Engineering Specifications {#en-specs}

[Classic papers on surface EMG: 14 bilingual reading guides](/biohci/semg-classic-papers/)

1. **[Cross-Donning Generalization (Wiki-Tag & Linked Notebooks)](/biohci/cross-donning/)**: Compare same-session, refit and held-out-user tests, and find published studies and related forum posts.
2. **[Sequence #1: Wrist sEMG Field Manual (Book-in-Progress)](/sequences/wrist-semg-manual/)**: A reading sequence on electrode placement, wristband refitting and cross-session tests.
3. **[Sequence #2: Awesome EMG Library (54 Verified Entries)](/en/sequences/awesome-emg/)**: Primary-source reading guides, license audits, open hardware boards, software toolkits, and datasets with direct links to 14 bilingual forum threads.
4. **[Controlled Bilingual Glossary (EN⇄ZH)](/biohci/glossary/)**: Standardized terminology across analog front-ends (RLD, CMRR, input-referred noise), dry-electrode impedance, and honest machine-learning splits^[Keep overlapping windows from the same trial together when evaluating a model on unseen trials.].
5. **[Multi-Channel sEMG AFE & Dry Electrodes](/biohci/afe-and-electrodes/)**: Practical layout rules that pass DRC=0 yet ruin noise floors—decoupling capacitor pin proximity, shared 2.048 MHz clocking for dual ADS1298 chips, and 100 kΩ–392 kΩ protection networks.
6. **[Whole Earth BioHCI Tool Catalog](/biohci/catalog/)**: Side-by-side comparison of BioGAP-Ultra, OpenBCI, Upside Down Labs BioAmp, JLCPCB 6-layer rapid prototyping, and open wrist sEMG datasets with real street prices and caveats.

# Bilingual Weekly & Forum {#en-community}

- [Community source guide and EN → ZH translation queue](/biohci/community-sources/)

- **[BioHCI Weekly #001 (2026-11-29)](/weekly/flexemg/)**: Read figure 6b of the Berkeley FlexEMG study and compare using the original decoder with recalibrating it after a refit.
- **[Live Discussion Stream & Invite Tree](/?lang=en)**: Join peer-reviewed threads tagged by `[semg]`, `[pcb]`, `[model]`, and `[hci]`, or pass the 1-question electrical isolation gate to enter our WeChat & Discord builder channels.
- **[中文总览入口 (Chinese Index)](/index/)**: Switch back to the Chinese three-column portal.
