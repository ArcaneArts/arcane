# Legacy migration map

The baseline is `b7f6df7` on `legacy`. Paths below are relative to `lib/` at that revision. `lib/arcane.dart` identifies the public API. The inventory also checks the handwritten `lib/component/` and `lib/util/` trees, including `DialogCommand` and `Flow`, which the barrel does not export. The legacy example's home, settings, and showcase use these same components. `arcane_docs/lib/` describes installation and theme setup rather than a separate set of widgets.

Every shipped outcome links to its standalone Tome documentation. Where several legacy wrappers share a React export, its example demonstrates the variants. Generated `arcane_shadcn` code and private rendering helpers are not separate ports.

## Shipped

| Legacy source | React export and Tome entry |
| --- | --- |
| `component/input/cycle_button.dart` | [Cycle Button](entries/cycle-button/README.md), `CycleButton` |
| `component/layout/fancy_progress.dart` | [Fancy Progress](entries/fancy-progress/README.md), `FancyProgress` |
| `component/view/expander.dart` | [Expander](entries/expander/README.md), `Expander` |
| `component/shaders/arcane_blur.dart` | [Edge Blur](entries/edge-blur/README.md), `EdgeBlur`. Composites several CSS blur strengths and separates contrast tint. |

## Layout and display

| Legacy source | Intended outcome |
| --- | --- |
| `component/layout/flow.dart`, `component/support/maybe_stack.dart` | [Flow](entries/flow/README.md), `Flow`. Row, column, wrap and overlapping stack. |
| `component/layout/gutter.dart`, `component/support/switch_size.dart` | [Gutter](entries/gutter/README.md), `Gutter`. Responsive inline padding; CSS container queries replace Flutter viewport-based layout switching. |
| `component/layout/fancy_icon.dart` | [Fancy Icon](entries/fancy-icon/README.md), `FancyIcon`. Themed, tinted tile. |
| `component/view/center_body.dart` | [Empty State](entries/empty-state/README.md), `EmptyState`. Centered icon, message, and optional action. |
| `component/layout/button_panel.dart` | [Button Panel](entries/button-panel/README.md), `ButtonPanel`. Group labeled actions. |
| `component/layout/form_header.dart`, `component/form/field_wrapper.dart` | [Form Field](entries/form-field/README.md), `FormField`. Shared label, description, input and multiline variants, and validation. |
| `component/layout/section.dart` | [Section](entries/section/README.md), `Section`. Sticky or inline, with optional disclosure and Edge Blur. |
| `component/layout/tabs.dart`, `util/fixed_tabs.dart` | [Tabbed](entries/tabbed/README.md), `Tabbed`. Both placements and optional kept-mounted panels. |
| `component/delegate/card.dart`, `component/view/card_section.dart` | [Card](entries/card/README.md), `Card`. Soft, outline and dashed variants with leading/trailing content. |
| `component/view/tile.dart`, `util/glass_magic_tile.dart` | [Tile](entries/tile/README.md), `Tile`. Plain, action, switch, mixed checkbox, and glass variants. |
| `component/view/logo.dart` | [Arcane Arts Logo](entries/arcane-arts-logo/README.md), `ArcaneArtsLogo`. Original vector artwork, sizing, tint and text alternative. |

## Inputs and fields

| Legacy source | Intended outcome |
| --- | --- |
| `component/form/field.dart`, `component/form/provider.dart` | [Edition Form](entries/edition-form/README.md) composes `Section`, `FormField` and `ActionButton`. Typed nested data, validation and a review step replace Flutter provider and listener adapters. |
| `component/form/node/bool.dart`, `component/form/node/color.dart`, `component/form/node/date.dart`, `component/form/node/enum.dart`, `component/form/node/string.dart`, `component/form/node/time.dart` | [Form Field](entries/form-field/README.md), `FormField`, and [Selector](entries/selector/README.md), `Selector`. Switch, checkbox, color, date, time, choice, single-line, and multiline variants. |
| `component/input/icon_button.dart`, `util/underline_text_button.dart` | [Action Button](entries/action-button/README.md), `ActionButton`. Icon-only and inline text variants, disabled and pressed states. |
| `component/input/fab.dart` | [Floating Actions](entries/floating-actions/README.md), `FloatingActions`, and Action Button for a single command. |
| `component/input/mutable_text.dart` | [Editable Text](entries/editable-text/README.md), `EditableText`. Edit, save, cancel and focus restoration. |
| `component/input/search.dart` | [Search Field](entries/search-field/README.md), `SearchField`. Inline and expandable modes, query update and clear. |
| `component/input/selector.dart`, `component/layout/radio_cards.dart` | [Selector](entries/selector/README.md), `Selector`. Native picker and inline radio cards. |
| `component/input/popup_menu.dart`, `component/support/delete_icon_button.dart`, `component/support/delete_menu_button.dart` | [Action Menu](entries/action-menu/README.md), `ActionMenu`, and [Confirm Dialog](entries/confirm-dialog/README.md), `ConfirmDialog`. Confirmation from a menu item or icon-only button. |

