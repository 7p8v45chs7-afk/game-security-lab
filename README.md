# Game Security Lab

Lab 1 status: workstation baseline complete.
EOF'



## Lab 2: Minimal Game-Service Repository



This repository now contains the first professional game-studio service layout.



### Repository Zones



- `src/api/` — Minimal backend API service.

- `src/game-client/` — Placeholder for future Unity, Unreal, or client-side game logic.

- `infra/` — Placeholder for infrastructure-as-code.

- `policies/` — Placeholder for policy-as-code.

- `.github/workflows/` — Placeholder for future GitHub Actions automation.

- `security/` — Placeholder for security evidence, controls, threat models, and runbooks.



### Current API Contract



The first backend route will be:



- `GET /health`



Expected future response:



```json

{

"status": "ok",

"service": "game-security-api",

"lab": "lab02"

}



EOF

