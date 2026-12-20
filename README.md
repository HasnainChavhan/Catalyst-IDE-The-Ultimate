# Catalyst IDE — Developer Workspace

A local developer workspace for editing and importing source files, parsing JavaScript/TypeScript/JSON, tracking development tasks and exporting work. It uses real static syntax parsing via Babel and never evaluates or executes pasted code.

**Live demonstration:** [Catalyst IDE](https://catalyst-ide.onrender.com/).

[CI build and automated tests](https://github.com/HasnainChavhan/catalyst-ide/actions/runs/50529232700). Browser testing verified valid syntax and error diagnostics. The [current workflow](https://github.com/HasnainChavhan/catalyst-ide/actions) checks the locked dependency tree, parser, backup validation and production build.

## Restore a session

Use **Export workspace** to save the current filename, source, language and task list. Choose **Restore workspace**, select the JSON export and confirm replacement. Invalid or oversized backups are rejected before any changes. A plain source import keeps the existing tasks.

## Run locally

Use Node 22.12 or later.

```bash
npm ci --ignore-scripts
npm audit --audit-level=high
npm test
npm run dev
npm run build
```

## Architecture

```mermaid
flowchart LR
    E[Source editor] --> P[Babel parser / JSON validation]
    P --> R[Diagnostics and structure counts]
    E --> S[Browser storage]
    T[Local tasks] --> S
    S --> X[File and workspace export]
```

The frontend is a client-side React/Vite application. Its public runtime does not connect to remote models, execute shells, send messages, or use the previous Firebase prototype. Historical companion components are excluded from the application and their optional packages are no longer installed. Direct user-code evaluation was removed from those editors.

## Verification

- Node tests cover syntax checks, TypeScript/JSON, input bounds, non-execution and corrupt storage recovery.
- CI builds the static app from the committed lockfile.
- All source and tasks remain local to the current browser. Export important work; do not enter sensitive code on shared devices.
- Static deployment can serve `dist/` without API keys. No remote code runner or collaborative backend is represented as deployed.

[Engineering portfolio](https://hasnainchavhan.github.io/) · [Verification map](https://github.com/HasnainChavhan/HasnainChavhan.github.io/blob/main/docs/DEPLOYMENT_STATUS.md)
