## Search Field

Show a search box inline or behind a button. Keep filtering and result announcements in the caller.

### API

- `label`: accessible input name and the expandable trigger's label.
- `value` and `onChange`: controlled query and its change callback.
- `onSearch`: optional Enter handler. Omit it to leave form submission to the browser.
- `placeholder`: defaults to the label.
- `mode`: `inline` (default) or `expandable`.

Opening the expandable field focuses the input. Clear keeps focus in the input. Escape clears the query; a second Escape closes an expandable field and restores focus to its trigger. Ports `SearchBox` and `SearchButton` from `lib/component/input/search.dart`.
