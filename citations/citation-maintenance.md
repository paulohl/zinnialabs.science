# Citation Index · deployment and maintenance

**Paulo H. Leocadio · 23 December 2026 · Private working notes**

## Publish one file

Upload `paulo-leocadio-research-citations.html` unchanged to the `/paulo-leocadio/` directory on zinnia.holdings, alongside your research hub and impact page. Leave both existing files in place. Keep this guide off the public server.

The [Citation Index](https://zinnia.holdings/paulo-leocadio/paulo-leocadio-research-citations.html) becomes available at this address after the upload. The page includes its own data, CSS, illustration and JavaScript. It works locally in a browser with JavaScript enabled. Only outbound links need a connection.

## Connect the menus

The optional `paulo-research-navigation.js` updates the desktop and mobile menus on the profile and the two book pages. Upload it to the same folder. Insert this line once in the WordPress site’s custom header or footer code.

```html
<script defer src="https://zinnia.holdings/paulo-leocadio/paulo-research-navigation.js"></script>
```

The script targets the current profile (WordPress page 2570), AWS (2457) and NLP (2455). It changes the rendered navigation without writing to WordPress. Removing the line restores the previous view. If your theme caches templates, clear that cache after a change.

The **Research & books** parent opens the [research hub](https://zinnia.holdings/paulo-leocadio/paulo-leocadio-research-hub.html). It takes the existing Misfits Lair menu position. The Lair stays accessible as the final item. The profile shows the first four links together and puts the other nine profile destinations behind **More profiles**. The publication and citation links on the flip card change too.

| Menu link | Destination |
| --- | --- |
| Citations | [Citation Index](https://zinnia.holdings/paulo-leocadio/paulo-leocadio-research-citations.html) |
| Research impact | [Research Impact](https://zinnia.holdings/paulo-leocadio/paulo-leocadio-research-impact.html) |
| Publications · ORCID | [0000-0002-4992-4541](https://orcid.org/0000-0002-4992-4541) |
| Books · Amazon | [Author page](https://www.amazon.com/author/pauloleocadio) |
| The Misfits Lair | [Home](https://www.themisfitslair.com/) |

For permanent WordPress changes, use the same destinations in your menu editor and the profile’s content blocks. The optional script skips the existing submenu if its original three destinations have changed. Other WordPress pages may share the saved menu, so update those links in the menu editor before retiring the old URLs.

**Static research hub.** It already links to ORCID. Replace the existing “Published Work Archive” anchor with the one below, or include the same script tag in the hub. The static hub does not inherit the WordPress header.

```html
<a href="https://zinnia.holdings/paulo-leocadio/paulo-leocadio-research-citations.html">Citations</a>
```

**Book landing pages.** The script adds **View chapter citations** beside the purchase button while preserving the purchase link. Each chapter card links back to the corresponding landing page. These are the same destinations if you prefer permanent buttons in your page editor.

| Landing page | Button destination |
| --- | --- |
| [Mastering AWS Cloud](https://zinnia.holdings/paulo-leocadio/2393-1/) | [Four AWS chapters](https://zinnia.holdings/paulo-leocadio/paulo-leocadio-research-citations.html?book=aws) |
| [Mastering NLP with Hugging Face](https://zinnia.holdings/2393-2/) | [Two NLP chapters](https://zinnia.holdings/paulo-leocadio/paulo-leocadio-research-citations.html?book=nlp) |

## Retire the old pages

1. Open the new index directly. Try a search, a book button and a DOI. Check the profile on desktop and mobile. The Amazon address comes from your current profile. Amazon did not return a page during verification, so test that destination before switching over.
2. On The Misfits Lair, remove the old review text from the published citations page or unpublish the page. Hiding a menu item alone leaves the original URL reachable. Keep an offline copy if needed.
3. Redirect the three former addresses as shown below if your host supports external redirects. Otherwise replace the old content with a brief link to its new home. Test all three old URLs signed out.

| Former path at www.themisfitslair.com | New destination |
| --- | --- |
| `/published-work.html` | [ORCID](https://orcid.org/0000-0002-4992-4541) |
| `/citations.html` | [Citation Index](https://zinnia.holdings/paulo-leocadio/paulo-leocadio-research-citations.html) |
| `/books.html` | [Amazon Author](https://www.amazon.com/author/pauloleocadio) |

**Domain forwarding.** The current pauloleocadio.com homepage displays [the WordPress profile](https://zinnia.holdings/phml/) inside a sandboxed frame. Some external sites refuse to load there. Check ORCID and Amazon from the public domain as well as from the direct profile. If they work only on the direct profile, use ordinary unmasked forwarding to that profile. The supplied files leave your domain settings untouched.

## Maintain the data

Open the HTML in a text editor, find `CITATION DATA · EDIT HERE`, then find the appropriate work by its title or `id`. For a new citing publication add an object inside that work’s `citations: [ ... ]` array. Separate adjacent objects with commas. This is a template for editing.

```js
{
  year: 2026,
  title: 'Full title of the citing publication',
  authors: 'First Author, Second Author',
  venue: 'Journal or proceedings · volume(issue) · pages',
  doi: '10.xxxx/replace-with-real-doi',
  sources: [
    { title: 'Journal', url: 'https://example.org/article' },
    { title: 'arXiv', url: 'https://example.org/preprint' },
    { title: 'PDF', url: 'https://example.org/article.pdf#page=8' }
  ],
  note: 'Reference 12 cites the revised manuscript.'
}
```

- The DOI becomes its own link. Repeat the `{ title, url }` objects for any number of alternative sources. Omit unused fields such as `doi`, `sources` or `note`. Start external URLs with `https://`.
- To add a new cited work, duplicate a complete object in `works`, including its `citations` list. Give it a unique lowercase `id` with hyphens. Existing IDs form the permanent links. Use `article`, `chapter` or `paper` for `type`.
- An original work’s optional `doiLabel` displays the DOI as copyable text when its resolver is unavailable. Omit `doiLabel` for a normal clickable DOI. Use `versions` to keep multiple editions on the same card.
- For a citing publication shared by two cards, use the same DOI on both. Without a DOI, the page matches title, authors, venue and year. Set the same optional `key` string on both records if the metadata differs. See `control`, `thesis` and `agile` in the data.
- Use typographic apostrophes in single-quoted strings or escape a straight apostrophe with a backslash. Open your edited file locally before replacing the hosted copy. The totals update automatically. Keep confidential details out of the entire file, including comments.

## Migration record

The public index contains **13 works, 26 citation rows and 23 distinct citing publications**. These are the selected records on this page. They do not represent a database-wide citation total.

| Collection | Works | Rows | Distinct citing publications |
| --- | ---: | ---: | ---: |
| Articles | 4 | 12 | 11 |
| Chapter preprints | 6 | 8 | 7 |
| Microsoft white papers | 3 | 6 | 5 |

- [Castillo-Rivera and Castillo-Rivera, chapter 6](https://doi.org/10.4018/979-8-3693-7812-0.ch006) cites both medical articles. [Chen et al., reference 112](https://www.mdpi.com/2218-273X/16/8/1161) counts once under the implantable devices article. Both original and revised manuscript IDs remain visible.
- The [Kharkiv conference paper](https://repository.kpi.kharkov.ua/handle/KhPI-Press/94216) cites AWS chapter 1. The [thesis with the same title](https://openarchive.nure.ua/handle/document/32738) cites chapters 5 and 14. The chapter identifiers refer to the preprints.
- [McDonald and Welland](https://doi.org/10.1007/3-540-45068-8_95) cite the MSF Process Model and Team Model separately. The Team Model card was added from reference 5. The three Microsoft documents identify your role on page 2. Their citations remain distinct from articles you authored.
- The [Azevedo Júnior thesis](https://www.teses.usp.br/teses/disponiveis/85/85131/tde-06042023-122506/publico/2020AzevedoJuniorAprendizado.pdf#page=132) lists the MSF risk paper under Robin. The [Gusmão thesis](https://attena.ufpe.br/bitstream/123456789/1999/1/arquivo5594_1.pdf) replaces a mismatched link to a [2015 article](https://doi.org/10.1016/j.procs.2015.08.619). The [Trimble paper](https://virtualemerge.andrewdevelops.com/Assets/Uploads/ShortPapers/2.pdf) retains the printed title and the CITRENZ 2024 year.

### Two entries held outside the public count

1. **Woo et al.** [Chapter 15](https://doi.org/10.4018/979-8-3693-7812-0.ch015) has no matching pacemaker entry in its [deposited references](https://api.crossref.org/works/10.4018/979-8-3693-7812-0.ch015). The relevant references are in chapter 6 of the same book.
2. **Borle and Zende.** The [deposited metadata](https://api.crossref.org/works/10.48175/ijarsct-23683) attaches the AWS chapter 14 DOI to an entry for the 2021 AWS Well-Architected Framework. The [paper itself, reference 10](https://ijarsct.co.in/Paper23683.pdf#page=11), gives the 2021 framework. It does not establish a citation to your 2025 chapter or the 2026 *Thinking Cybersecurity* preprints. Keep [chapter 9](https://doi.org/10.22541/au.177490746.62271795/v1) and [chapter 10](https://doi.org/10.22541/au.177385896.68564977/v1) in the publication catalogue until an incoming citation can be identified.

### Checks before release

The standalone page passed layout checks at 34 widths from 320 to 1920 pixels. Search, filters, DOI copying, permanent links, expansion controls, record counts and book-specific views were tested in a browser. The navigation script was tested against copies of the relevant published markup. The live WordPress theme and its plugins may apply additional styling or behavior. Third-party sites can restrict access to their pages or PDFs.

