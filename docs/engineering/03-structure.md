# Crossings: the structure

## Page types

A page opens with a name, large and in its own script where a source gives one. Any record can carry names by language, care flags, its
sources and their licences, and the words "no person has checked it".

| Page type | Address | Purpose | Fields it needs |
|---|---|---|---|
| First screen | `/` | "Where do you begin?" | seven beginnings of different kinds |
| Beginnings | `/beginnings/` | Every way in, by kind | read from the records |
| Web of places (map, one place) | `/web/`, `/web/<slug>/` | A place and who holds it holy | names, point with source, each community's words |
| Traditions (list, one) | `/traditions/`, `/traditions/<slug>/` | A tradition, from inside first | own names and words, record, places, people, texts, festivals, circuit |
| Tellings (list, one) | `/tellings/`, `/tellings/<slug>/` | The reader | reciter; forms with script, edition, licence; verse numbers; translator |
| Round of the year (list, one) | `/round/`, `/round/<slug>/` | A festival and who keeps it | names, days, calendar, region |
| Lives (list, one) | `/lives/`, `/lives/<slug>/` | A person | every date with who states it, own words, tellings of the life |
| Things (list, one) | `/things/`, `/things/<slug>/` | An object | holder, accession, date, material, earlier holders |
| Painful histories (list, one) | `/crossing/`, `/crossing/<slug>/` | Painful or disputed history | note, law and findings as fact, named voices |
| Shared subjects (list, one) | `/shared/`, `/shared/<slug>/` | What a sister museum tells too | who tells which part |
| Search; every page by name | `/search/`, `/directory/` | Any spelling or script on file | all names |
| Method; not found | `/about/method/`, `/404.html` | Who built this; ways on | none |

`site/design.json` also names `/ways/`, a page of all connections. It is not built.

## Navigation

Six words: Beginnings, The web of places, Traditions, Tellings, The round of the year, Lives. Beside them, a field: "Begin with a name or a place".

| How one record leads to the next | Rule |
|---|---|
| **Ways on:** by place, by telling, by tradition, by season, by person | Three kinds or more. The link says why: "Chokhamela, also from Maharashtra". It claims no more than the files hold. |
| **Another telling** | The same subject in another voice. None is called the original. |
| **Walk the circuit** | Only a walk that a tradition defines, with its source. The museum makes no route of its own. |

## When a page has little

1. The first lines say so: "This page is thin", on `/traditions/gaudiya-vaishnavism/`.
2. A missing part is marked with its reason. An outside account never fills the place of an inside one.
3. A name with a source and no more stays an entry in a list, with an address: `/web/#pandharpur`.
4. Proposal for step 2: a page needs a voice from inside, a named scholar, a text, a point or an object.

## Time

**History:** each land its own chronology, in alphabetical order, never one line for all. None is built yet, and the address is open. A disputed date is
a range, or several dates with who holds each. `/lives/meera/` shows it: two years of birth, three of death. What a
tradition tells of its beginning stands beside what research finds.

**The round:** a festival page names its calendar and region, or says that they are missing. The lunar month mostly begins with the bright half in the
south and with the dark half in the north (source in `01-concept.md`). So the drawing must name its reckoning, let the
visitor change to the other, and call neither the standard. Today `/round/` draws the bright half first and marks the order as missing.

## The web of places

Two drawings, from the Caribbean to Fiji and closer, and a list that holds more than they do. No borders, no areas of colour, no first place.

- Each point has its source: five from Pleiades, and Varanasi from Wikidata, which names none.
- A match of an old name with a modern one is called a match.
- A tradition gets no point: one mark would put it all on one spot.
- A line joins places only for a circuit with a source. None is drawn yet.
