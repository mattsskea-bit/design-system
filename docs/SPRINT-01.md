# Sprint 1 — Design system review

Two weeks × five days × four hours = 40 hours. The expanded design-system scope was estimated at 44 hours, so some review or follow-up may need to use the programme contingency. Keep one task in progress; use lightweight tracking rather than formal Scrum.

| ID | Work item | Original estimate | Alpha status |
|---|---|---:|---|
| DS-01 | Toolchain, README, npm packaging, CI | 4h | Implemented; local install/check pending |
| DS-02 | Tokens and themes, contrast, local toggles | 5h | Implemented; colour tests pass, visual review pending |
| DS-03 | Responsive grid and header/footer | 5h | Implemented; browser review pending |
| DS-04 | Forms, buttons, validation, progress, switch | 7h | Implemented; browser review pending |
| DS-05 | Cards and hero variants | 6h | Implemented; browser review pending |
| DS-06 | File selector and iframe | 3h | Implemented; unit checks pass, browser review pending |
| DS-07 | Table, pagination, breadcrumbs | 6h | Implemented; pagination unit checks pass, browser review pending |
| DS-08 | Dialog, tabs, accordion, spinner, alerts | 4h | Implemented; keyboard/AT review pending |
| DS-09 | Cross-framework acceptance, npm and review | 4h | Pending |

Actual personal effort has not been recorded. Update the lightweight tracker after local verification; statuses are not marked Done before review.

## Next steps for Matthew
1. Install packages, open Storybook, run check.
2. Review themes, keyboard and mobile (QA checklist).
3. Make any small adjustments in separate commits; run checks.
4. Verify local package in Vue and React.
5. Approve public npm name/license and publishing method. Only then proceed to CMS.

## Overall six-week local MVP
- Sprint 1: Design system (estimated 44h including review).
- Sprint 2: CMS local MVP (32h), independent website registration, block editing and Cypress for the key publishing/editor flows.
- Sprint 3: Portfolio renderer (32h), CMS integration and agreed blocks.
- 12h overall contingency (total estimate 120h). Reforecast after local alpha review. AI generation and arbitrary uploaded executable frontend code are explicitly not part of the baseline security-critical MVP.
