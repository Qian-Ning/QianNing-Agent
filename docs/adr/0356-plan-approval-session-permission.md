# ADR 0356: Plan approval defaults to the owning session's permission

- Status: Accepted
- Date: 2026-12-25
- Amends: ADR 0053, ADR 0158

## Context

The approval card used a device-wide remembered execution mode, falling back to
Ask independently of the session. An Auto session could enter Plan, approve
with the main button, and return to Agent in Ask. Conversely, another session's
remembered Auto choice could replace an Ask session's execution policy.

## Decision

Initialize Plan and legacy Goal approval from the proposal's owning session
effective permission: explicit session mode, global default for `inherit` or
unavailable values, then Ask. Refresh the default when the proposal or the
effective permission inputs change. Stop reading and writing the legacy
renderer-local `pi.desktop.planApprovalMode` preference; no storage migration is
required.

Keep the explicit Ask / Accept edits / Auto split-button choices. The displayed
choice remains part of the user approval request. Host validation, matching
proposal identity, artifact ownership, and the atomic approved-mode write to
the session remain unchanged. Reject carries no permission mode.

## Consequences

The same session now carries its effective permission through Plan approval.
An explicit approval choice still changes that session's permission. This does
not restore already-changed sessions or install a new application build.
