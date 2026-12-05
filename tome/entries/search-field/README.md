## Search Field

Filter a list in place. The field owns typing and clearing; you own the query, the filtering and the empty state.

```tsx
import { useState } from 'react';
import { SearchField } from '@arcanearts/react';

const [query, setQuery] = useState('');
<SearchField label="Search people" value={query} onChange={setQuery} />
```

### Props

| Prop | Default | Use |
| --- | --- | --- |
| `label` | required | Accessible name of the field and its search landmark, and the text of the expandable trigger. |
| `value`, `onChange` | required | The controlled query. Typing, the clear button, Escape and an agent's `setValue` all call `onChange`. |
| `onSearch` | none | Runs on Enter. Omit it for live filtering. |
| `placeholder` | `label` | Hint text inside the empty field. |
| `mode` | `inline` | `expandable` shows a Search button until the field has text. |

### Behavior

- The clear button appears only while there's text. It empties the field and keeps focus in it.
- Escape empties a filled field first. A second Escape closes an expandable field and returns focus to its button. Inside a dialog, the dialog closes only once the field is empty.
- Match whole terms against the fields people know, such as name and role, and show a useful empty state with a way out, as this example does with **Clear search**.

### Built on UI SDK

The field is UI SDK's `Input`, `InputGroup` and `InputClear`, styled with Arcane tokens. The SDK supplies the clear button, Escape-to-clear, focus return and change reasons, which the component previously duplicated. When an app creates a UI SDK agent bridge, the field appears by its label with `setValue` and `clear` actions that go through the same `onChange`.
