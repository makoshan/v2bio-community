---
title: "SilentWear: Neck sEMG and Silent Speech Wearable Interface"
description: "Awesome EMG Library (Open-Source Acquisition Hardware): primary-source verification, license boundary, and engineering notes for SilentWear: Neck sEMG and Silent Speech Wearable Interface."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/muscle-bioamp-patchy/"
next: "/en/biohci/emg-library/wulpus/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Open-Source Acquisition Hardware · Entry 31 of 54 · [中文版 →](/biohci/emg-library/silentwear/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | pulp-bio/SilentWear |
| **Authors / Maintainer** | pulp-bio |
| **Venue / Repository Status** | GitHub `pulp-bio/SilentWear` · Active public repository |
| **Primary Source Link** | [https://github.com/pulp-bio/SilentWear](https://github.com/pulp-bio/SilentWear) |
| **Code & Data Links** | Official repo: [pulp-bio/SilentWear](https://github.com/pulp-bio/SilentWear) (HTTP 200, active; ETH Zürich PULP-Bio ecosystem). |
| **License & Reuse Boundary** | Root repository licenses verified: `LICENSE` is **Apache-2.0** and `LICENSE.images` is **CC BY 4.0** (permissive with attribution and notice preservation). |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | No dedicated forum guide yet (see [Classic Papers on Surface EMG](/biohci/semg-classic-papers/)) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- An ETH Zürich PULP-Bio wearable neck sEMG project targeting silent speech interfaces using dry textile/conformal electrodes and edge neural inference.
- Illustrates a complementary bioelectric HCI modality for noisy or private settings (such as smart glasses) alongside wrist gesture bands.
- Engineering boundary: neck anatomy, swallowing artifacts, and comfort constraints differ substantially from wrist sEMG, so electrode mechanics and models do not transfer directly.

> **Electrical safety rule**: Never connect electrodes worn on a human subject to an unisolated mains-powered host, debugger, or charger. Use battery-powered wireless operation or verified isolation and patient-side current limiting (see [Electrical Safety Gate](/wiki-about/#safety-gate)).

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: Repository status and root `Apache-2.0` / `CC BY 4.0` licenses verified; no independent textile-collar build or accuracy replication was run.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/silentwear/)
- [BioGAP-Ultra: Modular 16-Channel Wearable Bio-Signal Platform](/en/biohci/emg-library/biogap-ultra/)
- [BIOGUI: Multimodal Biosignal Acquisition & Visualization Suite](/en/biohci/emg-library/biogui/)
- [Whole Earth Bioelectric HCI Catalog](/biohci/catalog/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)
