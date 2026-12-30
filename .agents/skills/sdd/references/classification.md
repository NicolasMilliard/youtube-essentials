# Classify by the highest concern

Assess each dimension qualitatively. A single high rating makes the task **Advanced**. Otherwise any moderate rating makes it **Standard**. Use **Quick** only when all five are low.

| Dimension | Low | Moderate | High |
| --- | --- | --- | --- |
| Complexity | Direct edit | Coordinated changes | Difficult technical problem |
| Impact | Local behavior | Multiple components | Broad or systemic consequences |
| Risk | Minor consequences | Meaningful regression | Critical business, data or security consequences |
| Uncertainty | Known behavior and approach | Some open details | Significant unknowns or assumptions |
| Reversibility | Simple revert | Coordinated rollback | Difficult or irreversible |

Assess impact across all affected components, including consumers whose behavior changes even if their code stays untouched. When in doubt, choose the higher level. A small edit with broad reach may need extensive verification but little planning.

Reclassify when the highest rating changes. Lower it only when evidence resolves the concern. Adapt discovery, planning, checks and review. Explain changes that affect execution or expectations. Reclassification alone needs no approval.
