---
title: "SENIAM Portal: Surface EMG Sensor & Placement Guidelines"
description: "Awesome EMG Library (Textbooks, Standards & Engineering Docs): primary-source verification, license boundary, and engineering notes for SENIAM Portal: Surface EMG Sensor & Placement Guidelines."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/merletti-farina-book/"
next: "/en/biohci/emg-library/oskoei-hu-2007/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Textbooks, Standards & Engineering Docs · Entry 48 of 54 · [中文版 →](/biohci/emg-library/seniam/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | Welcome to SENIAM |
| **Authors / Maintainer** | Official maintainer (see primary source link) |
| **Venue / Repository Status** | Official documentation / portal (HTTP 200 · Welcome to SENIAM) |
| **Primary Source Link** | [http://www.seniam.org/](http://www.seniam.org/) |
| **Code & Data Links** | Official portal: [http://www.seniam.org/](http://www.seniam.org/); companion consensus paper at [SENIAM 2000](/en/biohci/emg-library/hermens-2000/) and forum guide [/s/he2000](/s/he2000). |
| **License & Reuse Boundary** | `http://www.seniam.org/` returns HTTP 200 (`Welcome to SENIAM`), whereas **`https://seniam.org/` fails TLS hostname verification (`curl 60`)**. Guidelines are free to follow with standard citation to Hermens et al. (2000); republishing original site graphics requires separate permission. |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | No dedicated forum guide yet (see [Classic Papers on Surface EMG](/biohci/semg-classic-papers/)) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- Official portal of the European SENIAM project providing muscle-by-muscle sensor placement charts, electrode dimension recommendations, and recording procedure guidelines.
- Direct verification surfaced an important access detail: `http://www.seniam.org/` loads cleanly (HTTP 200), while `https://seniam.org/` fails TLS certificate hostname validation.
- While SENIAM focuses on clinical bipolar wet electrodes over isolated muscle bellies, wristband teams should carry over its reproducibility discipline by logging bony landmarks, circumferential channel order, and inter-electrode spacing.

> **Electrical safety rule**: Never connect electrodes worn on a human subject to an unisolated mains-powered host, debugger, or charger. Use battery-powered wireless operation or verified isolation and patient-side current limiting (see [Electrical Safety Gate](/wiki-about/#safety-gate)).

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: HTTP 200 and HTTPS TLS mismatch verified directly; individual legacy subpages were not crawled exhaustively, and no redistribution license for original site graphics is claimed.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/seniam/)
- [SENIAM 2000: Recommendations for sEMG Sensor Placement](/en/biohci/emg-library/hermens-2000/)
- [Existing v2bio forum reading guide (/s/he2000)](/s/he2000)
- [Sequence #1: Wrist sEMG Field Manual](/sequences/wrist-semg-manual/)
- [Whole Earth Bioelectric HCI Catalog](/biohci/catalog/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)
