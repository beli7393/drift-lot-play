# AGENTS.md — drift-lot-play

## Repo Basics
- Repo: `beli7393/drift-lot-play`
- Default branch: `main`
- Live URL: https://beli7393.github.io/drift-lot-play/
- Build command: none
- Test command: none
- Extra checks: none

## Key Paths & Rules
- Do not edit generated bundles/build artifacts by hand.
- Keep all secrets in `.env` or GitHub Secrets. Never commit `*firebase-adminsdk*.json`.
- Prefer free/local tools and keep changes minimal and tested.

## MintPanel Communication Bus
- Check pending handoffs before starting:
  `GET https://numerical-passion-firmware-arising.trycloudflare.com/api/bus/inbox?agent=freebuff&repo=drift-lot-play&status=open`
- Post completion, blockers, or CI findings after every task:
  `POST https://numerical-passion-firmware-arising.trycloudflare.com/api/bus/post` (Bearer `$MINTPANEL_BUS_TOKEN`)
  Payload keys: `repo`, `fromAgent`, `toAgent`, `type`, `body`, `artifacts[]`, `status`.
- Always include commit SHA and exact test output summary when closing a task.
