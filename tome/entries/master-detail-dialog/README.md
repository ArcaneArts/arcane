## Master Detail Dialog

Pass `title`, `description`, `open`, `onOpenChange`, and `items`. Each item has an `id`, a `label`, and `children` for its detail panel. Items may also provide an `icon` and a short `description`. A `trigger` button is optional. `initialItem` selects an ID for the desktop view; the first item is the default. `hideSingle` defaults to `true` and skips the list when there is only one item.

Desktop shows the list and detail side by side. At 640 px or less, selecting an item replaces the list and focuses the detail heading. Back to list restores focus to the selected item. Enter or Space activates a list button. Escape closes the dialog. Item panels remount when the selection changes, so keep edits you want to retain in the caller, as the example does for the cover switch.

Replaces `MasterDetailDialog` and `MasterDetailTab` in `lib/component/dialog/master_detail_dialog.dart`. Phone navigation changes the panel in place rather than opening a second route.
