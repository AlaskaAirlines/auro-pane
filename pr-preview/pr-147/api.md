<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../docs/api.md) -->
<!-- The below content is automatically added from ./../docs/api.md -->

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
| tIndex     | tindex      |           | number  |         | Sets the pane's position in the keyboard tab order, such as `-1` to skip it when tabbing (the inner `<button>` element's `tabindex`). Use it instead of `tabindex`, so keyboard users reach each pane only once.                                                                                                                                                                |
| sm         | sm          |           | boolean |         | Deprecated: Remove `sm`, because it no longer changes the pane.                                                                                                                                                                                                                                                                                                                 |
| tabIndex   | tabindex    |           | number  |         | Deprecated: Use `tIndex` instead.<br>Sets the pane's position in the keyboard tab order, but setting the `tabindex` attribute to `0` or higher also makes `<auro-pane>` itself a separate, unlabeled tab stop. A value of `0` isn't currently passed to the inner button.                                                                                                       |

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
<!-- AURO-GENERATED-CONTENT:END -->

## Basic

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/basicSingle.html) -->
<!-- The below content is automatically added from ./../apiExamples/basicSingle.html -->
<auro-pane date="2025-09-20"></auro-pane>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/basicSingle.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/basicSingle.html -->

<pre class="language-html"><code class="language-html">&lt;auro-pane date="2025-09-20"&gt;&lt;/auro-pane&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

## Property and attribute examples

### ARIA hidden

Hides the pane from screen readers by setting `aria-hidden="true"` on the inner `<button>` element. Only a bare `aria-hidden` or a value of `true` (ignoring letter case and surrounding spaces) hides it; any other value, such as `false`, leaves it visible. When using it, also set `tIndex="-1"`, so keyboard users can't reach a pane that screen readers don't announce.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=../apiExamples/aria-hidden.html) -->
<!-- The below content is automatically added from ../apiExamples/aria-hidden.html -->
<auro-pane aria-hidden tIndex="-1"></auro-pane>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=../apiExamples/aria-hidden.html) -->
<!-- The below code snippet is automatically added from ../apiExamples/aria-hidden.html -->

<pre class="language-html"><code class="language-html">&lt;auro-pane aria-hidden tIndex="-1"&gt;&lt;/auro-pane&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Date

Sets the date the pane shows, in `yyyy-mm-dd` format, such as `2025-09-20`. Uses today's date when not set. A value that isn't three numbers separated by hyphens throws an error.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=../apiExamples/date.html) -->
<!-- The below content is automatically added from ../apiExamples/date.html -->
<auro-pane date="2025-09-20"></auro-pane>
<auro-pane></auro-pane>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=../apiExamples/date.html) -->
<!-- The below code snippet is automatically added from ../apiExamples/date.html -->

<pre class="language-html"><code class="language-html">&lt;auro-pane date="2025-09-20"&gt;&lt;/auro-pane&gt;
&lt;auro-pane&gt;&lt;/auro-pane&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Disabled

Turns the pane off. A disabled pane is shown in muted colors and can't be clicked or reached with the keyboard.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=../apiExamples/disabled.html) -->
<!-- The below content is automatically added from ../apiExamples/disabled.html -->
<auro-pane date="2025-09-20" price="$500" disabled></auro-pane>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=../apiExamples/disabled.html) -->
<!-- The below code snippet is automatically added from ../apiExamples/disabled.html -->

<pre class="language-html"><code class="language-html">&lt;auro-pane date="2025-09-20" price="$500" disabled&gt;&lt;/auro-pane&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Price

Sets the price shown below the date, such as `$500`. Shows the text as written, or `--` when the value is empty.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=../apiExamples/price.html) -->
<!-- The below content is automatically added from ../apiExamples/price.html -->
<auro-pane price="$500"></auro-pane>
<auro-pane price=""></auro-pane>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=../apiExamples/price.html) -->
<!-- The below code snippet is automatically added from ../apiExamples/price.html -->

<pre class="language-html"><code class="language-html">&lt;auro-pane price="$500"&gt;&lt;/auro-pane&gt;
&lt;auro-pane price=""&gt;&lt;/auro-pane&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Selected

Marks the pane as the chosen date by filling it with the highlight color. Screen readers don't currently announce the selected state.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=../apiExamples/selected.html) -->
<!-- The below content is automatically added from ../apiExamples/selected.html -->
<auro-pane selected></auro-pane>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=../apiExamples/selected.html) -->
<!-- The below code snippet is automatically added from ../apiExamples/selected.html -->

<pre class="language-html"><code class="language-html">&lt;auro-pane selected&gt;&lt;/auro-pane&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Small

Deprecated: Remove `sm`, because it no longer changes the pane.

### Tab order

Use `tIndex` to set the pane's position in the keyboard tab order, such as `-1` to skip it when tabbing (the inner `<button>` element's `tabindex`).

