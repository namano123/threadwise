# Independent Review · Photo Upload Flow · Round 2

**Round-one finding — PARTLY RESOLVED**

**Finding checked:** Increase photo-flow text legibility and confirm wrapping at narrow mobile widths. **Locations:** public-site/photo-upload.css, base rules for .photo-intro, .secondary-button, .photo-preview-wrap figcaption, .text-button, .photo-status, .ocr-text-details/pre, and .photo-confirmation p; mobile media query.

The revision raises the previously 9–10.5px supporting text to 12–13px and keeps 44px mobile button heights. Filename wrapping is enabled, and the mobile caption aligns to the top. This is a clear improvement, but the status, OCR disclosure/text, confirmation guidance, and preview caption/removal control still use 12px at narrow widths. That remains small for important instructional and error copy. Increase these text styles further (preferably to at least 14px where space permits) and retain wrapping in the caption and stacked confirmation layout.

## Brief recheck

- **Confirmation:** OCR candidates populate the composition field and set needs-confirmation, which disables analysis. Confirmation validates parsed fibers and percentages; editing a confirmed composition restores the gate. See public-site/app.js, lines 259–264, 286–307.
- **Fallback:** Unreadable text or no fiber/percentage match explains manual entry and exposes the paste tab; OCR engine failure gives an online retry/manual-entry message. Manual composition remains available. See public-site/app.js, lines 265–276 and public-site/index.html, lines 65–67.

**Verdict: REVISION_REQUIRED.** The round-one legibility finding is **PARTLY RESOLVED**. Raise the remaining 12px explanatory/status text for narrow screens and return for review.
