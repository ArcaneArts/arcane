## Date Time Dialog

Provide `open`, `onOpenChange`, `title`, `description`, a `kind`, and `onConfirm`. Optionally pass a `trigger`, an Adaptive Dialog `placement`, `initialValue`, or override the Apply and Cancel labels with `confirmLabel` and `cancelLabel`. `min` and `max` bound native inputs in the same format as the value.

| `kind` | Initial value and result |
| --- | --- |
| `date` | Local date string in `YYYY-MM-DD` format. |
| `multiple` | Array of dates. Add dates individually; results are sorted and unique. At least one date is required. |
| `range` | `{ start, end }` of local dates. End must be on or after Start. |
| `time` | Local 24-hour string `HH:mm`. With `seconds`, the input also permits `HH:mm:ss`. |

The browser draws and localizes the native controls. Keyboard users can edit each value, add or remove dates, and apply their selection. Cancel and Close discard the draft, so tapping outside does not lose selected values. The component never converts dates through UTC. A native time picker formats its clock for the browser locale rather than forcing a 12- or 24-hour display.

One React API replaces `lib/component/dialog/date.dart`, `date_multi.dart`, `date_range.dart`, and `time.dart`. Native fields replace the Flutter calendar and time dials.
