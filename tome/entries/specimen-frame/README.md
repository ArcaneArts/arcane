## Specimen Frame

Use `SpecimenFrame` to present a live example. The index workbench and dedicated playground use the same frame. It does not handle navigation or intercept the example's input. Import it from `@arcanearts/react`.

### API

- `label`: required accessible name for the preview region.
- `children`: the live specimen. The frame centers it and leaves its focus and pointer events alone.
- `pattern`: `dots` (default), `grid`, or `plain`. All three surfaces follow the active color scheme. This replaces the former `paper` and `grid` props.

### Usage

Keep component names, descriptions, and links outside the frame. Give the content a useful maximum width. The pattern is decorative. This is a new showcase primitive, not a Flutter port.
