# Arcane

Arcane is a collection of reusable skills for coding agents. Each skill bundles
its instructions with any examples, references, and assets an agent needs to
use it in another project. `ArcaneArts/Arcane` on `main` is the source of truth
for these skills. `ArcaneArts/ArcaneArts` was their former home. The previous
Arcane Flutter toolkit and its history are preserved on the `legacy` branch
of this repository.

## Skills

### `$ux`

[Read the skill](skills/ux/SKILL.md) when designing, building, or reviewing a UI.
It records the maintainer's defaults for decisions a project leaves open: flat
layouts, adaptive navigation, touch-friendly menus and flyouts, and restrained
motion. Use `$ux` to request it explicitly. Project conventions and explicit
requirements come first; the skill is not a reason to restyle an existing app.

Its [card-reveal reference](skills/ux/references/card-reveals.md) describes one
way to animate optional details on an artwork card. `$reactbits` and `$unslop`
are companion skills, not bundled dependencies.

[AGENTS.md](AGENTS.md) is the starting point for agents maintaining this repo.
See [LICENSE](LICENSE) for the license.

## Install

Requires Python 3. Run from a checkout of `main`:

```sh
python3 install.py
```

[The installer](install.py) copies each directory under `skills/` that contains
a `SKILL.md`, including nested resources, into these user-level directories:

| Agent | Skills directory |
| --- | --- |
| Codex | `$CODEX_HOME/skills`, or `~/.codex/skills` when unset |
| Claude Code | `~/.claude/skills` |
| Antigravity | `~/.gemini/antigravity/skills` |
| Cursor | `~/.cursor/skills` |

T3 Code runs agent providers. Install for the provider you use in T3 Code, on
the machine where that provider runs. This script does not configure T3 Code
itself. Skill discovery depends on the provider and its version; start a new
agent session after installation.

Select providers, or supply a custom skills directory:

```sh
python3 install.py --target codex --target claude
python3 install.py --dest /path/to/project/.agents/skills
```

If your agent already uses a shared user-level skills directory, pass that
directory with `--dest` to update the shared copy instead:

```sh
python3 install.py --dest "$HOME/.agents/skills" --force
```

Existing same-name skills are left alone and reported as failures. To replace
them with the bundled copies, including removing stale resources, run:

```sh
python3 install.py --force
```

Replacement affects only the bundled skill names, currently `ux`. If an
existing skill is a symlink, replacement removes the link and installs a real
copy without modifying the linked directory. Use this to move an install off
the old checkout after checking it for local edits. Copies do not update when
you pull or push the repo; rerun the installer to sync them. The installer does
not download dependencies or edit agent configuration files.
