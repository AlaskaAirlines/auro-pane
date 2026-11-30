# auro-pane

A button that shows a date and an optional price, so people can compare and choose nearby travel dates.

**Key capabilities**
- **Shows a price**: Set `price` to show a fare below the date, such as `$500`.
- **Marks the chosen date**: Set `selected` to fill the pane with the highlight color.
- **Turns off dates people can't choose**: Set `disabled` to mute the pane and stop it from being clicked.

### Properties and attributes

| Properties | Attributes  | Modifiers | Type    | Default | Description                                                                                                                                                                                                                                                                                                                                                                     |
| ---------- | ----------- | --------- | ------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ariaHidden | aria-hidden |           | boolean |         | Hides the pane from screen readers by setting `aria-hidden="true"` on the inner `<button>` element. Only a bare `aria-hidden` or a value of `true` (ignoring letter case and surrounding spaces) hides it; any other value, such as `false`, leaves it visible. When using it, also set `tIndex="-1"`, so keyboard users can't reach a pane that screen readers don't announce. |
| date       | date        |           | string  |         | Sets the date the pane shows, in `yyyy-mm-dd` format, such as `2025-09-20`. Uses today's date when not set. A value that isn't three numbers separated by hyphens throws an error.                                                                                                                                                                                              |
| disabled   | disabled    |           | boolean |         | Turns the pane off. A disabled pane is shown in muted colors and can't be clicked or reached with the keyboard.                                                                                                                                                                                                                                                                 |
| price      | price       |           | string  |         | Sets the price shown below the date, such as `$500`. Shows the text as written, or `--` when the value is empty.                                                                                                                                                                                                                                                                |
| selected   | selected    |           | boolean |         | Marks the pane as the chosen date by filling it with the highlight color. Screen readers don't currently announce the selected state.                                                                                                                                                                                                                                           |
| tIndex     | tIndex      |           | number  |         | Sets the pane's position in the keyboard tab order, such as `-1` to skip it when tabbing (the inner `<button>` element's `tabindex`). Use it instead of `tabindex`, so keyboard users reach each pane only once.                                                                                                                                                                |
| sm         | sm          |           | boolean |         | Deprecated: Remove `sm`, because it no longer changes the pane.                                                                                                                                                                                                                                                                                                                 |
| tabIndex   | tabIndex    |           | number  |         | Deprecated: Use `tIndex` instead.<br>Sets the pane's position in the keyboard tab order, but setting the `tabindex` attribute to `0` or higher also makes `<auro-pane>` itself a separate, unlabeled tab stop. A value of `0` isn't currently passed to the inner button.                                                                                                       |

### Methods

| Name     | Parameters                                                    | Return | Description                                                                                                                               |
| -------- | ------------------------------------------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| focus    | None                                                          |        | Moves focus to the pane's inner `<button>` element. Does nothing when the pane is `disabled`, because a disabled button can't take focus. |
| register | `name` (string) - The tag name to register the element under. |        | Registers the element with the browser under a tag name.                                                                                  |

### CSS custom properties

| Name                                  | Description                                                                                                        |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| --ds-auro-pane-border-color           | Color of the pane's border. Doesn't currently apply when the pane is selected or has focus.                        |
| --ds-auro-pane-boxshadow-color        | Color of the inner ring shown when a selected pane has focus.                                                      |
| --ds-auro-pane-container-color        | Background color of the pane. Doesn't currently apply when the pane is hovered, selected, or disabled.             |
| --ds-auro-pane-day-of-week-text-color | Text color of the day of the week. Doesn't currently apply when the pane is selected or disabled.                  |
| --ds-auro-pane-date-text-color        | Text color of the month and day. Doesn't currently apply when the pane is selected or disabled.                    |
| --ds-auro-pane-price-text-color       | Text color of the price. Doesn't currently apply when the pane is selected or disabled.                            |
| --ds-auro-pane-price-empty-text-color | Text color of the `--` shown when `price` is empty. Doesn't currently apply when the pane is selected or disabled. |