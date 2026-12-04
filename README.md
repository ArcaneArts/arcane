# Arcane skills

This repository contains AI agent skills and their associated resources. The
previous Flutter toolkit and its history are preserved on the `legacy` branch.

## Instructions for AI agents

Read each skill's `SKILL.md` before using it. Supporting references, images, code,
and metadata belong to the skill and must travel with its entire directory.
Resolve resource links relative to the file that references them.

Read [install.py](install.py) as an example of how to install these skills into
an agent's discovery directory. It copies every folder under `skills/` that has
a `SKILL.md`, including all nested resources. Do not install only the Markdown
entrypoint. Installing a skill does not install its external dependencies.

## Included skill

- [ux](skills/ux/SKILL.md): UI layout, navigation, styling, motion, forms, and
  interaction guidance, with a [card-reveal reference](skills/ux/references/card-reveals.md)
  and Codex metadata in `agents/openai.yaml`.

Copied from the local clone of [ArcaneArts/ArcaneArts](https://github.com/ArcaneArts/ArcaneArts/tree/main/skills/ux).
The source repository's license is included in [LICENSE](LICENSE).
The UX skill references `reactbits` and `unslop`. Those dependency skills are
intentionally not bundled or installed; provide them separately when needed.

## Install

Requires Python 3. Run from this checkout:

```sh
python3 install.py
```

The script copies skills into these user-level directories:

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

Existing same-name skills are left alone and reported as failures. To replace
them with the bundled copies, including removing stale resources, run:

```sh
python3 install.py --force
```

Replacement affects only the bundled skill names, currently `ux`. If an
existing skill is a symlink, replacement removes the link and installs a real
copy without modifying the linked directory. Other installed skills stay intact.
The installer does not download dependencies or edit agent configuration files.
