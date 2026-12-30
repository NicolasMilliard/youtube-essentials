# Decide what should survive the session

Keep routine plans, stage status and verification results in context. Respect read-only stages and user limits on writes.

## Resuming work

Only when context cannot reliably carry the task forward, use `harness/workspace/` in the target repository. Confirm it is excluded from Git before writing. If exclusion cannot be ensured within permissions, keep the handoff in conversation.

Save only what another session needs to resume, such as approved decisions, unresolved blockers and the next check. Exclude secrets and transcripts. At delivery remove only this task's completed scratch artifacts.

## Reusable knowledge

Identify a concrete future use before documenting anything. Search related documentation and architecture decision records first. Update the best existing source, consolidate overlaps and preserve useful context when superseding obsolete guidance.

If a separate task reference is justified, choose only the files that add value under `harness/tasks/<task>/`.

- `spec.md` for lasting requirements or constraints
- `plan.md` for a reusable technical approach
- `execution.md` for consequential discoveries, deviations or lessons

Skip uncertain additions. Include durable edits in verification and review.
