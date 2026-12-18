---
title: "TI ADS1298: Reading the 8-Channel Biopotential AFE Datasheet"
description: "Awesome EMG Library (Textbooks, Standards & Engineering Docs): primary-source verification, license boundary, and engineering notes for TI ADS1298: Reading the 8-Channel Biopotential AFE Datasheet."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/libemg-docs/"
next: "/en/biohci/emg-library/ti-ads1299/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Textbooks, Standards & Engineering Docs · Entry 52 of 54 · [中文版 →](/biohci/emg-library/ti-ads1298/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | ADS1298 data sheet, product information and support — TI.com |
| **Authors / Maintainer** | Official maintainer (see primary source link) |
| **Venue / Repository Status** | Official documentation / portal (HTTP 200 · ADS1298 data sheet, product information and support — TI.com) |
| **Primary Source Link** | [https://www.ti.com/product/ADS1298](https://www.ti.com/product/ADS1298) |
| **Code & Data Links** | Official product & datasheet portal: [TI ADS1298](https://www.ti.com/product/ADS1298); companion PCB layout rules in [Multi-Channel sEMG AFE & Dry Electrodes](/biohci/afe-and-electrodes/). |
| **License & Reuse Boundary** | Texas Instruments product page returns HTTP 200 (`ADS1298 data sheet, product information and support — TI.com`). Datasheets are copyrighted by TI; this entry provides independent engineering notes only. |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | No dedicated forum guide yet (see [Classic Papers on Surface EMG](/biohci/semg-classic-papers/)) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- A mainstay 8-channel simultaneous 24-bit ΔΣ AFE for wearable sEMG and ECG: **250 SPS – 32 kSPS**, PGA gains **1–12**, typical input-referred noise **4 µVpp** (150 Hz BW, G=6), CMRR around **-115 dB**, and **~0.75 mW/channel**.
- Compared with the EEG-focused ADS1299, ADS1298's much lower per-channel power and high sample-rate ceiling make it well suited for battery-powered 8- and dual-chip 16-channel wristbands.
- Three non-negotiable PCB checks when reading the datasheet: share a single 2.048 MHz master clock and `START` pin across dual chips, place `VCAP1`/`AVDD`/`VREFP` decoupling caps on the same copper side next to pins, and place series current-limiting resistors plus low-leakage ESD protection on every patient-facing line.

> **Electrical safety rule**: Never connect electrodes worn on a human subject to an unisolated mains-powered host, debugger, or charger. Use battery-powered wireless operation or verified isolation and patient-side current limiting (see [Electrical Safety Gate](/wiki-about/#safety-gate)).

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: TI product page (HTTP 200) and headline datasheet specs verified; consult the latest official TI PDF datasheet for full noise tables across operating modes, supplies, and temperatures.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/ti-ads1298/)
- [TI ADS1299: Engineering Boundaries of an Ultra-Low-Noise AFE](/en/biohci/emg-library/ti-ads1299/)
- [Multi-Channel sEMG AFE & Dry Electrodes Guide](/biohci/afe-and-electrodes/)
- [BioGAP-Ultra: Modular 16-Channel Wearable Bio-Signal Platform](/en/biohci/emg-library/biogap-ultra/)
- [Whole Earth Bioelectric HCI Catalog](/biohci/catalog/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)
