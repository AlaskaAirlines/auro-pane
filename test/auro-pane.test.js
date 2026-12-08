import { expect, fixture, html } from "@open-wc/testing";
import { sendKeys } from "@web/test-runner-commands";
import "../src/registered";

describe("auro-pane", () => {
  it("is accessible", async () => {
    const el = await fixture(html`
      <auro-pane date="2020-09-09"></auro-pane>
    `);

    await expect(el).to.be.accessible();
  });

  it("is defined", async () => {
    const el = await !!customElements.get("auro-pane");

    await expect(el).to.be.true;
  });

  const dateTestCases = [
    ["2020-09-09", "Wed Sep 9"],
    ["2020-01-11", "Sat Jan 11"],
    [null, ""],
  ];

  dateTestCases.forEach(async ([date, expected]) => {
    it(`parses ${date} correctly`, async () => {
      const el = await fixture(html`
        <auro-pane date=${date}></auro-pane>
      `);

      if (date === null) {
        const todayExpected = new Date();

        expected = `${todayExpected.toLocaleDateString("en-US", { weekday: "short" })} ${todayExpected.toLocaleDateString("en-US", { month: "short" })} ${todayExpected.toLocaleDateString("en-US", { day: "numeric" })}`;
      }

      expect(getButtonText(el)).to.equal(expected);
    });
  });

  it("displays price when provided", async () => {
    const el = await fixture(html`
      <auro-pane date="2020-09-09" price="$100"></auro-pane>
    `);

    expect(getButtonText(el)).to.equal("Wed Sep 9 $100");
    expect(isPanePricedClassPresent(el)).to.be.true;
  });

  it("displays price when disabled", async () => {
    const el = await fixture(html`
      <auro-pane date="2020-09-09" price="$100" disabled></auro-pane>
    `);

    expect(getButtonText(el)).to.equal("Wed Sep 9 $100");
    expect(isPanePricedClassPresent(el)).to.be.true;
  });

  it("displays two dashes when price attribute is empty", async () => {
    const el = await fixture(html`
      <auro-pane date="2020-09-09" price=""></auro-pane>
    `);

    expect(getButtonText(el)).to.equal("Wed Sep 9 --");
    expect(isPanePricedClassPresent(el)).to.be.true;
  });

  it("sets tIndex and aria-hidden", async () => {
    const el = await fixture(html`
      <auro-pane date="2020-09-09" tIndex="-1" aria-hidden="true"></auro-pane>
    `);

    const button = el.shadowRoot.querySelector("button");
    expect(button.getAttribute("tabindex")).to.equal("-1");
    expect(button.getAttribute("aria-hidden")).to.equal("true");
  });

  it("removes tIndex and aria-hidden when removed from parent", async () => {
    const el = await fixture(html`
      <auro-pane date="2020-09-09" tIndex="-1" aria-hidden="true"></auro-pane>
    `);

    const button = el.shadowRoot.querySelector("button");
    el.removeAttribute("tIndex");
    el.removeAttribute("aria-hidden");
    await el.updateComplete;

    expect(button.hasAttribute("tabindex")).to.be.false;
    expect(button.hasAttribute("aria-hidden")).to.be.false;
  });

  // Only "true" (any case, spaces trimmed) or a bare attribute hides the pane.
  // Every other value falls back to visible.
  [
    ["true", true],
    ["TRUE", true],
    [" true ", true],
    ["", true],
    ["false", false],
    ["FALSE", false],
    [" false ", false],
    ["undefined", false],
    ["null", false],
    ["yes", false],
    ["1", false],
  ].forEach(([value, hidden]) => {
    it(`${hidden ? "hides" : "doesn't hide"} the inner button when aria-hidden="${value}"`, async () => {
      const el = await fixture(html`
        <auro-pane date="2020-09-09" aria-hidden=${value}></auro-pane>
      `);

      const button = el.shadowRoot.querySelector("button");
      expect(el.ariaHidden).to.equal(hidden);
      if (hidden) {
        expect(button.getAttribute("aria-hidden")).to.equal("true");
      } else {
        expect(button.hasAttribute("aria-hidden")).to.be.false;
      }
    });
  });

  it("hides the inner button when aria-hidden has no value", async () => {
    const el = await fixture(html`
      <auro-pane date="2020-09-09" aria-hidden></auro-pane>
    `);

    const button = el.shadowRoot.querySelector("button");
    expect(button.getAttribute("aria-hidden")).to.equal("true");
  });

  it("updates the inner button when aria-hidden changes", async () => {
    const el = await fixture(html`
      <auro-pane date="2020-09-09" aria-hidden="true"></auro-pane>
    `);
    const button = el.shadowRoot.querySelector("button");

    el.setAttribute("aria-hidden", "undefined");
    await el.updateComplete;
    expect(button.hasAttribute("aria-hidden")).to.be.false;

    el.setAttribute("aria-hidden", "");
    await el.updateComplete;
    expect(button.getAttribute("aria-hidden")).to.equal("true");
  });

  [0, -1, 3].forEach((value) => {
    it(`passes tIndex="${value}" to the inner button`, async () => {
      const el = await fixture(html`
        <auro-pane date="2020-09-09" tIndex=${value}></auro-pane>
      `);

      const button = el.shadowRoot.querySelector("button");
      expect(button.getAttribute("tabindex")).to.equal(String(value));
      expect(el.hasAttribute("tabindex")).to.be.false;
    });
  });

  it("removes the inner button's tabindex when tIndex is removed", async () => {
    const el = await fixture(html`
      <auro-pane date="2020-09-09" tIndex="-1"></auro-pane>
    `);

    el.removeAttribute("tIndex");
    await el.updateComplete;

    const button = el.shadowRoot.querySelector("button");
    expect(button.hasAttribute("tabindex")).to.be.false;
  });

  // Frameworks that set properties (React 19, Svelte, Vue) pass a quoted
  // value through as a string, bypassing the attribute converter, so both
  // forms must behave the same when set directly on the property.
  [-1, "-1"].forEach((value) => {
    it(`passes a ${typeof value} tIndex set as a property to the inner button`, async () => {
      const el = await fixture(html`
        <auro-pane date="2020-09-09"></auro-pane>
      `);

      el.tIndex = value;
      await el.updateComplete;

      const button = el.shadowRoot.querySelector("button");
      expect(button.getAttribute("tabindex")).to.equal("-1");
    });
  });

  [undefined, null].forEach((value) => {
    it(`removes the inner button's tabindex when the tIndex property changes to ${value}`, async () => {
      const el = await fixture(html`
        <auro-pane date="2020-09-09" tindex="-1"></auro-pane>
      `);
      const button = el.shadowRoot.querySelector("button");
      expect(button.getAttribute("tabindex")).to.equal("-1");

      el.tIndex = value;
      await el.updateComplete;

      expect(button.hasAttribute("tabindex")).to.be.false;
    });
  });

  it("doesn't pass the host's tabindex to the inner button", async () => {
    const el = await fixture(html`
      <auro-pane date="2020-09-09" tabindex="-1"></auro-pane>
    `);

    const button = el.shadowRoot.querySelector("button");
    expect(button.hasAttribute("tabindex")).to.be.false;
  });

  it("is a single tab stop with tIndex=\"0\"", async () => {
    const wrapper = await fixture(html`
      <div>
        <button id="before">Before</button>
        <auro-pane id="pane" date="2020-09-09" tIndex="0"></auro-pane>
        <button id="after">After</button>
      </div>
    `);
    const pane = wrapper.querySelector("#pane");
    const innerButton = pane.shadowRoot.querySelector("button");

    wrapper.querySelector("#before").focus();
    await sendKeys({ press: "Tab" });
    expect(document.activeElement).to.equal(pane);
    expect(pane.shadowRoot.activeElement).to.equal(innerButton);

    await sendKeys({ press: "Tab" });
    expect(document.activeElement.id).to.equal("after");
  });
});

function getButtonText(el) {
  const dayName = el.shadowRoot
    .querySelector(".dayOfTheWeek [auro-datetime]")
    .shadowRoot.querySelector(".yield").textContent;
  const dayNum = el.shadowRoot
    .querySelector(".date [auro-datetime][type=month]")
    .shadowRoot.querySelector(".yield").textContent;
  const MonthStr = el.shadowRoot
    .querySelector(".date [auro-datetime][type=day]")
    .shadowRoot.querySelector(".yield").textContent;
  let buttonText = `${dayName} ${dayNum} ${MonthStr}`;

  if (el.hasAttribute("price")) {
    const price = el.shadowRoot.querySelector(".price").textContent;
    buttonText += ` ${price}`;
  }

  return buttonText;
}

function isPanePricedClassPresent(el) {
  const button = el.shadowRoot.querySelector("button");
  return button.classList.contains("pane-priced");
}
