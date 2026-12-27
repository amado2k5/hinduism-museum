# Crossings: the design system

`site/design.json` holds the values; `prototype/assets/site.css` uses them. A program compared the 12 colours of each theme on 26 December 2026:
they agree.

## Idea

A threshold, and arriving. A broad band of rani pink stands at the head and at the foot of every page; it holds the name, the field and the parts.
Below it one name stands very large, in the script of its people, with the ways on beside it. Titles are heavy and without serifs.

## Colour

| | Light | Dark |
|---|---|---|
| Ground, second ground | `#E9F5E1`, `#D9EBCF` | `#0C2A1A`, `#153A28` |
| Ink, quiet ink | `#14200F`, `#3E4D38` | `#EEF5E8`, `#B5C7B4` |
| Rani pink: links, marks on the map | `#B0146A` | `#FF7AC8` |
| Visited | `#6B2C7A` | `#D9A8F2` |
| Line, hairline | `#62755A`, `#B4CBA7` | `#7B9682`, `#2F5A41` |
| Band, and words on it | `#A20F5E`, `#FFFFFF` | `#7D0B48`, `#FFFFFF` |
| Focus | `#0B4FB0` | `#9ED8FF` |
| A chosen verse or row | `#FFE9A8` | `#4C4A17` |

Lowest text contrast: 5.31 (light) and 5.32 (dark), both pink on the second ground; WCAG AA asks for 4.5. Links are underlined, so pink is
never the only sign. In the dark theme the two halves of the month change their fill, so that the dark half stays dark.

## Type

| Script | Typeface |
|---|---|
| Latin | Castoro to read, Anek Latin for titles and the interface |
| Devanagari | Tiro Devanagari Sanskrit; Tiro Devanagari Hindi for Hindi and Marathi |
| Tamil, Bangla, Telugu, Kannada, Gurmukhi | Tiro, one face for each |
| Malayalam, Gujarati, Odia | Anek, one face for each |
| Balinese, Grantha | Noto Sans; no page uses the Grantha face yet |
| Sinhala, Urdu, others | the reader's own system faces |

Base 18.5 px, scale 1.333, measure 66 characters, line height 1.6, and more for most Indian scripts and Balinese. From 1600 px of width all grows in
steps.

**Budget:** 19 font files, 1,084,412 bytes; an English page loads 78,088. Each has its open licence beside it.

## Shapes, texture, motion

- Corners: 22 px on controls, 2 px on panels, 0 on pictures. No shadow, no gradient.
- Pictures are whole, with no words over them. Wide tables move inside their own frame.
- No drawn ornament. The first prototype had a drawn kolam at the threshold; it was taken out (decision 14).
- The map draws the land as dots, without borders.
- On a phone the parts wrap over lines, so none is hidden at the side.
- Motion carries no meaning. With "reduce motion" there is no smooth scrolling.

## Kinds of sentence

A word, the name of the speaker, and a line whose shape differs; never colour alone. **Told:** dotted. **Held:** double. **Found:** thin.
**One view:** broken. **On record:** short and heavy. **Witness:** the whole width.

**A gap** is named in one short phrase, after the word "Not here yet:". The reasons stand once, at the end of the page. A person who lived through something has a kind of their
own (**Witness**), so that nobody who was harmed stands under "One view".

## Signature interactions

1. **Ways on:** each way with its kind, different on each page.
2. **Choose a script:** one or more written forms of a verse. The address keeps the choice.
3. **The circuit:** a walk, stage by stage. Its frame stands; its route waits for a source.

Sound has its place before the text, and never starts by itself.

## Sizes

See `religions-engine/docs/engineering/03-four-designs-compared.md`.
