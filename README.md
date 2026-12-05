# Arcane

Arcane is a React component library, its interactive catalog **Tome**, and a collection of reusable skills for coding agents. Each skill bundles
its instructions with any examples, references, and assets an agent needs to
use it in another project. `ArcaneArts/Arcane` on `main` is the source of truth
for these skills. `ArcaneArts/ArcaneArts` was their former home. The previous
Arcane Flutter toolkit and its history are preserved on the `legacy` branch
of this repository.

## Start a React app

From this checkout, run `sh scripts/create-review-queue.sh ../review-queue`, then `cd ../review-queue` and `pnpm dev`. The [review queue recipe](docs/build-review-queue.md) covers tool versions, data, themes and verification.

## Run Tome

From the repo root, with Node 22.13+ and pnpm 11:

```sh
pnpm install
pnpm tome
```

On macOS, Windows, and graphical Linux sessions, the launcher runs Tome in a Tauri window. Install Rust and the [Tauri desktop prerequisites](https://v2.tauri.app/start/prerequisites/) for your OS (on macOS, Xcode Command Line Tools). The first native build can take a few minutes. A headless session on Linux starts the local web server instead. If the desktop command fails, the launcher prints the error and starts Vite; open the local address it prints.

Use `pnpm tome --web` to run only the web server, or `pnpm tome --desktop` to run only Tauri and see a native failure without fallback. `pnpm build` writes the static catalog to `tome/dist`. The Tauri development window uses loopback port 1420; the web-only command can pick another port if it is busy.

Components opens in Grid. Hover or focus a preview to read its caption, or switch to List to scan names. Tome remembers your view. Open Screens to try [Field Library](tome/entries/field-library/README.md) and [Project Studio](tome/entries/project-studio/README.md). Try Inbox to see the SDK-backed search and filter working inside Arcane’s flat message list. Scroll the field guide on a phone to see the same edge material under the header and bottom tabs.

Start with the [field guide](tome/GUIDE.md), [component and screen entries](tome/entries), and [public exports](packages/arcane/src/index.ts). Each entry keeps its Markdown, runnable example, and playground settings together. Run `pnpm tome:check` to check catalog coverage when adding a public component.

To test the workbench in Chromium and WebKit, run `pnpm --dir tome exec playwright install chromium webkit` once, then `pnpm --dir tome workbench:check`. The check builds Tome and opens the catalog in headless browsers on a temporary port.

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
