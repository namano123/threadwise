# Browser-only photo label input

**Status:** DONE
**Owner:** coordinator
**Scope:** Add a photo input flow to `public-site/` for selecting or taking a fiber-label image, previewing it, extracting text in the browser, and offering extracted fiber percentages for explicit confirmation or editing before analysis.

Requirements: keep manual entry usable; if OCR cannot read a percentage/fiber pair, explain this and provide manual fallback; do not upload or persist the image; no sign-in, backend, or API keys; retain accessible keyboard and screen-reader interaction. Do not publish a production deploy.
