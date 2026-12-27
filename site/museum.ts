// "Crossings", a museum of Hindu traditions. The engine writes the pages; the form of each stands in templates/ and styles/ (docs/engineering/03-structure.md).
import { museumOf } from '#engine/site/design/layout.ts';
import { home } from './templates/home.ts';
import { list, names } from './templates/lists.ts';
import { record } from './templates/record.ts';
import { shell } from './templates/shell.ts';

export default museumOf({
  site: import.meta.dirname,
  sheet: ['fonts.css', 'colours.css', 'layout.css'],
  firstFonts: ['Castoro', 'Anek Latin'],
  themeColour: { dark: '#0C2A1A', light: '#E9F5E1' },
  lists: {
    place: { base: '/web/', title: 'The web of places', lede: 'Places that people walk to, bathe at and sing of. No place here is the first.' },
    tradition: { base: '/traditions/', title: 'Traditions', lede: 'Traditions, each by the name that it gives itself. The order is the alphabet and nothing else.' },
    passage: { base: '/tellings/', title: 'Tellings', lede: 'Hymns, stories and songs. Most of them have more than one telling.' },
    feast: { base: '/round/', title: 'The round of the year', lede: 'Festivals and vows. One feast can fall on different days in different regions.' },
    person: { base: '/lives/', title: 'Lives', lede: 'Poets, teachers and reformers, with what is known of them and who says so.' },
    object: { base: '/things/', title: 'Things', lede: 'Things that people made, carried and gave, and who keeps them now.' },
  },
  names: { base: '/directory/', title: 'Directory', lede: 'Every page by name, from A to Z.' },
  nav: ['place', 'tradition', 'passage', 'feast', 'person', 'object'],
  shell, record, list, namesPage: names, home,
});
