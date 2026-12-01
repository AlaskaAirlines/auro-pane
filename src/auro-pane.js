// Copyright (c) 2025 Alaska Airlines. All right reserved. Licensed under the Apache-2.0 license
// See LICENSE in the project root for license information.

// ---------------------------------------------------------------------

/* eslint-disable jsdoc/no-undefined-types, prefer-destructuring, object-property-newline */

import { AuroDependencyVersioning } from "@aurodesignsystem/auro-library/scripts/runtime/dependencyTagVersioning.mjs";
import AuroLibraryRuntimeUtils from "@aurodesignsystem/auro-library/scripts/utils/runtimeUtils.mjs";

import { format } from "date-fns";
import { LitElement } from "lit";
import { html } from "lit/static-html.js";
import { classMap } from "lit/directives/class-map.js";
import { ifDefined } from "lit/directives/if-defined.js";

import { AuroDatetime } from "@aurodesignsystem/auro-datetime/class";
import datetimeVersion from "./datetimeVersion.js";

import colorCss from "./styles/color.scss";
import styleCss from "./styles/style.scss";
import tokensCss from "./styles/tokens.scss";

// See https://git.io/JJ6SJ for "How to document your components using JSDoc"
/**
 * A button that shows a date and an optional price, so people can compare and choose nearby travel dates.
 *
 * **Key capabilities**
 * - **Shows a price**: Set `price` to show a fare below the date, such as `$500`.
 * - **Marks the chosen date**: Set `selected` to fill the pane with the highlight color.
 * - **Turns off dates people can't choose**: Set `disabled` to mute the pane and stop it from being clicked.
 *
 * @example
 * <auro-pane date="2025-09-20" price="$500"></auro-pane>
 *
 * @summary A date button with an optional price, for comparing and choosing nearby travel dates.
 * @cssprop --ds-auro-pane-border-color - Color of the pane's border. Doesn't currently apply when the pane is selected or has focus.
 * @cssprop --ds-auro-pane-boxshadow-color - Color of the inner ring shown when a selected pane has focus.
 * @cssprop --ds-auro-pane-container-color - Background color of the pane. Doesn't currently apply when the pane is hovered, selected, or disabled.
 * @cssprop --ds-auro-pane-day-of-week-text-color - Text color of the day of the week. Doesn't currently apply when the pane is selected or disabled.
 * @cssprop --ds-auro-pane-date-text-color - Text color of the month and day. Doesn't currently apply when the pane is selected or disabled.
 * @cssprop --ds-auro-pane-price-text-color - Text color of the price. Doesn't currently apply when the pane is selected or disabled.
 * @cssprop --ds-auro-pane-price-empty-text-color - Text color of the `--` shown when `price` is empty. Doesn't currently apply when the pane is selected or disabled.
 * @customElement auro-pane
 */
export class AuroPane extends LitElement {
  constructor() {
    super();

    this._initializeDefaults();
  }

  _initializeDefaults() {
    this.ariaHidden = false;
    this.disabled = false;
    this.selected = false;

    const versioning = new AuroDependencyVersioning();

    /** @private */
    this.runtimeUtils = new AuroLibraryRuntimeUtils();

    /** @private */
    this.datetimeTag = versioning.generateTag(
      "auro-datetime",
      datetimeVersion,
      AuroDatetime
    );
  }

  static get properties() {
    return {
      /**
       * Hides the pane from screen readers by setting `aria-hidden="true"` on the inner `<button>` element. Only a bare `aria-hidden` or a value of `true` (ignoring letter case and surrounding spaces) hides it; any other value, such as `false`, leaves it visible. When using it, also set `tIndex="-1"`, so keyboard users can't reach a pane that screen readers don't announce.
       */
      ariaHidden: {
        type: Boolean,
        attribute: "aria-hidden",
        // Only "true" or a bare attribute hides the pane. Any other value, such as
        // "false" or a framework's "undefined", leaves it visible, because hiding
        // content by mistake is worse for screen reader users than exposing it.
        // ARIA treats a bare attribute as not hidden; it hides here for backward
        // compatibility with the documented <auro-pane aria-hidden> usage.
        converter: {
          fromAttribute: (value) => {
            if (value === null) {
              return false;
            }
            const normalized = value.trim().toLowerCase();
            return normalized === "" || normalized === "true";
          },
        },
      },

      /**
       * Sets the date the pane shows, in `yyyy-mm-dd` format, such as `2025-09-20`. Uses today's date when not set. A value that isn't three numbers separated by hyphens throws an error.
       */
      date: { type: String },

      /**
       * Turns the pane off. A disabled pane is shown in muted colors and can't be clicked or reached with the keyboard.
       */
      disabled: { type: Boolean, reflect: true },

      /**
       * Sets the price shown below the date, such as `$500`. Shows the text as written, or `--` when the value is empty.
       */
      price: { type: String },

      /**
       * Marks the pane as the chosen date by filling it with the highlight color. Screen readers don't currently announce the selected state.
       */
      selected: { type: Boolean, reflect: true },

      /**
       * Deprecated: Remove `sm`, because it no longer changes the pane.
       * @deprecated Remove `sm`, because it no longer changes the pane.
       */
      sm: { type: Boolean },

      /**
       * Deprecated: Use `tIndex` instead.
       * Sets the pane's position in the keyboard tab order, but setting the `tabindex` attribute to `0` or higher also makes `<auro-pane>` itself a separate, unlabeled tab stop. A value of `0` isn't currently passed to the inner button.
       * @deprecated Use `tIndex` instead.
       */
      tabIndex: { type: Number, attribute: "tabindex" },

      /**
       * Sets the pane's position in the keyboard tab order, such as `-1` to skip it when tabbing (the inner `<button>` element's `tabindex`). Use it instead of `tabindex`, so keyboard users reach each pane only once.
       */
      tIndex: { type: Number, attribute: "tindex" },
    };
  }

