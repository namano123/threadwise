# t3 task · Care & Garment Longevity

**Status:** DONE
**Owner:** t3 · Care & Garment Longevity Specialist
**Assignment:** For the Threadwise demo, evaluate a plain T-shirt whose only known label fact is `100% cotton`. Write a conservative, shopper-useful care and longevity analysis for the Consumer Editor.
**Role instructions:** `roles/t3-care-longevity.md`
**Source assignment and limits:** `tasks/demo-assignment.md`
**Inputs:** The only product-specific fact provided is `100% cotton`. No care-label directions, brand, cotton type, yarn, knit, finish, weight, dye, construction, use frequency, or test results are available. Do not infer these.
**Required output:** `outputs/specialists/03-care-guide.md`
**Dependencies:** None.

## Required output contents
- Separate label-confirmed information from general cotton-care knowledge, recommendations, and product-specific unknowns.
- Give conservative general care suggestions, clearly labeled as general advice because the garment care label was not provided. Explain which failure mode each suggestion may help reduce.
- Discuss relevant factors that affect longevity, including fabric/construction quality, wear frequency, washing, drying, and repair.
- Provide a qualified lifespan estimate only if reliable evidence supports it; otherwise explain why composition alone cannot support a meaningful product-specific estimate.
- Link reliable sources for factual care claims and include a concise handoff for the Consumer Editor.

## Acceptance criteria
- Follow `roles/t3-care-longevity.md`.
- Do not invent care-label instructions or guarantee durability/lifespan.
- Save the deliverable to the required shared output path, then change this task status to `REVIEW`.
