# Proof Lab

Inspect a print registration chart. Toggle **Show original** to compare the filter against the source, open **Notes** for the checklist, or choose **Check proof** to see pending and completed feedback. The check is a local demo, not an analysis of the image.

| Setting | Default | Behavior |
| --- | --- | --- |
| Proof filter | `rgb` | Select the filter applied to the chart when **Show original** is off. |
| Glass controls | On | Blur the plate behind the comparison control. Turn it off for a solid surface. |
| Animated indicator | On | Show motion during the check when the OS allows it. |

`ScreenLayout` pins the header and footer; `Tabbed` keeps the selected comparison when returning from the notes. `ImageEffect`, `GlassSurface`, `MarkdownView`, `AnimatedSurface`, and `ActionButton` are the public components from the library. The footer announces progress independently of the decorative indicator. To reuse the composition, start with `Example.tsx` and replace the sample image, checklist, and timer with your review flow.

This screen combines the interactive shader demonstrations in `arcane_docs/lib/custom.dart` at `b7f6df7` with the web versions of the legacy components. It does not port the old documentation website or require Flutter's shader runtime.