  static get styles() {
    return [styleCss, colorCss, tokensCss];
  }

  /**
   * Registers the element with the browser under a tag name.
   * @param {string} [name="auro-pane"] - The tag name to register the element under.
   *
   * @example
   * AuroPane.register("custom-pane") // registers the element as <custom-pane>
   *
   */
  static register(name = "auro-pane") {
    AuroLibraryRuntimeUtils.prototype.registerComponent(name, AuroPane);
  }

  firstUpdated() {
    // Add the tag name as an attribute if it is different than the component name
    this.runtimeUtils.handleComponentTagRename(this, "auro-pane");
  }

  /**
   * Converts the `date` value, or today's date when it isn't set, to an ISO date string in UTC.
   * @private
   * @returns {String} The date as an ISO string.
   * @throws {Error} If the date isn't three numbers separated by hyphens.
   */
  isoDateString() {
    let date = format(new Date(Date.now()), "yyyy-MM-dd");

    if (this.date) {
      date = this.date;
    }

    const parts = date.split("-").map(Number);
    const DATE_PARTS_LENGTH = 3;
    if (
      parts.length !== DATE_PARTS_LENGTH ||
      parts.some((num) => Number.isNaN(num))
    ) {
      throw new Error("Invalid date format: expected 'yyyy-MM-dd'");
    }

    const [year, month, day] = parts;

    return new Date(Date.UTC(year, month - 1, day)).toISOString();
  }

  /**
   * Creates the price element, or nothing when `price` isn't set.
   * @private
   * @param {Object} priceClasses - The CSS classes to apply to the price element.
   * @returns {TemplateResult} The price template, or an empty template when `price` isn't set.
   */
  getPrice(priceClasses) {
    if (this.price !== undefined) {
      let displayPrice = this.price;

      if (this.price === "") {
        displayPrice = "--";
      }

      return html`<span class="${classMap(priceClasses)}" part="price-slot">${displayPrice}</span>`;
    }

    return html``;
  }

  /**
   * Moves focus to the pane's inner `<button>` element. Does nothing when the pane is `disabled`, because a disabled button can't take focus.
   */
  focus() {
    this.renderRoot.querySelector("button").focus();
  }

  render() {
    const PRICE_LENGTH_THRESHOLD = 6;
    const isPriceLong =
      this.price && this.price.length > PRICE_LENGTH_THRESHOLD;
    const isPriceEmpty = this.price === "";

    // Base classes shared by all variants
    const baseButtonClasses = {
      pane: true,
      isSelected: this.selected,
      "pane--disabled": this.disabled,
      "pane-priced": this.price !== undefined,
    };

    const baseDayOfTheWeekClasses = {
      dayOfTheWeek: true,
      child: true,
    };

    const baseDateClasses = {
      date: true,
    };

    const basePriceClasses = {
      price: true,
      child: true,
      "price--empty": isPriceEmpty,
    };

    const variantClasses = {
      button: {
        ...baseButtonClasses,
      },
      dayOfTheWeek: {
        ...baseDayOfTheWeekClasses,
        "body-default": true,
      },
      date: {
        ...baseDateClasses,
        "body-sm": true,
      },
      price: {
        ...basePriceClasses,
        "body-sm": !isPriceLong,
        "body-xs": isPriceLong,
      },
    };

    // auro-datetime reads a plain yyyy-mm-dd value as a calendar date, so the
    // pane shows the same day in every time zone.
    const dateValue = this.isoDateString().slice(0, "yyyy-mm-dd".length);

    // tIndex wins, including 0. The deprecated tabIndex keeps its old behavior,
    // which skips 0.
    let buttonTabIndex;
    if (Number.isFinite(this.tIndex)) {
      buttonTabIndex = this.tIndex;
    } else if (this.tabIndex) {
      buttonTabIndex = this.tabIndex;
    }

    return html`
      <button
        class="${classMap(variantClasses.button)}"
        ?disabled="${this.disabled}"
        tabindex="${ifDefined(buttonTabIndex)}"
        aria-hidden="${ifDefined(this.ariaHidden ? "true" : undefined)}">
        <span class="${classMap(variantClasses.dayOfTheWeek)}">
          <${this.datetimeTag} type="weekday" weekday="short" value="${dateValue}"></${this.datetimeTag}>
        </span>
        <span class="${classMap(variantClasses.date)}">
          <${this.datetimeTag} type="month" month="short" value="${dateValue}"></${this.datetimeTag}>
          <${this.datetimeTag} type="day" value="${dateValue}"></${this.datetimeTag}>
        </span>
        ${this.getPrice(variantClasses.price)}
      </button>
    `;
  }
}
