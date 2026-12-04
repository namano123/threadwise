# Threadwise

Threadwise is a front-end prototype for a one-person fabric transparency company. A founder-facing workspace takes a care-label composition, coordinates four specialist perspectives, and turns the findings into a buyer-friendly brief. The Herdr team setup lives in `roles/`, `tasks/`, and `outputs/`; Herdr runs the agents in terminal panes and does not connect to the browser UI.

## Run it

Open `index.html` in a browser. There is no build step or package install.

## What's here

- Responsive workspace dashboard with a sample buyer brief.
- Four defined ThreadLens roles in `roles/`: Textile Scientist, Sustainability & Compliance Auditor, Care & Garment Longevity Specialist, and Lead Consumer Editor.
- A sequential workflow definition in `roles/fabric-analysis-workflow.md` and sample specialist handoffs in `notes/` for the 100% cotton tee.
- Composition entry for common natural, synthetic, and regenerated fibres; garment context; and copyable reports.
- Recent analysis shortcuts and a keyboard shortcut (`⌘K` / `Ctrl+K`) for the composition field.
- A Herdr-ready coordinator, four specialists, and a separate reviewer, with task-file and output handoffs.
- A single-agent baseline prompt and a comparison template for the team demonstration.

## Run the Herdr team

Install and open [Herdr](https://herdr.dev/), and make sure the `herdr` CLI, `codex`, and `claude` commands are available in your terminal. Herdr manages the terminal sessions; it does not provide a model API or invoke agents from the website.

1. Create a Herdr workspace with this repository as its working directory. Use one Herdr pane per role. Start the coordinator in Codex and have the coordinator be the only agent you address directly.
2. The coordinator reads `roles/coordinator.md`, writes the assignment into `tasks/`, and starts the specialist panes using at least two agent tools, for example Codex and Claude Code. Recommended mapping for the demo: coordinator and reviewer use Codex; the four specialists use Claude Code, or distribute the tools as available.
3. Each specialist reads its role file and task file, writes its deliverable to the path specified in the task, and marks the task `DONE`. The coordinator collects the files from `outputs/`; no manual copying between agents is needed.
4. The reviewer checks the draft against all deliverables and the quality bar. If the reviewer requests changes, the coordinator writes a revision task, the responsible agent updates its output, and the reviewer checks it again. Keep both review rounds in `outputs/review/`.
5. The coordinator finalizes the buyer guide in `outputs/final/` and fills in `outputs/comparison.md` by comparing it with the same-request single-agent baseline from `tasks/baseline-prompt.md`.

Start from `tasks/demo-assignment.md` for the example 100% cotton tee. Use Herdr's workspace/pane controls to make the panes, then launch `codex` or `claude` in each pane. For supported agent kinds and CLI automation, see [Herdr's agent docs](https://herdr.dev/tui/docs/agents/) and [automation docs](https://herdr.dev/tui/docs/agent-automation/). Herdr's `agent start` operates in an existing shell pane; it does not create panes itself.

The checked-in cotton notes and buyer guide are examples, not proof that Herdr agents completed the workflow. For a valid demonstration, run the assignment through Herdr and preserve the task status, outputs, review revision, baseline, and comparison.

## Prototype boundary

The web demo's interactive report is local and rule based in `app.js`. The markdown role briefs and cotton sample reports define the actual specialist workflow, but the browser does not invoke live agents. No image recognition, external brand research, lifecycle database, or AI service is connected. The interface calls out this boundary.

The web demo's interactive report is local and rule based in `app.js`. Herdr is a separate development workflow for managing terminal agents, not a runtime integration for the website. A production web service would need its own server-side orchestrator; do not expose agent credentials in the browser. Make uncertain or missing manufacturing details explicit instead of inferring them from fibre percentages.
