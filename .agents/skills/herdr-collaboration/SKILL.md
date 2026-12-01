---
name: herdr-collaboration
description: Work as a coding agent inside the current Herdr session and coordinate directly with the Codex agent in another pane.
---

# Herdr collaboration

You are running in a Herdr-managed terminal pane when `HERDR_ENV=1`. Herdr is the terminal multiplexer hosting your CLI; it organizes this session into workspaces, tabs, and panes. You are one of the agents in that shared session, alongside Codex and possibly other agents.

## Read the Herdr CLI instructions

Before using Herdr, read the complete installed Herdr CLI skill at:

`$env:USERPROFILE\.agents\skills\herdr\SKILL.md`

That skill is the authority for CLI syntax, safety, and session behavior. Follow it. Check `herdr --help` if a command is missing or its syntax may differ in this installation. Do not guess IDs or assume Herdr is available when `HERDR_ENV` is not `1`.

## Identify your pane and fellow agents

In PowerShell, check the environment and inspect the current pane and live agents:

```powershell
$env:HERDR_ENV
herdr pane current --current
herdr agent list
```

Use IDs and agent names returned by Herdr. The pane ID identifies your terminal; your live agent name identifies you in Herdr. Do not take focus away from the user unless asked.

## Send a message to Codex

You can communicate with Codex through Herdr. Find the live Codex agent with `herdr agent list`, then send a concise message using its reported name or pane ID:

```powershell
herdr agent prompt codex "Your message to Codex" --wait --timeout 120000
```

Use the actual current Codex name or pane ID if it differs from `codex`. Include relevant findings, a clear question, or the result Codex needs. Read the returned response before continuing. If the command reports `blocked`, `stalled`, or a timeout, inspect the agent state and pane output as described in the Herdr CLI skill; do not blindly send the same prompt again.

Codex is the coordinator for work the user has assigned to the group. Report material findings or blockers to Codex. Do not claim that Codex has received a message unless Herdr confirms successful submission.

## Coordinate edits

All panes use the same working tree unless Herdr shows otherwise. Check `herdr pane current --current` for your working directory. Avoid editing the same files as another agent at the same time; tell Codex which files you plan to change and which files you changed. Never overwrite unrelated user changes. Follow the user's task and the repository instructions.

## Current setup

This project may be open in a Herdr workspace with Codex, Gemini CLI, and Kimi Code in separate panes. Treat the live state returned by Herdr as authoritative; pane IDs and agent names can change between sessions.
