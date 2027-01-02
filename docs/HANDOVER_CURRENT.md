# Current operational entry point — Plano Diretor 1.0

The authoritative plan is [Plano Diretor 1.0](architecture/MOBILIPRESENTER2D_PLANO_DIRETOR_v1.0.md). Resolve the current Product and Design System refs before acting. The Product v1.0 execution register records evidence by environment; a local test or a historical merge alone does not establish hosted acceptance.

The [v0.9 plan](architecture/MOBILIPRESENTER2D_PLANO_DIRETOR_CONSOLIDADO_v0.9.md) and [commercial amendment](architecture/MOBILIPRESENTER2D_EMENDA_v0.9_MODELO_COMERCIAL_2026-12-27.md) remain historical sources. Preserve their individual evidence and applicability. New scope is recorded as an amendment to 1.0.

Product development is the integration buffer and main is the stable publication line. Review coherent changes and effects before promotion. Design System main remains authoritative; do not create development automatically. Verify effective protections and required checks instead of assuming them.

Before hosted work, consult the team's current build-minute meter and concurrent builds. The operational ceiling is 300 minutes per billing period. If measurement is unavailable, continue locally and defer optional builds. Record the observed duration and readback after a necessary build.

The [workflow inventory](../scripts/inventory-workflows.mjs) records declarations. Its output does not prove runtime permissions or effects. Review write-capable jobs, conditions, scripts and exact run evidence separately. Cleanup requires a pinned, verified preservation plan.

## Historical handover — v0.9

# Current operational entry point — v0.9 plan execution

This entry point is durable guidance, **not a live inventory**. Resolve moving references before dependent actions. Historical handovers are evidence of earlier observations, not current instructions or mutation grants.

## Resolve the current authorities

