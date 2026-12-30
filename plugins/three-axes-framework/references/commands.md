# Three Axes Codex routes

The full published command wording is preserved under `source-commands/` as an
upstream audit record only; do not execute its Claude-specific instructions.
Use these Codex routes in place of Claude slash commands, applying the same
validation, confirmation, and merge-before-write requirements from the corresponding source file.

| Source command | Codex route | Persistent state substitution |
| --- | --- | --- |
| `/three-axes` and `/three-axes-framework` | `three-axes-framework` | Show status then the command and signal reference. |
| `/three-axes-setup` | `three-axes setup` | Ask for a preset and a scope, in one picker call when the host allows it; save with the session context's profile-writer command. |
| `/three-axes-status` | `three-axes status` | Resolve defaults → global → project → session, reporting every source label. |
| `/three-axes-mode <preset>` | `three-axes mode <preset>` | Replace `~/.codex/three-axes-session.json` with the selected full preset. |
| `/three-axes-set <axis>=<value> [--project|--global]` | `three-axes set <axis>=<value> [--project|--global]` | Use `.three-axes.json`, `~/.codex/three-axes-profile.json`, or `~/.codex/three-axes-session.json`. |
| `/three-axes-audit [what went wrong]` | `three-axes audit [what went wrong]` | No persistent state. Emit no new code and no apology loop; name the violated Integrity Rule by ID with the offending output quoted, give a mechanical cause, propose a correction, rate the session CLEAN/DEGRADED/COMPROMISED, then stop. |
| `/three-axes-handoff [output-path]` | `three-axes handoff [output-path]` | Write to the given path, or print the document when no path is supplied. Never write to an unrequested location. |
| `/three-axes-log [note]` | `three-axes log [note]` | Append to `JOURNAL.md` at the repository root, newest first; compact past ~40 entries without dropping a decision or a recorded failure. |

The thirteen Integrity Rules (IR-01 … IR-13) in the skill apply to every route and
are cited by ID; the `three-axes audit` route is their recovery path.

Setup is optional and never blocks work. Without a saved profile the defaults apply,
and the SessionStart hook asks for one reminder after the first task that changes
files. If the user says "keep defaults", run the hook's Global writer command
unchanged. Use the same writer for `set --global` and `set --project`, passing only
the axes the user gave. It keeps new project profiles out of commits, and refuses to
change a git-tracked one until the user confirms and `--shared` is added.

Status and resolution use the nearest valid `.three-axes.json` from the working
directory upward. Runtime paths honor `CODEX_HOME` (default `~/.codex`); a valid
legacy Claude global profile counts only when the Codex global file is absent.

On Windows, execute the hook's literal writer command in PowerShell, selecting
`powershell.exe` or `pwsh.exe` explicitly for `exec_command`. On Linux/macOS,
use a POSIX shell. Preserve the generated executable/path quoting and change only
the axis values.

Presets remain `learning`, `output`, `production`, `explore`, and `balanced`.
The task-scoped signals remain “walk me through this,” “let me try this,”
“just do it,” and “what are the tradeoffs?” Their source-defined durations and
behavioral effects remain unchanged.
