
+++
+++

# Citrine

CSS reset that's expressive and fun. Primarily targets semantic HTML, while also adding a couple of classes for things that are hard to do without them.

[Source code on Codeberg.](https://codeberg.org/daudix/citrine)

**This thing is still in early development, expect some rough edges.**

Oh also, **syntax highlighting isn't part of Citrine**.

## Why It Looks the Way It Does

Personally, I'm sick of flat, sterile, dead UIs all over the place, and I've always liked skeuomorphism because it's fun, alive, and pleasant to look at. While it's not very feasible to make things look overly realistic, some edge highlights, nice shadows, and a vibrant palette make a big difference. The design system that Citrine uses is made of slightly frosted colored acrylic, everything is rounded, but the edges are not so rounded, so the edge highlight is rather thin, you can think of it as Lego bricks, fun and nice to touch. The animations are very bouncy to raise the fun level even higher. Still, the balance between fun and not being annoying is maintained. Did I succeed with this premise? I don't know, you tell me :P

## How to Use

Download `style.css` from <https://citrine.daudix.one/style.css>, load it directly from there, or build it yourself by cloning the repo and running `zola build`, the resulting CSS will be in `./public/style.css`. You can also use [Dart Sass](https://github.com/sass/dart-sass), of course, it should work.

## Accent Color

For demo purposes only, usually it should be set on an `html` element:

```html
<!doctype html>
<html
  lang="en"
  style="
    --accent-light-h: 254.118;
    --accent-light-s: 44%;
    --accent-light-l: 55%;
    --accent-dark-h: 19.7315;
    --accent-dark-s: 96%;
    --accent-dark-l: 70%;
  "
>
(...)
</html>
```

<!-- For the demo purposes only -->
<input type="range" max="360" value="0" id="range-h" class="hollow">
<input type="range" max="100" value="0" id="range-s" class="hollow">
<input type="range" max="100" value="0" id="range-l" class="hollow">

<code>hsl(<span id="range-h-value"></span>, <span id="range-s-value"></span>, <span id="range-l-value"></span>)</code>
<!-- End -->

## Hello everypony

I'm paragraph, and I approve this message.

- List item numero uno
- Blegh

```
// Some code idk
import(from "china" item "computer chips");
```

***

## Markdown

Text can be **bold**, *italic*, ~~strikethrough~~, and ***~~all at the same time~~***.

[Link to another site](https://example.org).

There should be whitespace between paragraphs.

# Heading 1
## Heading 2
### Heading 3
#### Heading 4
##### Heading 5
###### Heading 6

This is a normal paragraph following a header.

😭😂🥺🤣❤️✨🙏😍🥰😊

```
Long, single-line code blocks should not wrap. They should horizontally scroll if they are too long. This line should be long enough to demonstrate this.
```

> "Original content is original only for a few seconds before getting old"
> > Rule #21 of the internet

- Item 1
- Item 2
  - Item 2.1
  - Item 2.2
- Item 3
- `Item 4`

1. Perform step #1
2. Proceed to step #2
3. Conclude with step #3

- [ ] Milk
- [x] Eggs
- [x] Flour
- [ ] Coffee
- [x] Combustible lemons

[![Twinned natural citrine crystals from Russia.](https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Citrine_1_%28Russie%29.jpg/960px-Citrine_1_%28Russie%29.jpg)](https://commons.wikimedia.org/wiki/File:Citrine_1_(Russie).jpg)

| Character    | Show               | Quotes                            |
| :----------- | :----------------- | :-------------------------------- |
| Derpy Hooves | My Little Pony     | I just don't know what went wrong |
| Gir          | Invader ZIM        | GUESS WHO MADE WAAAAFFLES?!!      |
| WALL-E       | WALL-E             | Ooooo 0.0                         |
| Taco         | Inanimate Insanity | SOUR CREAM!                       |

```rust
let highlight = true;
```

***

## Description List

```html
<dl>
<dt>Something</dt>
<dd>And its description</dd>
</dl>
```

<dl>
<dt>Name</dt>
<dd>Godzilla</dd>
<dt>Born</dt>
<dd>1952</dd>
<dt>Birthplace</dt>
<dd>Japan</dd>
<dt>Color</dt>
<dd>Green</dd>
</dl>

## Form Input

```html
<input type="checkbox" />
<label>Checkbox</label>
```

<ul>
  <li>
    <input type="checkbox" />
    <label>Milk</label>
  </li>
  <li>
    <input type="checkbox" />
    <label>Eggs</label>
  </li>
  <li>
    <input type="checkbox" />
    <label>Flour</label>
  </li>
  <li>
    <input type="checkbox" checked />
    <label>Coffee</label>
  </li>
  <li>
    <input type="checkbox" disabled />
    <label>Combustible lemons</label>
  </li>
</ul>

With `switch` class:

```html
<input class="switch" type="checkbox" />
<label>Checkbox</label>
```

<ul>
  <li>
    <input class="switch" type="checkbox" />
    <label>Milk</label>
  </li>
  <li>
    <input class="switch" type="checkbox" />
    <label>Eggs</label>
  </li>
  <li>
    <input class="switch" type="checkbox" />
    <label>Flour</label>
  </li>
  <li>
    <input class="switch" type="checkbox" checked />
    <label>Coffee</label>
  </li>
  <li>
    <input class="switch" type="checkbox" disabled />
    <label>Combustible lemons</label>
  </li>
</ul>

With `switch` and `big` classes:

```html
<input class="switch big" type="checkbox" />
<label>Checkbox</label>
```

<ul>
  <li>
    <input class="switch big" type="checkbox" />
    <label>Milk</label>
  </li>
  <li>
    <input class="switch big" type="checkbox" />
    <label>Eggs</label>
  </li>
  <li>
    <input class="switch big" type="checkbox" />
    <label>Flour</label>
  </li>
  <li>
    <input class="switch big" type="checkbox" checked />
    <label>Coffee</label>
  </li>
  <li>
    <input class="switch big" type="checkbox" disabled />
    <label>Combustible lemons</label>
  </li>
</ul>

With `radio` type:

```html
<input type="radio" name="test" />
<label>Radio</label>
```

<ul>
  <li>
    <input type="radio" name="test" />
    <label>Milk</label>
  </li>
  <li>
    <input type="radio" name="test" />
    <label>Eggs</label>
  </li>
  <li>
    <input type="radio" name="test" />
    <label>Flour</label>
  </li>
  <li>
    <input type="radio" name="test" checked />
    <label>Coffee</label>
  </li>
  <li>
    <input type="radio" name="test" disabled />
    <label>Combustible lemons</label>
  </li>
</ul>

With `color` type:

```html
<label>Color:</label>
<input type="color" value="#000000" />
```

<label for="color">Color:</label>
<input id="color" type="color" value="#b57edc" />

<label for="color">Disabled:</label>
<input id="color" type="color" value="#b57edc" disabled />

With `range` type:

```html
<input type="range" max="100" value="33">
```

<input type="range" max="100" value="33" id="range">
<!-- For the demo purposes only -->
<small id="range-value"></small>
<!-- End -->

## Figure Captions

```markdown
<figure>
  -> Whatever content <-
  <figcaption>Caption of content above</figcaption>
</figure>
```

<figure>

  ![The Office](https://i.ibb.co/MPDJRsT/ImMAXM3.png)
  <figcaption>The Office where Stanley works, it has yellow floor and beige walls</figcaption>
</figure>

## Accordion

```markdown
<details>
  <summary>Accordion title</summary>
  -> Contents here <-
</details>
```

<details>
  <summary>Reveal accordion</summary>

  Get it? I know, it's an awful pun.
  ![Piano Accordion](https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Accordion_Flli_Alessandrini.jpg/960px-Accordion_Flli_Alessandrini.jpg#has-alpha#no-hover)

</details>

## Side Comment

```html
<small>Small, cute text that doesn't catch attention.</small>
```

<small>Small, cute text that doesn't catch attention.</small>

## Abbreviation

```html
<abbr title="American Standard Code for Information Interchange">ASCII</abbr>
```

The <abbr title="American Standard Code for Information Interchange">ASCII</abbr> art is awesome!

## Aside

```html
<aside>

-> Contents here <-
</aside>
```

<aside>

Quill and a parchment

![Quill and a parchment](https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/%D7%A7%D7%9C%D7%A3%2C_%D7%A0%D7%95%D7%A6%D7%94_%D7%95%D7%93%D7%99%D7%95.jpg/250px-%D7%A7%D7%9C%D7%A3%2C_%D7%A0%D7%95%D7%A6%D7%94_%D7%95%D7%93%D7%99%D7%95.jpg#has-alpha#no-hover)
</aside>

A quill is a writing tool made from a moulted flight feather (preferably a primary wing-feather) of a large bird. Quills were used for writing with ink before the invention of the dip pen, the metal-nibbed pen, the fountain pen, and, eventually, the ballpoint pen.

As with the earlier reed pen (and later dip pen), a quill has no internal ink reservoir and therefore needs to periodically be dipped into an inkwell during writing. The hand-cut goose quill is rarely used as a calligraphy tool anymore because many papers are now derived from wood pulp and would quickly wear a quill down. However it is still the tool of choice for a few scribes who have noted that quills provide an unmatched sharp stroke as well as greater flexibility than a steel pen.

## Keyboard Input

```html
<kbd>⌘ Command</kbd>.
```

To switch the keyboard layout, press <kbd>⌘ Super</kbd> + <kbd>Space</kbd>.

## Mark Text

```html
<mark>Marked text</mark>
```

You know what? I'm gonna say some <mark>very important</mark> stuff, so <mark>important</mark> that even **bold** is not enough.

## Deleted and Inserted Text

```html
<del>Something deleted</del> <ins>Something added</ins>
```

<del>Text deleted</del> <ins>Text added</ins>

## Progress Indicator

```html
<progress></progress>
<progress value="33" max="100"></progress>
```

<progress></progress>
<progress value="33" max="100"></progress>

## Sample Output

```html
<samp>Sample Output</samp>
```

<samp>Sample Output</samp>

## Inline Quotation

```html
<q>Someone said something</q>
```

Blah blah <q>Inline Quote</q> hmm.

## Unarticulated Annotation

```html
<u>Gmarrar mitsakes</u>
```

<u>Yeet</u> the <u>sus</u> drip while <u>vibing</u> with the <u>TikTok</u> <u>fam</u> on a cap-free boomerang.

## Titles

```html
<strong class="title">Title-Looking Text</strong>
```

<strong class="title">Title-Looking Text</strong>

## External Links

```html
<a class="external" href="https://example.org">External link</a>
```

<a class="external" href="https://example.org">Link to site</a>

## Spoilers

```html
<span class="spoiler">Some spoiler</span>
```

You know, <span class="spoiler">Ametrines are very pretty.</span> I know, crazy.

With `solid` class:

```html
<span class="spoiler solid">Some spoiler</span>
```

You know, <span class="spoiler solid">Ametrines are very pretty.</span> I know, crazy.

## Buttons

```html
<div class="buttons">
  <a href="#top">Go to Top</a>
  <a class="suggested external" href="https://example.org">Example</a>
</div>
```

<div class="buttons">
  <a href="#top">Go to Top</a>
  <a class="suggested external" href="https://example.org">Example</a>
</div>

With `centered` and `big` classes:

```html
<div class="buttons centered big">
  <button class="suggested">Do Something…</button>
</div>
```

<div class="buttons centered big">
  <button class="suggested">Do Something…</button>
</div>

Standalone:

```html
<button class="suggested">Do Something…</button>
<a class="button external" href="https://example.org">Example</a>
```

<button class="suggested">Do Something…</button>
<a class="button external" href="https://example.org">Example</a>

Subtle:

```html
<button class="subtle suggested">Do Something…</button>
<a class="button subtle external" href="https://example.org">Example</a>
```

<button class="suggested">Do Something…</button>
<a class="button subtle external" href="https://example.org">Example</a>

Disabled:

```html
<button disabled class="suggested">Do Something…</button>
<a aria-disabled="true" class="button external" href="https://example.org">Example</a>
```

<button disabled class="suggested">Do Something…</button>
<a aria-disabled="true" class="button external" href="https://example.org">Example</a>

Busy:

```html
<button aria-busy="true">Do Something…</button>
<a aria-busy="true" class="button external" href="https://example.org">Example</a>
```

<button aria-busy="true">Do Something…</button>
<a aria-busy="true" class="button external" href="https://example.org">Example</a>

<script>
const sliders = {
  h: document.getElementById("range-h"),
  s: document.getElementById("range-s"),
  l: document.getElementById("range-l"),
};

const outputs = {
  h: document.getElementById("range-h-value"),
  s: document.getElementById("range-s-value"),
  l: document.getElementById("range-l-value"),
};

const media = window.matchMedia("(prefers-color-scheme: dark)");
const getScheme = () => (media.matches ? "dark" : "light");

function getCSSVar(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function updateAccentColor() {
  const scheme = getScheme();
  const h = sliders.h.value;
  const s = sliders.s.value + "%";
  const l = sliders.l.value + "%";

  document.documentElement.style.setProperty(`--accent-${scheme}-h`, h);
  document.documentElement.style.setProperty(`--accent-${scheme}-s`, s);
  document.documentElement.style.setProperty(`--accent-${scheme}-l`, l);
  document.documentElement.style.setProperty("--accent-color", `hsl(${h}, ${s}, ${l})`);

  outputs.h.textContent = h;
  outputs.s.textContent = s;
  outputs.l.textContent = l;
}

function loadSlidersForScheme(scheme) {
  Object.keys(sliders).forEach(key => {
    const val = getCSSVar(`--accent-${scheme}-${key}`);
    if (val) sliders[key].value = parseFloat(val);
  });
  updateAccentColor();
}

Object.keys(sliders).forEach(key => {
  sliders[key].addEventListener("input", updateAccentColor);
});

loadSlidersForScheme(getScheme());

media.addEventListener("change", e => {
  loadSlidersForScheme(e.matches ? "dark" : "light");
});
</script>
<style>
  #range-h::-webkit-slider-runnable-track {
    background: linear-gradient(
      to right,
      hsl(0, 100%, 50%),
      hsl(30, 100%, 50%),
      hsl(60, 100%, 50%),
      hsl(90, 100%, 50%),
      hsl(120, 100%, 50%),
      hsl(150, 100%, 50%),
      hsl(180, 100%, 50%),
      hsl(210, 100%, 50%),
      hsl(240, 100%, 50%),
      hsl(270, 100%, 50%),
      hsl(300, 100%, 50%),
      hsl(330, 100%, 50%),
      hsl(360, 100%, 50%)
    );
  }

  #range-h::-moz-range-track {
    background: linear-gradient(
      to right,
      hsl(0, 100%, 50%),
      hsl(30, 100%, 50%),
      hsl(60, 100%, 50%),
      hsl(90, 100%, 50%),
      hsl(120, 100%, 50%),
      hsl(150, 100%, 50%),
      hsl(180, 100%, 50%),
      hsl(210, 100%, 50%),
      hsl(240, 100%, 50%),
      hsl(270, 100%, 50%),
      hsl(300, 100%, 50%),
      hsl(330, 100%, 50%),
      hsl(360, 100%, 50%)
    );
  }

  #range-s::-webkit-slider-runnable-track {
    background: linear-gradient(
      to right,
      hsl(var(--accent-h), 0%, var(--accent-l)),
      hsl(var(--accent-h), 100%, var(--accent-l))
    );
  }

  #range-s::-moz-range-track {
    background: linear-gradient(
      to right,
      hsl(var(--accent-h), 0%, var(--accent-l)),
      hsl(var(--accent-h), 100%, var(--accent-l))
    );
  }

  #range-l::-webkit-slider-runnable-track {
    background: linear-gradient(
      to right,
      hsl(var(--accent-h), var(--accent-s), 0%),
      hsl(var(--accent-h), var(--accent-s), 50%),
      hsl(var(--accent-h), var(--accent-s), 100%)
    );
  }

  #range-l::-moz-range-track {
    background: linear-gradient(
      to right,
      hsl(var(--accent-h), var(--accent-s), 0%),
      hsl(var(--accent-h), var(--accent-s), 50%),
      hsl(var(--accent-h), var(--accent-s), 100%)
    );
  }
</style>
