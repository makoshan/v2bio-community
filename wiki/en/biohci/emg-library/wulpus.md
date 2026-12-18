---
title: "WULPUS: Wearable Ultra-Low-Power Ultrasound for Muscle Sensing"
description: "Awesome EMG Library (Open-Source Acquisition Hardware): primary-source verification, license boundary, and engineering notes for WULPUS: Wearable Ultra-Low-Power Ultrasound for Muscle Sensing."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/silentwear/"
next: "/en/biohci/emg-library/libemg/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Open-Source Acquisition Hardware · Entry 32 of 54 · [中文版 →](/biohci/emg-library/wulpus/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | pulp-bio/wulpus |
| **Authors / Maintainer** | pulp-bio |
| **Venue / Repository Status** | GitHub `pulp-bio/wulpus` · Active public repository |
| **Primary Source Link** | [https://github.com/pulp-bio/wulpus](https://github.com/pulp-bio/wulpus) |
| **Code & Data Links** | Official repo: [pulp-bio/wulpus](https://github.com/pulp-bio/wulpus) (HTTP 200, active; includes high-voltage ultrasound pulser/MUX hardware and host software). |
| **License & Reuse Boundary** | No top-level `LICENSE` file (GitHub badge shows none), but `README.md` explicitly splits licenses by subdirectory: `sw/LICENSE` is **Apache-2.0**, `hw/LICENSE` is **Solderpad v0.51 (SHL-0.51)**, and `docs/images/LICENSE` is **CC BY 4.0**. |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | No dedicated forum guide yet (see [Classic Papers on Surface EMG](/biohci/semg-classic-papers/)) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- Open-source wearable ultra-low-power ultrasound (sonomyography) platform from ETH Zürich PULP-Bio that senses deep muscle deformation as a complement to surface EMG.
- Provides direct mechanical depth information where surface EMG struggles with subcutaneous attenuation and deep-muscle crosstalk, making it a reference point for EMG + ultrasound fusion.
- Higher hardware and safety barrier than passive sEMG AFEs: includes high-voltage ultrasound excitation circuitry and acoustic coupling needs, requiring strict electrical isolation and safety verification before human testing.

> **Electrical safety rule**: Never connect electrodes worn on a human subject to an unisolated mains-powered host, debugger, or charger. Use battery-powered wireless operation or verified isolation and patient-side current limiting (see [Electrical Safety Gate](/wiki-about/#safety-gate)).

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: Repository status and subdirectory license declarations in `README.md` verified; third-party subcomponent headers and high-voltage board fabrication were not independently audited.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/wulpus/)
- [BioGAP-Ultra: Modular 16-Channel Wearable Bio-Signal Platform](/en/biohci/emg-library/biogap-ultra/)
- [5-Gate sEMG Reading & Open-Source Roadmap](/biohci/emg-canon/)
- [Whole Earth Bioelectric HCI Catalog](/biohci/catalog/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)
