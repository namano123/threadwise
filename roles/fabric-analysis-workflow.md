# Threadwise fabric-analysis workflow

The Coordinator is the only agent the company owner talks to. The Coordinator turns each request into task files, dispatches four specialists, and assembles the result. A separate Reviewer performs the quality check. The owner approves the final result.

Four specialist roles work from independent task files:

1. **t1 Textile Scientist** analyzes composition and construction and writes `outputs/specialists/01-material-science.md`.
2. **t2 Sustainability & Compliance Auditor** reviews sourcing, shedding, end of life, and claims and writes `outputs/specialists/02-sustainability.md`.
3. **t3 Care & Garment Longevity Specialist** develops conservative care advice and a qualified lifespan estimate and writes `outputs/specialists/03-care-guide.md`.
4. **t4 Lead Consumer Editor** reads all three notes, reconciles or flags contradictions, and writes `outputs/drafts/buyer-guide.md`.
5. **Reviewer** checks the specialists' evidence and the draft guide, records findings, and requests at least one revision when any quality bar is missed.
6. **Coordinator** assigns the revision, ensures the reviewer checks it again, and publishes the accepted guide.

No agent copies another agent's work by hand: the Coordinator creates task files that refer to inputs and required output paths, and agents read/write those shared files directly. Task states are `TODO`, `IN_PROGRESS`, `REVIEW`, `REVISION_REQUIRED`, and `DONE`. The editor must not silently erase a disagreement. The owner reviews the evidence gaps and verdict before sharing a buyer guide. The current web demo does not invoke an AI runtime.
