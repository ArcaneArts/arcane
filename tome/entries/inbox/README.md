## Inbox

A small mail client composed only from public components: `AdaptiveNavigation` for folders, `SearchField` and `Selector` to narrow the list, `ListTile` rows with `MenuTarget` and `Menu` for actions, `AdaptiveDialog` for the open message, `ConfirmDialog` for the one irreversible action, and `EmptyState` when nothing is left. All mail is sample data in local state; nothing leaves the page.

### Try it

1. Choose **Unread** at the top of the screen. The list and the count update, and Archive shows *No unread messages in Archive* with a **Show all** button.
2. Search for `proofs`, then press Escape to clear the search. A search with no results offers **Clear search**.
3. Open a message. It's marked read and opens as a dialog on wide screens and a bottom sheet at phone width. Escape, the close button, an outside tap or a downward swipe close it; focus returns to the row.
4. Right-click or touch and hold a row, or press its More button. All three show the same actions as the open message's buttons. ⌘E or Ctrl+E archives a focused inbox row.
5. Move a message to Trash, open **Trash**, and choose **Delete forever**. Only the confirm button deletes; Escape, an outside tap or a swipe cancel.
6. Narrow the window. Below 36 rem of screen width, the sidebar becomes bottom tabs (or a drawer, per **Phone navigation**), keeping the same folder selected.

### How it's built

- **One state owner.** `InboxScreen` holds the messages, folder, query, filter and open message. Every control calls back into it; nothing keeps a copy.
- **One action list.** `actionsFor(message)` builds the actions once. The row's `Menu`, its `MenuTarget` context menu and the detail buttons all render that list, so labels, order and behavior match everywhere.
- **Width, not device.** `AdaptiveNavigation` switches on its own container width, so the screen also works in a narrow split view.
- **Reversible by default.** Archive, Move to Trash and Move to Inbox act at once and say what happened in the status line. Only Delete forever asks first.
- **Focus.** Opening a message focuses its title. Closing returns focus to the row; if the row has gone, for example after archiving, focus moves to the message count above the list via `returnFocus`.

When you open a folder, its message rows enter in order with a short, capped delay. Each message keeps its identity when you search or star it. Keyboard focus reveals a row immediately, and reduced motion shows the entire group at once.

### Parameters

`Message previews` adds the first line of each message. `Unread count` shows the inbox badge. `Start with an empty inbox` begins with the empty state. `Phone navigation` picks bottom tabs or a drawer at phone width. **Reset** restores the sample mail, folder, search, filter and settings.

### SDK-backed behavior

**Search mail** is UI SDK's input group, and **Show** is UI SDK's segmented control. Both call the same `setQuery` and `setShow` whether a person types or clicks, or a browser agent calls `setValue`. Tome lets a browser agent use only those two controls, only while this preview is visible. Rows, menus, dialogs and folder buttons stay native or Radix, and stay with the person.
