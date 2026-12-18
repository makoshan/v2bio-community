---
title: "TI ADS1299: Engineering Boundaries of an Ultra-Low-Noise AFE"
description: "Awesome EMG Library (Textbooks, Standards & Engineering Docs): primary-source verification, license boundary, and engineering notes for TI ADS1299: Engineering Boundaries of an Ultra-Low-Noise AFE."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/ti-ads1298/"
next: "/en/biohci/emg-library/openbci-docs/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Textbooks, Standards & Engineering Docs · Entry 53 of 54 · [中文版 →](/biohci/emg-library/ti-ads1299/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | ADS1299 data sheet, product information and support — TI.com |
| **Authors / Maintainer** | Official maintainer (see primary source link) |
| **Venue / Repository Status** | Official documentation / portal (HTTP 200 · ADS1299 data sheet, product information and support — TI.com) |
| **Primary Source Link** | [https://www.ti.com/product/ADS1299](https://www.ti.com/product/ADS1299) |
| **Code & Data Links** | Official product & datasheet portal: [TI ADS1299](https://www.ti.com/product/ADS1299); canonical open-hardware reference at [OpenBCI Cyton](/en/biohci/emg-library/openbci-cyton/). |
| **License & Reuse Boundary** | Texas Instruments product page returns HTTP 200 (`ADS1299 data sheet, product information and support — TI.com`). Datasheets are copyrighted by TI; independent engineering notes only. |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | No dedicated forum guide yet (see [Classic Papers on Surface EMG](/biohci/semg-classic-papers/)) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- Ultra-low-noise 8-channel (plus 4/6-channel variants) 24-bit simultaneous ΔΣ AFE optimized for EEG and evoked potentials: **250 SPS – 16 kSPS**, PGA up to **24**, typical input-referred noise **1.0 µVpp** (70 Hz BW, G=24), and flexible SRB referential routing.
- Before putting an ADS1299 into a wearable wrist band, check the power budget: at **~5 mW/channel** (~6–7x ADS1298) with a ~5 V analog rail, it strains slim battery-powered enclosures.
- Clear trade-off: ideal for EEG/EOG and bench references (like OpenBCI Cyton), whereas for dry-electrode wrist sEMG (tens to hundreds of µV), electrode-skin noise dominates the 1 µVpp vs. 4 µVpp IC floor difference, often favoring ADS1298.

> **Electrical safety rule**: Never connect electrodes worn on a human subject to an unisolated mains-powered host, debugger, or charger. Use battery-powered wireless operation or verified isolation and patient-side current limiting (see [Electrical Safety Gate](/wiki-about/#safety-gate)).

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: TI product page (HTTP 200) and headline datasheet specs verified; verify register maps and rate-dependent noise curves directly in TI's current PDF datasheet.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/ti-ads1299/)
- [TI ADS1298: Reading the 8-Channel Biopotential AFE Datasheet](/en/biohci/emg-library/ti-ads1298/)
- [OpenBCI Cyton: 8/16-Channel Biopotential Reference Board](/en/biohci/emg-library/openbci-cyton/)
- [Multi-Channel sEMG AFE & Dry Electrodes Guide](/biohci/afe-and-electrodes/)
- [Whole Earth Bioelectric HCI Catalog](/biohci/catalog/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)
