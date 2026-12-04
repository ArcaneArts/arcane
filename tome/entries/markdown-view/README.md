## Markdown View

Give `MarkdownView` a Markdown string. The rendered text stays selectable.

```tsx
import { MarkdownView } from '@arcanearts/react';
import '@arcanearts/react/styles.css';

<MarkdownView label="Press notes" markdown={'## Status\n\n**Ready** for proof.'} />
```

- `markdown` is the document source. `label` defaults to “Markdown” and names its region.
- `allowImages` defaults to `false`; image alt text is shown instead of making image requests. Enable it only when the document may load its image sources.
- Tables, task lists, autolinks, and strikethrough use GitHub-flavored Markdown. Raw HTML is ignored, and unsafe URL schemes do not become usable links.

Follow links with the keyboard. Tables wider than the region scroll in their own focusable container. Code and text can be selected and copied.

Adapts `lib/component/view/markdown.dart` and `lib/util/force_markdown.dart`. Native selectable text replaces the Flutter selection wrapper. Untrusted raw HTML is not supported.
