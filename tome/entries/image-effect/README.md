# Image Effect

Use `ImageEffect` to change the pixels of an image without filtering its label or an adjacent control.

```tsx
<ImageEffect src="/registration.svg" alt="Three-color proof" effect="rgb" scale={8} />
```

| Prop | Default | Behavior |
| --- | --- | --- |
| `src`, `alt` | Required | Image URL and alternative text, also used by the fallback image. |
| `effect` | `original` | `edge` isolates luminance edges, `frost` jitters and cools samples, `invert` inverts colors, `pixelate` samples blocks, `pixelate-blur` averages nearby samples, `rgb` offsets red and blue, and `warp` displaces pixels. |
| `strength` | `1` | From `0` (original) to `1` (full effect). |
| `scale` | `8` | Sampling distance or block size, in render pixels. |
| `angle` | `0` | RGB separation direction, in degrees. |
| `animate` | `false` | Animate warp when visible. Reduced-motion users see a fixed warp. |
| `className` | Omitted | Class on the image wrapper. |

The accessible image retains its size and alternative text while the canvas is painted. Use an empty `alt` on decorative images. Remote images need anonymous CORS access to filter; if the canvas or the filtered request fails, the browser displays the original image.

The legacy sources are `lib/component/shaders/{edge,frost,invert,pixelate,pixelate_blur,rgb,warp}.dart` at `b7f6df7`. Flutter filters live widget textures; this component processes only rasterizable image sources using Canvas 2D. The output is bounded to 640 pixels on its longest side, or 320 for animated warp. The warp uses a wave field instead of the original noise shader; filter values are not numerically interchangeable with the Dart uniforms.
