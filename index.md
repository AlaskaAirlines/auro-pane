<!--
 THIS PAGE'S CONTENT SHOULD BE KEPT MINIMAL.
 ONLY ADD EXAMPLES THAT ARE TRULY NECESSARY FOR THE INDEX PAGE — THE BASIC EXAMPLE IS USUALLY ENOUGH.
 ALL OTHER EXAMPLES SHOULD GO IN docs/pages/examples.md.
-->

# Pane

<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../docs/partials/description.md) -->
<!-- The below content is automatically added from ./../docs/partials/description.md -->
`<auro-pane>` is an [HTML custom element](https://developer.mozilla.org/en-US/docs/Web/Web_Components/Using_custom_elements) that shows a date and an optional price as a button, so people can compare and choose nearby travel dates.
<!-- AURO-GENERATED-CONTENT:END -->

## Use cases

<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../docs/partials/useCases.md) -->
<!-- The below content is automatically added from ./../docs/partials/useCases.md -->
Use `<auro-pane>` when people need to:

* Select a date to see available flight options
* See multiple dates with price and availability information
<!-- AURO-GENERATED-CONTENT:END -->

## Examples

### Basic

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/basic.html) -->
<!-- The below content is automatically added from ./../apiExamples/basic.html -->
<auro-pane date="2025-09-20"></auro-pane>
<auro-pane date="2025-09-21" selected></auro-pane>
<auro-pane date="2025-09-22" disabled></auro-pane>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/basic.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/basic.html -->

<pre class="language-html"><code class="language-html">&lt;auro-pane date="2025-09-20"&gt;&lt;/auro-pane&gt;
&lt;auro-pane date="2025-09-21" selected&gt;&lt;/auro-pane&gt;
&lt;auro-pane date="2025-09-22" disabled&gt;&lt;/auro-pane&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>
 