# Hinduism museum

**Crossings, a museum of Hindu traditions:** the design and a first prototype of `hinduism.islam.museum`, a sister of
[islam.museum](https://islam.museum).

**State:** step 1, the design. Nothing is public yet.

- Hindu traditions have many centres. Every page is a place to arrive at, and shows the ways on.
- Each community is to describe itself. Where sides differ, each view has its owner, and the museum gives no verdict.
- A sentence comes from a named source with its licence, or its place is marked as empty, with the reason.
- **AI agents built this. No reader of Sanskrit, Tamil or any other language here has checked this, and no member of these traditions.**
- Books, PDFs, scans and pictures are not kept in this repository.

## See the prototype

It needs Node, and the folder [religions-engine](https://github.com/amado2k5/religions-engine) beside this one:

```bash
node prototype/build.mjs && node prototype/serve.mjs
```

Open <http://localhost:4103/>. Pictures and sound live outside git: see `pictures.json` and
`sounds.json` in `prototype/content/`. `prototype/placeholders.json` lists what is missing.

## Read

| | |
|---|---|
| The idea | [01-concept.md](docs/engineering/01-concept.md) |
| Seven visitors | [02-journeys.md](docs/engineering/02-journeys.md) |
| Pages, ways on, time, places | [03-structure.md](docs/engineering/03-structure.md) |
| Colours, typefaces, shapes | [04-design-system.md](docs/engineering/04-design-system.md), [site/design.json](site/design.json) |
| Hard subjects | [05-editorial-frames.md](docs/engineering/05-editorial-frames.md) |
| Names and care | [06-names-and-care.md](docs/engineering/06-names-and-care.md) |
| Decisions | [decisions.md](docs/engineering/decisions.md) |

Every placeholder of the prototype, page by page: [07-placeholders.md](docs/engineering/07-placeholders.md).
