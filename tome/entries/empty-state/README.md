## Empty State

Tell people why a region has nothing in it and what they can do next. Keep actions optional; a useful message can stand on its own.

### API

- `title`: required status or message.
- `description`: optional context.
- `icon`: optional decorative glyph. The title supplies the equivalent text.
- `action`: optional button or link. The caller owns its event and any change to the surrounding content.

Use a native action and manage focus if it removes the entire empty state. This ports the icon, message and optional action of `lib/component/view/center_body.dart` without prescribing viewport height or forcing a live announcement.
