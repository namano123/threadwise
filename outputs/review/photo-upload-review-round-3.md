# Independent Review · Photo Upload Flow · Round 3

**Round-two finding — RESOLVED**

The narrow-screen rules in public-site/photo-upload.css set the photo instructions, preview caption and removal control, status/error copy, OCR disclosure and recognized text, confirmation guidance, and secondary photo/confirmation buttons to 14px at viewport widths up to 540px. The buttons retain 44px minimum height. The caption can wrap, the filename allows arbitrary wrapping, and the confirmation panel stacks its content, so the larger type has a layout path on narrow screens. The mobile legibility finding is resolved.

## Brief recheck

- **Image privacy:** The selected file is previewed with a page-local object URL and passed to the in-browser OCR worker. Removal and page exit revoke the URL; no application upload or persistence path is present. OCR engine assets are fetched from the disclosed third-party CDN, while the image remains local.
- **Confirmation gate:** Candidate extraction sets the state to needs-confirmation, which disables analysis. The visitor must confirm a valid composition; later edits restore the gate.
- **Manual fallback:** Unreadable/no-match OCR and engine failure provide manual-entry instructions. The composition field remains available, and unreadable results switch to the paste tab.

**Verdict: ACCEPT.** The prior mobile legibility finding is **RESOLVED**. No further review findings.

