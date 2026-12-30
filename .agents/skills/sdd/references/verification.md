# Verification

Use the repository's own tools and commands. Select checks by impact, including callers, shared contracts and dependent projects.

- Run applicable formatting, lint and type checks at the narrowest scope that covers the change.
- Exercise the changed behavior and relevant regressions. Expand coverage when shared dependencies, uncertainty or risk make a targeted result insufficient.
- Match every applicable acceptance criterion to observed evidence. Distinguish executed tests, manual inspection and unverified assumptions.

Use baseline evidence to distinguish pre-existing issues, regressions and unknown causes without disturbing user work. Fix introduced failures within scope and rerun affected checks. Never weaken tests or bypass controls to get a pass.

Report skipped, unavailable and failed checks with their impact. An unavailable optional check leaves a disclosed gap. A missing or failing mandatory check blocks completion.

If a regression cannot be resolved within scope, explain the blocker and obtain explicit human acknowledgment before closing Verification. Acknowledgment never waives a mandatory check.
