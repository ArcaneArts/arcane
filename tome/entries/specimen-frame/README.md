## Specimen Frame

Use `SpecimenFrame` to present an isolated, live example. Tome uses the same frame in index cards and in the playground. It does not handle navigation or intercept the example's input. Import it from `@arcanearts/react`.

### API

- `label`: required accessible name for the preview region.
- `children`: the live specimen. The frame centers it and leaves its focus and pointer events alone.
- `paper`: `vellum` (default), `sage`, `clay`, or `slate`. Each has light and dark values.
- `grid`: show the paper's dot grid, default `true`.

### Usage

Keep component names, descriptions, and links outside the frame. Give the content a useful maximum width. The registration marks and grid are decorative. This is a new showcase primitive, not a Flutter port.
