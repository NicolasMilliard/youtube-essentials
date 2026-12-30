---
name: sdd
description: Guide a software change from acceptance criteria through verified delivery when the user explicitly requests SDD.
disable-model-invocation: true
---

# Spec-driven development

Start only on explicit user invocation (`$sdd` in Codex, `/sdd` in Claude Code). If no task is supplied, ask what the user wants to accomplish.

Work autonomously within the user's scope, repository conventions and available permissions. Consider all eight stages, scaling effort to risk. Honor any requested stopping point.

## Decide what to read

Use [classification](references/classification.md) at Intake and reassess when significant facts change. Follow the current classification and reuse guidance already in context.

- **Quick** — Use the summaries below unless complexity, risk or uncertainty warrants detail.
- **Standard and Advanced** — Read the current stage's reference once classified and each subsequent reference on entering that stage.

Consult [human validation](references/human-validation.md) for approval decisions, [transitions](references/transitions.md) when evidence challenges prior work and [knowledge management](references/knowledge-management.md) when deciding whether to save working context or durable knowledge.

## Lifecycle

Track stages in context by default, using native task tools where supported. Start at `pending`, use `in_progress` during work and mark `completed` only when the outcome holds. Justify `not_applicable`. Reset only invalidated stages to `pending` and resume at the earliest one.

1. [Intake](references/intake.md) — Identify the goal, scope, risks and provisional classification.
2. [Specification](references/specification.md) — Establish acceptance criteria and boundaries. Treat complete, clear user requirements as approved. Obtain approval for additions, changes or material clarifications.
3. [Discovery](references/discovery.md) — Stay read-only. Trace affected code, dependencies, conventions and checks.
4. [Planning](references/planning.md) — Stay read-only. Choose an approach, order changes, map checks to criteria and obtain required approvals.
5. [Implementation](references/implementation.md) — Make and test scoped changes. Preserve user work. Obtain approval before significant deviations or actions that introduce significant risk.
6. [Verification](references/verification.md) — Run applicable static and behavioral checks across direct and indirect impacts. Assess each criterion against evidence. Fix introduced failures within scope. Obtain explicit human acknowledgment for unresolved regressions. Report all gaps, including unavailable optional checks. Unsatisfied mandatory checks block completion.
7. [Review](references/review.md) — Always self-review. Seek independent review by default for Advanced work and whenever risk warrants it. Await findings, resolve defects and reverify. Disclose unavailable review and proceed unless explicitly required.
8. [Delivery](references/delivery.md) — Confirm approvals, checks and review cover the final changes. Follow the delivery reference to publish only task changes when authorized and supported. Otherwise deliver locally. Report evidence, limitations and risks. Request explicit final acceptance. Never infer permission to merge or deploy.
