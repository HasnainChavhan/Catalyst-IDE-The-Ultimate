# Catalyst IDE — Developer Workspace

A local developer workspace for editing and importing source files, parsing JavaScript/TypeScript/JSON, tracking development tasks and exporting work. It uses real static syntax parsing via Babel and never evaluates or executes pasted code.

**Live demonstration:** [Catalyst IDE](https://catalyst-ide.onrender.com/).

[CI build and automated tests](https://github.com/HasnainChavhan/Catalyst-IDE-The-Ultimate/actions/runs/50529232700). Browser testing verified valid syntax and error diagnostics. The initial dependency audit reported vulnerabilities; upgrade and re-audit before treating this as production-ready.

## Run locally

```bash
npm ci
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

The frontend is a client-side React/Vite application. Its public runtime does not connect to remote models, execute shells, send messages, or use the previous Firebase prototype. The previous development companion components remain in the repository as historical implementation; they are not loaded by the public entrypoint. Direct user-code evaluation was removed from those editors.

## Verification

- Node tests cover syntax checks, TypeScript/JSON, input bounds, non-execution and corrupt storage recovery.
- CI builds the static app from the committed lockfile.
- All source and tasks remain local to the current browser. Export important work; do not enter sensitive code on shared devices.
- Static deployment can serve `dist/` without API keys. No remote code runner or collaborative backend is represented as deployed.

[Engineering portfolio](https://hasnainchavhan.github.io/) · [Verification map](https://github.com/HasnainChavhan/HasnainChavhan.github.io/blob/main/docs/DEPLOYMENT_STATUS.md)