## Dialogs, navigation and screens

| Legacy source | Intended outcome |
| --- | --- |
| `component/dialog/dialog.dart`, `component/dialog/dialogs.dart`, `component/dialog/confirm.dart`, `component/dialog/confirm_text.dart` | [Adaptive Dialog](entries/adaptive-dialog/README.md), `AdaptiveDialog`, and [Confirm Dialog](entries/confirm-dialog/README.md), `ConfirmDialog`. Labeled actions, adaptive placement, and optional typed verification. React state replaces the launcher facade. |
| `component/dialog/text.dart`, `component/dialog/email.dart` | [Prompt Dialog](entries/prompt-dialog/README.md), `PromptDialog`. Text, multiline, email and masked fields. |
| `component/dialog/date.dart`, `component/dialog/date_multi.dart`, `component/dialog/date_range.dart`, `component/dialog/time.dart` | [Date Time Dialog](entries/date-time-dialog/README.md), `DateTimeDialog`. Native single, multiple, range and time inputs with optional seconds. |
| `component/dialog/command.dart` | [Command Menu](entries/command-menu/README.md), `CommandMenu`. Keyword filtering, disabled options, and arrow-key selection. |
| `component/dialog/master_detail_dialog.dart` | [Master Detail Dialog](entries/master-detail-dialog/README.md), `MasterDetailDialog`. Sidebar or in-place detail view, with focus return. |
| `component/dialog/menus.dart`, `util/shortcuts.dart`, `component/support/shortcuts.dart`, `component/support/gesture.dart` | [Action Menu](entries/action-menu/README.md), `ActionMenu`. Shared grouped items, focus-scoped shortcuts, and contextual actions by right-click, keyboard or touch and hold. |
| `component/dialog/toast.dart` | [Toast Stack](entries/toast-stack/README.md), `ToastStack`. Stackable, dismissible notices with live announcements and configurable placement and timing. |
| `component/view/bar.dart`, `component/navigation/bottom_navigation_bar.dart`, `component/navigation/sidebar.dart`, `component/screen/navigation_screen.dart` | [Adaptive Navigation](entries/adaptive-navigation/README.md) uses collapsible sidebars, rails, drawers and bottom tabs. [Screen Layout](entries/screen-layout/README.md) uses explicit bar slots instead of context injection; compose [Action Menu](entries/action-menu/README.md) and [Action Button](entries/action-button/README.md) for top controls and overflow. |
| `component/screen/abstract_screen.dart`, `component/screen/fill_screen.dart`, `component/screen/sliver_screen.dart` | [Screen Layout](entries/screen-layout/README.md) has pinned header and footer, sidebar, and scroll/fill modes. Browser layout replaces slivers and screen lifecycle helpers. |
| `component/screen/sheet.dart` | [Adaptive Dialog](entries/adaptive-dialog/README.md), `AdaptiveDialog`. The `bottom` placement uses the same focus and dismissal rules as the adaptive sheet. |
| `component/screen/chat_screen.dart` | [Thread View](entries/thread-view/README.md) groups by sender, day, and time gap. Try bubbles or tiles, message actions, loading, empty, and send failure. [Studio Chat](entries/studio-chat/README.md) composes channel navigation and retained message history. |

## Collections, media and effects

