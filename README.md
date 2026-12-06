# RISE Paris

**[rise-paris.org](https://www.rise-paris.org)**: website of RISE, a care centre in Paris (10th arrondissement) for victims of sexual violence aged 3 to 25, opening in 2027. RISE is run jointly by the RISE association and Maisons des femmes Restart. The website is in French and was made on a voluntary basis.

## Part 1: The website and what it does

The site is built for the people who need help first, then for those who can support the centre.

### "I need help"
- **Young people** (under 25): what happened is not their fault, who they can talk to, what happens at the centre.
- **Parents and relatives**: warning signs, what to do, the steps to take.
- **Useful numbers**: who to call depending on the situation (119 and other helplines).
- A **quick exit** button on every page, which leaves the site immediately for a neutral page.

### Other pages
- **The centre**: care offered, team, address and partners.
- **Why RISE**: figures on sexual violence and incest against children.
- **Professionals**: referring a patient, training.
- **Support RISE**: donations, with examples of what a donation pays for.
- **FAQ**, **contact**, legal notice and privacy policy.

### Principles
- No donation request on the pages for young people and parents: the action offered there is calling 119.
- No account, no form, no tracking cookie, no audience measurement.

## Part 2: What had to be built

### Page generation
- Each page's content is written in its own source file.
- A Python script adds the header, menu, footer, shared drawings and safety buttons, then writes the final pages. One change to the menu or footer updates all 12 pages.
- A second script prepares the files for publication.
- This repository holds only the published site; the source files and scripts are kept separately.

### Design
- Colours and fonts (Barlow, Barlow Condensed) taken from the RISE logo.
- Animated logo built from pieces of the original image, so the logo itself is never redrawn.
- Hand-drawn style illustrations in the spirit of the logo.
- Mobile first, with a full-screen menu on phones.

### Interactions (`site.js`, `campagne.js`)
- Quick exit that replaces the page, so the back button does not return to the site.
- Header that shrinks on scroll and a reading progress bar.
- Animated figures, titles that appear word by word, and the scenes of the campaign video replayed as the visitor scrolls.
- Animations switched off for visitors who ask their device to reduce motion.
- Share button (native sharing on phones, link copy elsewhere) and one-click copy of the e-mail address.

### Hosting
- Hosted on Vercel and deployed automatically from this repository.
- Domain rise-paris.org, with a sitemap and robots file for search engines.
