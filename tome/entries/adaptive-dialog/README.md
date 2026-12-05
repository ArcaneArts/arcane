## Adaptive Dialog

```tsx
<AdaptiveDialog open={open} onOpenChange={setOpen} title="Proof details" description="Review the next proof."
  trigger={<Button label="Open proof details" />}>
  <p>Proof 14 of 24</p>
</AdaptiveDialog>
```

`open` and `onOpenChange` control visibility. `title` and `description` give the panel an accessible name and description. Put scrollable content in `children` and persistent actions in `footer`. Use `trigger` with a single button that accepts props and a ref. Omit it for programmatic opening; the dialog returns focus to the previously focused element if it still exists.

- `placement="adaptive"` centers the panel above 640 px and docks it at the bottom at phone widths. `center` and `bottom` force a placement.
- `dismissal="outside"` is the default. Escape, outside press, and dragging the bottom sheet's handle down dismiss without activating an action. `explicit` disables those shortcuts. The Close button stays available.
- `initialFocus="title"` is the default. Use `first-control` or pass a ref to focus a specific element. Radix traps keyboard focus and makes the background unavailable while the panel is open.
- `returnFocus` takes a ref to fall back on when the element that opened the dialog is gone on close, for example a row the dialog's action archived. Point it at something stable near the list, such as a count or heading with `tabIndex={-1}`. The Inbox screen does this.

The top and bottom bars use Edge Blur to sample content scrolling inside the panel. Each bar blurs only while content runs beneath it, so a short dialog stays flat and its text stays sharp. The panel exposes this as `data-content-above` and `data-content-below`. Replaces the panel, launcher, and sheet behavior in `lib/component/dialog/dialog.dart`, `lib/component/dialog/dialogs.dart`, and `lib/component/screen/sheet.dart`. React state replaces the Flutter launcher mixins.
