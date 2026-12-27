// The first small piece of the museum: the plain pages of the engine in the museum's own colours. The layouts of site/design.json are not built yet.
import { firstPiece } from '#engine/site/faith/museum.ts';

export default firstPiece({
  site: import.meta.dirname,
  sheet: ['fonts.css', 'colours.css', 'pages.css'],
  firstFonts: ['Castoro', 'Anek Latin'],
  themeColour: { dark: '#0C2A1A', light: '#E9F5E1' },
  nav: [
    ["/all/passage/", "Texts"],
    ["/all/tradition/", "Traditions"],
    ["/all/feast/", "Feasts"],
    ["/all/place/", "Places"],
    ["/all/", "All records"],
    ["/search/", "Search"],
  ],
});
