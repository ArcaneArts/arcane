# Animated Surface

Use `AnimatedSurface` for decorative artwork or a small indeterminate activity indicator. Keep motion out of a scrolling list of specimens.

```tsx
<AnimatedSurface variant="loader" label="Rendering proof" />
<AnimatedSurface variant="arcane-6" playing={false} />
```

| Prop | Default | Behavior |
| --- | --- | --- |
| `variant` | `lens` | Orbiting lens; `cascade`, `flower`, `prism`, `orb`, and `gem` patterns; `glyph` or `arcane-1` through `arcane-6` sigils; `loader`; `lux`, `bump`, `ping`, `reactor`, and `star` light patterns. |
| `color` | Arcane accent | CSS color for the artwork. |
| `intensity` | `.85` | Artwork opacity, from `0` to `1`. |
| `tempo` | `1` | Playback speed multiplier. `0` shows the resting pose. |
| `playing` | `true` | Set `false` to show the resting pose. |
| `label` | Omitted | Omit for decoration. A label exposes an image name, or a status name in loader mode. |
| `className` | Omitted | Class on the wrapper. |

Under reduced motion the complete illustration remains visible in its resting pose. The component has no controls of its own. A loader represents ongoing activity, not determinate progress; use `FancyProgress` when the progress value is known.

This adapts `lib/component/shaders/{black_hole,cascade,glyph,loader,lux}.dart` and the corresponding fragment shaders at `b7f6df7`. SVG paths, gradients, and CSS animation replace the Flutter shader renderer. The presets keep their visual roles and distinct silhouettes, not their original pixel math, timing, or constructors. No WebGL context or animation loop is needed.