| Legacy source | Intended outcome |
| --- | --- |
| `component/collection/collection.dart`, `component/collection/section.dart`, `component/layout/carpet.dart` | [Collection](entries/collection/README.md) uses [Section](entries/section/README.md) for headings and supports list, grid and authored quilt spans. Compose [Refresh Region](entries/refresh-region/README.md) for paging in both directions; CSS grid replaces runtime packing. |
| `component/collection/card_carousel.dart`, `util/parallax_flow_delegate.dart` | [Card Carousel](entries/card-carousel/README.md) uses native scroll snap, edge feathering, keyboard controls, and optional artwork parallax. |
| `util/better_list_view.dart` | [Reorderable List](entries/reorderable-list/README.md) uses constrained move/swap, pointer dragging, and explicit keyboard and touch controls. |
| `component/support/refresher.dart` | [Refresh Region](entries/refresh-region/README.md) uses explicit top and bottom actions, with pending, retry, and end-of-list states. |
| `component/view/data_table.dart`, `component/view/static_table.dart` | [Data Table](entries/data-table/README.md) supports static headers and footers, sortable columns, selection, sizing, pinning, and scrolling. |
| `component/view/image.dart`, `component/support/future_image_provider_builder.dart`, `util/appearance/unicorn.dart` | [Image View](entries/image-view/README.md) supports fit, a blurred low-resolution preview, and fallback. Browsers handle sources and caching; callers can supply a decoded hash image. |
| `component/view/markdown.dart`, `util/force_markdown.dart` | [Markdown View](entries/markdown-view/README.md) renders selectable text, links, code, and tables. Raw HTML is ignored. |
| `component/view/glass.dart`, `util/appearance/surface_effect.dart`, `component/shaders/liquid_glass.dart` | Shared [Glass Surface](entries/glass-surface/README.md), `GlassSurface`: flat, blur, ice, sparkle, and liquid; subtree opt-out. Liquid refracts a supplied image and blurs the live backdrop; web panels do not merge shapes. [The tapered edge example](entries/edge-blur/README.md) uses `EdgeBlur`. |
| `component/shaders/black_hole.dart`, `component/shaders/cascade.dart`, `component/shaders/glyph.dart`, `component/shaders/loader.dart`, `component/shaders/lux.dart`, `util/appearance/shaders.dart` | Shared [Animated Surface](entries/animated-surface/README.md), `AnimatedSurface`. Lens, cascading shapes, glyphs, activity indicator, and moving light presets. SVG and CSS replace the Flutter shader loader; reduced motion shows the resting art. |
| `component/shaders/edge.dart`, `component/shaders/frost.dart`, `component/shaders/invert.dart`, `component/shaders/pixelate.dart`, `component/shaders/pixelate_blur.dart`, `component/shaders/rgb.dart`, `component/shaders/warp.dart` | Shared [Image Effect](entries/image-effect/README.md), `ImageEffect`. Canvas variants process actual pixels; `warp` can be still or animated. Uses images rather than live widget snapshots. |

## Composed examples

The interactive effects on the legacy documentation site (`arcane_docs/lib/custom.dart`) have a [Proof Lab](entries/proof-lab/README.md) screen. It composes `ImageEffect`, `GlassSurface`, `AnimatedSurface`, `MarkdownView`, and `ScreenLayout`. The notes and chat examples inform [Reading Desk](entries/reading-desk/README.md) and [Studio Chat](entries/studio-chat/README.md). The example app (`example/lib/`) uses the navigation and theme primitives covered by [Adaptive Navigation](entries/adaptive-navigation/README.md) and the Tome shell.

## No separate port

| Legacy source | Reason |
| --- | --- |
| `component/support/app.dart`, `util/arcane.dart`, `util/appearance/theme.dart` | Flutter app initializer, global routing and theme infrastructure. The React stylesheet and Tome theme controls replace the defaults, while reusable surface effects belong in the catalog. |
| `component/support/icons.dart` | Flutter icon namespace. Use actual SVG components from Lucide; do not duplicate its catalog. |
| `component/support/sliver.dart` | Flutter scroll protocol and viewport geometry. Fill, scrolling, lists and grids remain in Screen Layout and Collection. |
| `util/tools/extensions.dart`, `util/tools/logging.dart`, `util/promotions.dart` | Dart conveniences, logging, and Arcane promotional content. They are not reusable UI components. |
