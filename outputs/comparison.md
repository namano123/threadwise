# Team vs single-agent comparison

**Assignment:** `tasks/demo-assignment.md`
**Baseline:** `outputs/baseline/single-agent.md` — Codex GPT-6, 2026-12-03.
**Baseline context limitation:** It was generated in the coordinator's existing Codex thread after team materials had already been read earlier in the session. The baseline prompt itself did not include those materials, but the run was not context-isolated; treat comparative conclusions as directional, not blind.
**Team guide:** Accepted copy at `outputs/final/buyer-guide.md` (also in `public-site/buyer-guide.md`).
**Review rounds:** `outputs/review/review-round-1.md` and `outputs/review/review-round-2.md` (ACCEPT).

Comparison for the same request:

| Dimension | Single-agent baseline | Herdr team | Evidence / file reference |
|---|---|---|---|
| Coverage and role depth | One guide covers comfort, care, durability, sustainability unknowns, a comparison table, verdict, and contradictions. It has no role-specific work. | Three specialist reports independently cover material science, sustainability/compliance, and care/longevity; t4 synthesized them into the accepted consumer guide. | `outputs/baseline/single-agent.md`; specialist reports; `outputs/final/buyer-guide.md` |
| Evidence and uncertainty handling | Distinguishes the label fact from unknowns and links studies and official guidance. The response was not context-isolated from earlier team materials, which weakens this as a blind comparison. | Carries a wider set of sourced perspectives and explicitly distinguishes product facts from inference. Round one caught unsupported care-label assurance, timing, and care specificity; round two confirmed the fixes. | Baseline §§1–4; both review rounds; final guide §§1–2 |
| Contradictions caught and resolved | Flags absorbency versus wicking, unknown construction, general shrinkage evidence versus this shirt, and end-of-life uncertainty. | Carries these tensions plus washing frequency and price versus durability into the guide; product-specific unknowns remain unresolved as expected. | Baseline “Contradictions and unknowns”; final guide §4 |
| Reviewer changes made | No separate reviewer pass. | Round one requested four revisions; t4 revised the draft; round two checked each finding and accepted the guide. | `outputs/review/review-round-1.md`, `review-round-2.md`; `tasks/active/t4-revision-1.md` |
| Clarity and usefulness to a shopper | Direct conditional verdict with practical checks and reasons to pause; compact and readable. | More comprehensive comparison and shopper guidance while retaining a qualified verdict and explicit unknowns. | Baseline §§1–4; final guide §§1–5 |
| Time/effort or workflow cost | One generation in the coordinator thread; no reliable time log. | Multiple role handoffs, two review rounds, and one revision added coordination effort; no comparable elapsed-time record exists. | `tasks/active/`; no timing benchmark |

## What the team did better
The team produced separate, source-linked perspectives on construction, environmental evidence, and garment care, then carried their open questions into one buyer-facing guide. Round one identified specific overstatements and round two verified their resolution. The single-agent baseline covers the same core sections, so the clearest team advantage in this run is role depth and a documented quality-control loop, not simply broader topic coverage.

## What the team did worse or missed
The team process took more coordination and review steps than the one-generation baseline, but there is no comparable time log. The baseline was produced in the existing coordinator thread after team materials had been read earlier, so it is not a fully blind comparison and may have context contamination.

## Conclusion
This run shows the workflow can make specialist perspectives and review findings traceable, which is useful when a consumer guide needs careful evidence limits. It adds coordination work. The results support a qualitative comparison, but the context limitation and absent timing data prevent a strong claim that the team is faster or better overall.