Deprecated: Use `tIndex` instead of `tabindex`. A `tabindex` of `0` or higher also makes `<auro-pane>` itself a separate, unlabeled tab stop, so keyboard users reach the pane twice.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=../apiExamples/tabindex.html) -->
<!-- The below content is automatically added from ../apiExamples/tabindex.html -->
<auro-pane date="2025-09-20" tIndex="0"></auro-pane>
<auro-pane date="2025-09-21" tIndex="-1"></auro-pane>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=../apiExamples/tabindex.html) -->
<!-- The below code snippet is automatically added from ../apiExamples/tabindex.html -->

<pre class="language-html"><code class="language-html">&lt;auro-pane date="2025-09-20" tIndex="0"&gt;&lt;/auro-pane&gt;
&lt;auro-pane date="2025-09-21" tIndex="-1"&gt;&lt;/auro-pane&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

## Method examples

### Focus

Sets focus to the inner button.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=../apiExamples/focus.html) -->
<!-- The below content is automatically added from ../apiExamples/focus.html -->
<auro-button id="focusExampleBtn">Focus pane</auro-button>
<br />
<auro-pane id="focusExample" date="2025-09-20"></auro-pane>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=../apiExamples/focus.html) -->
<!-- The below code snippet is automatically added from ../apiExamples/focus.html -->

<pre class="language-html"><code class="language-html">&lt;auro-button id="focusExampleBtn"&gt;Focus pane&lt;/auro-button&gt;
&lt;br /&gt;
&lt;auro-pane id="focusExample" date="2025-09-20"&gt;&lt;/auro-pane&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
<!-- AURO-GENERATED-CONTENT:START (CODE:src=../apiExamples/focus.js) -->
<!-- The below code snippet is automatically added from ../apiExamples/focus.js -->

<pre class="language-js"><code class="language-js">export function focusExample() {
  const focusExample = document.querySelector("#focusExample");
  const focusExampleBtn = document.querySelector("#focusExampleBtn");
&#10;  focusExampleBtn.addEventListener("click", () =&gt; {
    focusExample.focus();
  });
}</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

## Common usage patterns

### Date and price

Shows the default, selected, and disabled states with both `date` and `price` set, plus a long price that uses smaller text.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=../apiExamples/date-and-price.html) -->
<!-- The below content is automatically added from ../apiExamples/date-and-price.html -->
<auro-pane date="2025-09-20" price="$500"></auro-pane>
<auro-pane date="2025-09-21" price="$501" selected="true"></auro-pane>
<auro-pane date="2025-09-22" price="$480" disabled="true"></auro-pane>
<auro-pane date="2025-09-23" price="$999,999"></auro-pane> <!-- Prices over 6 characters use smaller text -->
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=../apiExamples/date-and-price.html) -->
<!-- The below code snippet is automatically added from ../apiExamples/date-and-price.html -->

<pre class="language-html"><code class="language-html">&lt;auro-pane date="2025-09-20" price="$500"&gt;&lt;/auro-pane&gt;
&lt;auro-pane date="2025-09-21" price="$501" selected="true"&gt;&lt;/auro-pane&gt;
&lt;auro-pane date="2025-09-22" price="$480" disabled="true"&gt;&lt;/auro-pane&gt;
&lt;auro-pane date="2025-09-23" price="$999,999"&gt;&lt;/auro-pane&gt; &lt;!-- Prices over 6 characters use smaller text --&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

## Restyle with CSS custom properties

Restyle the pane by changing the values of these CSS custom properties.

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../src/styles/tokens.scss) -->
<!-- The below code snippet is automatically added from ./../src/styles/tokens.scss -->

<pre class="language-scss"><code class="language-scss">@use "@aurodesignsystem/design-tokens/dist/themes/alaska/SCSSVariables--alaska" as v;
&#10;:host {
  --ds-auro-pane-border-color: var(--ds-basic-color-border-subtle, #{v.$ds-basic-color-border-subtle});
  --ds-auro-pane-boxshadow-color: var(--ds-advanced-color-boolean-indicator, #{v.$ds-advanced-color-boolean-indicator});
  --ds-auro-pane-container-color: var(--ds-advanced-color-boolean-isfalse, #{v.$ds-advanced-color-boolean-isfalse});
  --ds-auro-pane-day-of-week-text-color: var(--ds-basic-color-texticon-default, #{v.$ds-basic-color-texticon-default});
  --ds-auro-pane-date-text-color: var(--ds-basic-color-texticon-muted, #{v.$ds-basic-color-texticon-muted});
  --ds-auro-pane-price-text-color: var(--ds-advanced-color-shared-text-accent, #{v.$ds-advanced-color-shared-text-accent});
  --ds-auro-pane-price-empty-text-color: var(--ds-basic-color-texticon-muted, #{v.$ds-basic-color-texticon-muted});
}</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