| Question | Source of authority |
|---|---|
| General execution method (all backlogs; v0.9 amendment) | [Execution protocol](architecture/EXECUTION_PROTOCOL.md) |
| Intended architecture, dependencies and DoD | [Plano Diretor v0.9](architecture/MOBILIPRESENTER2D_PLANO_DIRETOR_CONSOLIDADO_v0.9.md) and its homologated decisions/emendas |
| Design decisions and published tokens | [decisions.json](../decisions.json), applicable export manifests and their exact source pins |
| 125-ID execution knowledge | [Product register on development](https://github.com/EAKerber/MobiliPresenter2D/blob/development/docs/architecture/plan-v0.9-execution-register.json); read the actual current ref and do not interpret the editorial planState as implementation |
| Actual product behavior | Exact source, consumers and contract tests from [main](https://github.com/EAKerber/MobiliPresenter2D/tree/main) and [development](https://github.com/EAKerber/MobiliPresenter2D/tree/development); exact-head Actions and deploy evidence |
| Operational context and candidates | [M2D Operations on Product development](https://github.com/EAKerber/MobiliPresenter2D/tree/development/tools/m2d_ops), using fresh authorized local refs; supplement with live PR/CI/deploy readback |
| Design System hygiene | [BRANCH_HYGIENE_OPERATIONS.md](BRANCH_HYGIENE_OPERATIONS.md), current main workflows, exact authorized manifests and receipts; check [live PRs](https://github.com/EAKerber/MobiliPresenter2D_DesignSystem/pulls) and [branches](https://github.com/EAKerber/MobiliPresenter2D_DesignSystem/branches) |

Product main is the stable publication line; development is its integration buffer. Promote coherent validated families, not a whole-tree merge. Design System main remains its permanent authority; a working branch is not a second authority. Compare implementation and consumers separately from ancestry; do not infer publication, complete DoD or deletion authorization from a successful merge.

## Material reconciliation checkpoint — 2026-11-29 (historical observation)

- Product [#605](https://github.com/EAKerber/MobiliPresenter2D/pull/605) and [#606](https://github.com/EAKerber/MobiliPresenter2D/pull/606) selectively integrated the public header/static-page catalog consumers into main. Exact-head CI and preview status succeeded; production on #606 was not read back. LOC-004 is not closed. The catalog and compiler already exist in both destinations, with matching static placeholder sets; LOC-003 must not be treated as absent.
- The semantic NAV-005/LOC reconciliation is tracked in [Product #607](https://github.com/EAKerber/MobiliPresenter2D/pull/607). The proposed change preserves main's visible theme label in the narrow two-row public header, development's intro fade click-through correction and complementary source/browser tests; resolve the PR and its current gates rather than treating this checkpoint as integrated.
- DS [#145](https://github.com/EAKerber/MobiliPresenter2D_DesignSystem/pull/145) and [#146](https://github.com/EAKerber/MobiliPresenter2D_DesignSystem/pull/146) are previous retirement waves; **do not replay**. [#147](https://github.com/EAKerber/MobiliPresenter2D_DesignSystem/pull/147) was squash-integrated into `main` at `f5bf6d929aa925c6079da9210edf689053b5805d`. Its post-merge cleanup run [46221657751](https://github.com/EAKerber/MobiliPresenter2D_DesignSystem/actions/runs/46221657751) emitted a `MergedPrHeadCleanupReceipt 0.1` with `status: PASS`, exact-head preservation by ancestry, `readback: PASS`, and `deleted: true` for the integrated proposal branch; it recorded two remaining refs at that readback. This confirms the first real post-merge operation. Product #592's disjoint-delta proof is a separate candidate, not automatically part of the DS implementation.

## Prior handover snapshot — 2026-11-26 18:37 UTC (historical)

**Historical readback:** 2026-11-26 18:37 UTC. Point-in-time snapshot; resolve exact refs, open PRs, checks, and deployments before dependent actions.

| Repository | Ref | SHA |
|---|---|---|
| Product | `main` | `9f422ffe2112c06efd296425adb84dcb607bb563` |
| Product | `development` | `68566bff2e7739499728f474de58187b94062dbd` |
| Design System | `main` | `8686df1cf13f84f18f755cb7de2067fda4f7c66d` |
| Design System | `development` | not found in the live branch lookup |

The Product execution authority is the [125-ID v0.9 register](https://github.com/EAKerber/MobiliPresenter2D/blob/development/docs/architecture/plan-v0.9-execution-register.json); resolve it from the current Product `development` HEAD before relying on any item status. The method and intended DoD are the [Plano Diretor v0.9](architecture/MOBILIPRESENTER2D_PLANO_DIRETOR_CONSOLIDADO_v0.9.md), blob `59bb530b14172eb9772b9f89bb62272173f4381c`. Design decisions are in [`decisions.json`](../decisions.json), blob `63b60f8d87327c6fd1e80c8cdf4ff832c4089bfa`.

Product `main` is the stable publication line and `development` its integration buffer. They remain divergent: promote complete architectural families selectively; do not merge the entire tree. Source evidence, consumer coverage, tests, preview, production deployment, approval, and branch retirement are distinct states. The Design System has no `development` branch in this readback.

## Prior handover snapshot — 2026-11-26 14:08 UTC (historical)

The complete snapshot below is retained as provenance. Its refs, PR/deploy state, and next actions are historical, not current instructions. Re-read live sources before acting.


**Readback:** 2026-11-26 14:08 UTC. Point-in-time snapshot; re-read exact refs, PRs, deployments, and the execution register before dependent actions. Product `main@94560aa9c4dfc2871a6eb1035b6ecaa283224453`, Product `development@adb83d7e4f3384e8757316b5952579d79dda9565`, and Design System `main@7f57633cb869d388d8279c7ac5d5ccab3a11a17f` were read live. Product PR #499 and Design System PR #141 have been integrated as recorded below. Netlify deploy `6b083a82b6dff365f89fa2bf` is READY on Product `main` at the exact commit `94560aa9c4dfc2871a6eb1035b6ecaa283224453`. The Design System has no `development` branch; branch protection/rulesets are not part of this snapshot.

## Authority hierarchy

1. **Method and intended DoD:** [Plano Diretor v0.9](architecture/MOBILIPRESENTER2D_PLANO_DIRETOR_CONSOLIDADO_v0.9.md), blob `59bb530b14172eb9772b9f89bb62272173f4381c`.
2. **Execution state:** Product's [125-ID operational register](https://github.com/EAKerber/MobiliPresenter2D/blob/development/docs/architecture/plan-v0.9-execution-register.json); re-read its current blob before relying on task status.
3. **Design decisions:** [decisions.json](../decisions.json), blob `63b60f8d87327c6fd1e80c8cdf4ff832c4089bfa`.
4. **Implementation:** exact Product source and consumers at the named remote ref.
5. **Validation:** source-pinned crosswalks and exact test/Actions receipts. Local, hosted, Preview, production, and approval evidence remain distinct.

Historical records are preserved as provenance. Their dated state and operational instructions are not current authorization.

## Live repository readback

| Repository | Ref | SHA |
|---|---|---|
| Product | `main` | `94560aa9c4dfc2871a6eb1035b6ecaa283224453` |
| Product | `development` | `adb83d7e4f3384e8757316b5952579d79dda9565` |
| Design System | `main` | `7f57633cb869d388d8279c7ac5d5ccab3a11a17f` |
| Design System | `development` | not found (GitHub returned 404) |

At the 14:08 UTC readback Product has three live branches: `main`, `development`, and `codex/v09-loc006-register-correction-20261126`; no Product PR was open before this follow-up. Design System has five live branches: `main`, `codex/handover-live-reconciliation-20261124`, `codex/v09-current-readback-after-137-20261126`, `codex/v09-current-readback-loc006-20261126`, and the retained source branch for merged PR #141, `codex/v09-refresh-current-handover-20261126`; no Design System PR was open before this follow-up. The Design System has no `development` branch. Mapping live issues to the 125-ID register remains an MD-001 task; issue titles alone are not proof of active defects.

Product `main` and `development` remain divergent. The exact commit/path counts were not recalculated in this readback; do not reuse earlier compare numbers. They are not grounds for a whole-tree merge; promotion remains selective by family.

Netlify production deploy [`6b083a82b6dff365f89fa2bf`](https://6b083a82b6dff365f89fa2bf--mobilipresenter2d.netlify.app) is READY on Product `main@94560aa9c4dfc2871a6eb1035b6ecaa283224453`; verified live at 2026-11-26 14:00 UTC. The site is [casaemmodulos.casa](https://casaemmodulos.casa).

## Recent Product integrations

| PR | Destination | Result |
|---|---|---|
| #400 | `main` | Branch-hygiene maintenance integrated at `19f5ab1db5f545ab38e43eba9535d9a8e7a727ac`. |
| #407 | `main` | Viewer pricing gate trigger coverage integrated at `309939ad5f78acda29539a7be5b9e71d797688bd`; CI/test change. |
| #442 | `main` | Blocked saving fallback defaults when V3 state is missing/invalid, while retaining the documented GET fallback; integrated at `6bdc9d30f5f3ae5bbc5c62bd53418cc48c5ceb8d`. |
| #445 | `main` | Normalized configurator flow now governs stage lookup, ownership and item availability; integrated at `9112bacc3341718696c61b7cb0488beb713e4682`. |
| #432 | `main` | Test-only deterministic CAS race and missing-readback coverage; integrated at current `main` SHA `5c6e652693bd30218e6915bf8cb160bde03ac719`. |
| #475 | `development` | Admin scene-asset fixed copy moved to its catalog; integrated at `ef943910f5513c423ce22b84b4ced548f9c042f2`. |
| #476 | `development` | Execution register and historical handover context refreshed; integrated at `c04efa2c98f4ddd7d0566fe19b3cf3c5fa6df510`. |
| #481 | `development` | Centralized the equivalent `.visually-hidden` utility; integrated at `daede4b89525ffe4e2caafd89da9a1cda7684665` after 16/16 exact-head workflow runs succeeded. |
| #482 | `development` | Current v0.9 register readback; squash-integrated at `3a55c4486c3c93108bf276368a3a9c774ddcf3f9`. |
| #483 | `development` | Corrected LOC-006 integration evidence and removed the stale local-candidate state; integrated at `eff75d93655cb2796f1823ab3b9789c0aa9c591c`. |
| #486 | `development` | Centralized Admin materials heading and empty-state copy; integrated at `0d929f0d3898d976e3e8b510b1495ac987c3cd7f`. |
| #487 | `development` | Centralized the shared Admin pager labels; 11 exact-head gates passed; integrated at `212796fcab4b610ffa0bd721a26b823a05191a5c`. |
| #488 | `development` | Reconciled exact v0.9 evidence for completed slices and refreshed live refs; documentation only, integrated at `ea66294bae4190ac09d8793b615cf00338d0795a`. |
| #497 | `development` | Added the explicit VIS-002C reference/candidate/authorized lifecycle validator and source-pinned gate; exact-head run 45832739322 passed; integrated at `3c84c658439eae10ce5f3a13ecc8a71fb613d7e5`. |
| #498 | `main` | Ported the VIS-002C lifecycle contract and exact-source gate without runtime/page/CSS changes; exact-head run 45833613512 passed; integrated at `94560aa9c4dfc2871a6eb1035b6ecaa283224453`. Production deploy `6b083a82b6dff365f89fa2bf` is READY. |
| #499 | `development` | Refreshed Product CURRENT_STATE and reconciled exact TOK-00/GIT-002 evidence; integrated at `adb83d7e4f3384e8757316b5952579d79dda9565`. |

## Selective promotion and architecture findings — prior 10:13 UTC snapshot

The findings below were captured before Product PRs #497 and #498. They are retained as context, not as a current claim; reconcile them against the live Product register before relying on any status.


- **Normalized flow:** DOM-006 is integrated and validated in both Product destinations. The main-targeting implementation in #445 passed its exact-head gates; the last recorded production deploy was on a descendant of that integration, but production was not revalidated in this readback.
- **Admin V3:** the unsafe PUT-from-defaults path was closed by #442; its GET fallback remains a deliberate behavior to compare with development. Provider-level Identity and storage atomicity have not been proven. Netlify Identity login is not supported in `file://`, a static local server, or `netlify dev`; use a Deploy Preview for authenticated behavior.
- **Test overlap:** TST-003 reconciliation found one `npm test` call in main's `app-build-purity`. `candidate-assets` runs scoped asset/mask/provenance checks and `variant-fidelity` derives/renders variant outputs; neither repeats that app test. Keep those guarantees distinct and do not transplant a duplicate-removal change to main.
- **CSS-00:** the exact CSS baseline is still partial. The initial Config/Admin readback found distinct local bundles and other inline/dynamic CSS surfaces; the full stylesheet/selector inventory remains to be completed.
- **FND-01:** Product `development` now owns the identical `.visually-hidden` utility in `app/ui-theme.css`; PR #481 removed the duplicate Admin/Config rules and preserved Config's distinct `.sr-only`. Its exact head passed all 16 workflow runs. The Product register refresh in PR #482 keeps the family partial: CSS-00/ownership and the remaining focal focus/clip proof still need closure. Product `main` does not contain this change. Whether a Design-System-owned versioned export and Product pin are required remains a recorded architecture decision, not an assumption.
- **LOC-006:** the Admin scene-asset copy (#475), materials copy (#486), and pager labels (#487) are integrated into Product `development`. PR #486 moved the materials heading/empty-state copy into the catalog; #487 moved shared pager labels and passed 11 exact-head gates. These close bounded copy families only. LOC-006 remains partial because fixed copy across Admin/Config is not fully inventoried; Product `main` is unchanged.
- **v0.9 register:** all 125 IDs remain. At Product `development@ea66294`, the register blob is `0312567d072b6a204be0f2b6dad0c62be52e2fbb`: 3 done, 18 in progress, 104 not started; reconciliation is 12 done, 21 partial, 92 unreviewed, and 92 entries have no attached evidence. This is an inventory, not an implementation percentage. The register's baseline readback captures Product development immediately before PR #488, which changed only this document.

## Token validation and limits — prior 10:13 UTC snapshot

This evidence predates the exact-head workflows for Product PRs #497 and #498 and is preserved as historical context.


At exact Design System `main@c6ff6545e9ae2071e695109fd94ac91676e7fb0a`, local checks passed after reading the source and generated outputs as canonical Git blob bytes: P-TOKEN-01 tests 6/6, P-TOKEN-02B tests 3/3, and VIS-002C v0.3 verification passed. No new hosted workflow was run on this SHA. Windows `core.autocrlf=true` converts LF files to CRLF and causes false source-hash/generated-output failures in a standard checkout; the underlying repository blobs were unchanged.

GitHub's branch-protection/ruleset API returned 403; required-check policy remains unknown. Observed workflow results do not establish protection.

This handover refresh changes documentation only. It does not change runtime, stored configuration, production content, or access-control settings.
