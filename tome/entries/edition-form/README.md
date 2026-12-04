## Edition Form

Enter a title, add an optional proof note, and choose whether to include a cover. Review shows the values before saving. Back returns to the same draft. Saving updates the preview's status without calling a server.

`review` defaults to `true`. Turn it off to submit directly. `requireNotes` defaults to `false`. A title is always required. On an invalid submit, the example focuses the first field with an error and associates its message with the input. Focus moves to the review heading on entry and returns to the title field on exit.

The runnable example composes Section, Form Field, and Action Button. Typed React state owns field values, including the nested `print` object. A native form owns submission. This replaces the keyed provider and field listeners from `lib/component/form/field.dart` and `lib/component/form/provider.dart`; the application owns persistence.
