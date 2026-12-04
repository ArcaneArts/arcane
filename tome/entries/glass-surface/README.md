# Glass Surface

Use `GlassSurface` over existing content when foreground controls need their own blurred panel. Keep a solid or high-tint surface when text must stay legible over changing artwork.

```tsx
<GlassSurface appearance="liquid" refractionSrc="/proof.svg">
  <button type="button">Mark inspected</button>
</GlassSurface>
```

| Prop | Default | Behavior |
| --- | --- | --- |
| `children` | Required | Foreground content. It stays sharp and interactive. |
| `appearance` | `blur` | `flat` is opaque; `blur`, `ice`, `sparkle`, and `liquid` filter the backdrop with different finishes. |
| `blur` | `12` | CSS blur radius in pixels. Sparkle applies one quarter of this radius. |
| `tint` | `52` | Percent of the theme background mixed over the filtered content. |
| `radius` | `16` | Corner radius in pixels. |
| `disabled` | Inherits; otherwise `false` | `true` renders a flat surface and disables nested glass. Set `false` on a descendant to opt back in. |
| `refractionSrc` | Omitted | Optional decorative image for liquid glass. An SVG displacement filter bends this image; the live backdrop still uses CSS blur. |
| `className` | Omitted | Class on the panel wrapper. |

Foreground focus order and hit targets are unchanged. Tint, texture, and refraction are decorative. Without backdrop filtering the surface is opaque. Use `EdgeBlur` instead for a feathered header or footer. Avoid keeping a persistent blur inside a fading, filtered, or masked ancestor that prevents it from sampling the intended content.

This combines `Glass`, `GlassStopper`, `ArcaneBlur`, and the `LiquidGlass` visuals from `lib/component/view/glass.dart`, `lib/util/appearance/surface_effect.dart`, and `lib/component/shaders/liquid_glass.dart` at `b7f6df7`. Web glass panels do not merge shapes or refract arbitrary DOM. Ice and sparkle use CSS finishes rather than Flutter's chained image filters.
