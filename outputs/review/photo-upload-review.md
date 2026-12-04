# Independent Review · Photo Upload Flow

**Verdict: REVISION_REQUIRED**

The implementation provides the requested static browser flow: photo selection/capture, preview and removal, in-browser OCR candidate extraction, explicit confirmation, and manual fallback. No backend or API key was added. Address the mobile text legibility issue below before accepting the feature.

## Findings

### Low — Increase the legibility of photo-flow instructions and controls

**Locations:** public-site/photo-upload.css, .photo-intro (line 1), .photo-preview-wrap figcaption and .text-button (line 1), .photo-status (line 1), .ocr-text-details and its pre (line 1), and .photo-confirmation p (line 1).

The new flow uses font sizes around 9–10.5px for instructions, status/error messages, filename/removal control, OCR text, and confirmation guidance. The mobile media query increases touch-target height, but does not increase this supporting text. These messages explain privacy, OCR errors, and the need to verify extracted percentages, so they need to remain comfortably readable at narrow viewport sizes. Increase the text sizes and check wrapping in the preview caption and confirmation layout on mobile.

## Flow and requirement review

- **Selection, camera, preview, replacement, removal:** Separate image and camera inputs are triggered by labeled buttons; camera capture is offered through capture="environment" with ordinary photo selection as fallback. The chosen file is previewed, a subsequent valid selection replaces it, and Remove revokes the preview URL and clears unconfirmed OCR content. A 12 MB size limit and non-image check have manual-entry messages.
- **Image privacy:** The image is passed to the browser OCR worker and represented for preview with an object URL. The implementation does not submit it to an application endpoint or persist it; object URLs and active workers are cleaned up on removal/page exit. The page discloses that OCR needs a network connection to load its engine. The Tesseract library and language data are fetched from jsDelivr, but the selected image itself is not sent to that CDN.
- **OCR and confirmation gate:** Candidate fiber/percentage pairs populate the composition field and leave analysis disabled in needs-confirmation until the visitor confirms. Invalid or empty entries cannot be confirmed. Editing after confirmation restores the confirmation prompt and disables analysis again.
- **Unreadable text and engine failures:** No recognized text or no matching fiber/percentage pair produces a clear message and manual-entry route. OCR engine download/startup failures also explain the network limitation and preserve manual entry. The manual composition field remains part of the page throughout.
- **Keyboard and screen reader:** Input-method buttons expose pressed state; file inputs have accessible names and are invoked by visible buttons. OCR progress/results use a polite live status, the preview has alternative text, and OCR text is available in a disclosure. Focus returns to the photo chooser after removal, and invalid confirmation focuses the composition field. I found no keyboard trap.
- **Static/no-key/no-backend:** The feature is client-side and uses no service endpoint, sign-in, or API key. OCR depends on fetching Tesseract and its language data from a third-party CDN; offline use or CDN blocking falls back to manual entry. Camera capture support varies by browser/device, with photo selection available as fallback.

## Final verdict

**REVISION_REQUIRED** — improve the legibility of the photo-flow text and controls at desktop and narrow-screen sizes, then return for review.
