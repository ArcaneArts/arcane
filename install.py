#!/usr/bin/env python3
"""Copy bundled skills and resources into agent skill directories."""

import argparse
import os
from pathlib import Path
import shutil


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--target", action="append",
        choices=["codex", "claude", "antigravity", "cursor"],
        help="Install for this agent only; repeat to select several. Default: all.",
    )
    parser.add_argument("--dest", type=Path, help="Use a custom skills directory instead.")
    parser.add_argument(
        "--force", action="store_true",
        help="Replace existing same-name skills, including symlinks.",
    )
    args = parser.parse_args()
    if args.dest and args.target:
        parser.error("Use either --dest or --target, not both.")

    home = Path.home()
    locations = {
        "codex": Path(os.environ.get("CODEX_HOME") or home / ".codex") / "skills",
        "claude": home / ".claude/skills",
        "antigravity": home / ".gemini/antigravity/skills",
        "cursor": home / ".cursor/skills",
    }
    destinations = (
        [args.dest.expanduser()] if args.dest else
        [locations[name] for name in dict.fromkeys(args.target or locations)]
    )
    source = Path(__file__).resolve().parent / "skills"
    skills = sorted(path.parent for path in source.glob("*/SKILL.md"))
    failed = False
    for destination in destinations:
        for skill in skills:
            output = destination / skill.name
            try:
                # Never replace the checkout or a parent directory containing it.
                resolved = output.resolve()
                if resolved == skill or resolved in skill.parents or skill in resolved.parents:
                    raise ValueError(f"Destination overlaps source: {output}")
                if output.exists() or output.is_symlink():
                    if not args.force:
                        raise FileExistsError(f"{output} exists; use --force to replace it")
                    if output.is_symlink() or output.is_file():
                        output.unlink()
                    else:
                        shutil.rmtree(output)
                destination.mkdir(parents=True, exist_ok=True)
                shutil.copytree(skill, output)
                print(f"Installed {skill.name}: {output}")
            except (OSError, ValueError) as error:
                print(f"Failed: {error}")
                failed = True
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
