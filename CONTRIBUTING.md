# Contributing to VaultX

Thanks for helping build VaultX. Because this project centers on treasury
control and access management, we treat changes as security-sensitive by
default.

## Setup

1. Install Node.js dependencies with `npm install`.
2. Make sure the Rust toolchain in `rust-toolchain.toml` is available.
3. Start the scaffold with `npm run dev` and confirm the UI loads.
4. If you are touching contract code, make sure the relevant Soroban tooling is
   installed for local build and test workflows.

Before opening a pull request, run the checks relevant to your changes:

- `npm run lint`
- `npm run typecheck`
- `npm run build`
- `cargo fmt --all`
- `cargo clippy --workspace --all-targets -- -D warnings`
- `cargo test --workspace`

## Coding Expectations

- Keep changes scoped to a single governance, treasury, or frontend concern.
- Prefer explicit authorization checks and small, auditable execution paths.
- Preserve the scaffold UI unless the task specifically replaces it.
- Document any assumptions around signer sets, time-locks, or execution
  ordering.
- Add tests or reproducible validation steps whenever behavior changes.

## Testing Expectations

- Frontend changes should pass lint, typecheck, and build.
- Contract changes should be formatted and exercised with workspace tests where
  applicable.
- Access-control changes should include negative-case coverage.
- Time-lock or multisig changes should include edge-case checks for threshold,
  sequencing, and replay safety.

## Scoped Issue Categories

Use one of these categories when opening or triaging work:

- `governance`: proposal lifecycle, voting, execution, or module activation.
- `timelocks`: scheduling, delay enforcement, or queued execution logic.
- `roles`: signer permissions, operator roles, or access-control fixes.
- `treasury`: funds movement, treasury policy, or asset management.
- `dashboard`: UI and integration work for treasury visibility.
- `security`: audit findings, vulnerabilities, or hardening work.
- `testing`: unit tests, property tests, fixtures, or harnesses.
- `docs`: README, issue templates, or process documentation.
- `ops`: deployment, monitoring, recovery, or release workflow updates.

## Pull Requests

- Reference the issue or Wave item your PR addresses.
- Explain how you validated the change.
- Call out any audit or follow-up work that should remain out of scope.
