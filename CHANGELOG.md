# Changelog

All notable changes to **Cardmarket Stock Exporter** are documented here.

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), versioning follows [SemVer](https://semver.org/).

---

## [2.5.1] - unreleased

### Fixed

- **Set numbers and codes ended up in `CollectorNumber`.** For some sets the image address on
  Cardmarket has a number such as `42000` in place of a set code, and the export wrote it as the
  collector number. The same happened to set codes such as `40K`. The number now stays in
  `ExpansionCode` only, and `40K` is written to `SetCode`.
- **"Load price trend + collector number" skipped those cards**, and all sets whose code contains
  a digit. It now fills in their collector number. Complete codes such as `OP01-001` stay as they are.

Reported by [garroveta](https://github.com/garroveta), who also sent a fix
([#10](https://github.com/lupzn/cardmarket-stock-exporter/pull/10)).

---

## [2.5.0] - 2026-12-25

### Fixed

- **Bulk Update could change the wrong listing or write a wrong price.** An audit
  on 2026-12-22 found several ways this could happen. As a result some rows that
  used to be changed are now skipped, and each skipped row is named in the preview:
  - *Sold listings.* If the article number from the CSV was gone, the tool took
    your only other listing of the same card with the same language, condition and
    reverse holo, even if that one was foil, signed or priced differently. Now
    foil, first edition, signed, altered and playset have to match as well, and
    the current price and comment have to equal the originals in the CSV. The CSV
    needs all of these columns. Re-matched rows are marked in the preview and counted in
    the confirm dialog. A row with `delete=Y` never deletes a different listing.
  - *Unreadable prices.* "01. Dez" (what German Excel makes of a typed 1.12) was
    read as 1.00, and "1,125" as 1125. Now a price has to be a plain number with at
    most two decimals. A thousands separator is not accepted either: write 1300,00
    instead of 1.300,00.
  - *Edit dialog (without Fast Mode).* The price was typed into whatever form
    appeared. Now the form has to belong to the expected article, otherwise the row
    counts as failed and nothing is saved. A second run in the same tab is refused.
  - *Fast Mode.* Condition, language and reverse holo were written from the CSV
    without being shown. They now come from the Cardmarket form. If the CSV says something else, the row is skipped, with or
    without Fast Mode. If the form has no field for reverse holo and the CSV says Y,
    Fast Mode does not write the row.
  - *Long runs.* Fast Mode wrote back the quantity it had read for the preview, even
    if a copy had been sold since. If the preview data of a row is older than 60
    seconds, the tool now reads the form again and uses the current quantity,
    condition, language, attributes and comment. If the price has changed since the
    preview, the row is skipped, with or without Fast Mode. A dry run names such rows too.
  - *Large decreases.* The 200 % limit never stopped a decrease, 100.00 to 1.00
    went through. Decreases now have their own limit, 50 % by default.
- **"OK" now means checked.** Without "Verify after update" a write is reported as
  "sent, not verified". With it, every price, written comment and delete is read back.
  A delete counts as failed only if Cardmarket still shows the edit form of that listing.
- **The run stops** after 5 failures in a row or when Cardmarket shows the login
  page, and says how many rows were not processed. Before, it could report "30 OK"
  after a logout although only 3 prices had changed.
- **A second run in the same tab** is refused, and the "Abort" button then stops the run
  that is already going on, also after the popup had been closed. When that run ends, its
  result is shown.
- **A run that never starts**, for example because the Cardmarket page has no edit dialog,
  says so. A dry run is no longer called an update in that case.
- **Loading the preview** shows its progress and names a logout or a Cloudflare block
  instead of ending with a script error.
- **Set selection**: the button count follows every tick, the result names the rows
  left out, and the choice before loading works on every analysis, not only the first.
- **Export messages are visible again.** The log had been hidden since 2.3.0.
- **Incomplete exports** (a request that failed for good, a page limit that cuts off
  pages, an aborted run, or too many missing cards) are saved as `…-TEILEXPORT.csv`,
  with a red notice that says what is missing at the end, also with a card language
  filter or without the set loop. A failed request only stops counting as a gap if the
  export went set by set without a language filter and the set is complete after the
  second read. A set whose card count was already reached also counts as settled.
  The count is compared once for the whole export. Up to 3 missing cards
  (offers with a language filter or without the set loop), or 0.05 % of a large stock,
  count as sold during the export: the file keeps its normal name and the log names the
  number. If Cardmarket shows no count to compare with, the
  log says that completeness could not be checked.
- **The last question before a Bulk Update** names deletions in a sentence of their own:
  how many listings get a new price, how many only a new comment, how many are deleted.
  Before, it counted deletions as price changes. Without deletions it reads as before.
- The article number of a re-matched row is escaped in the preview, like every other value there.
- **The dry run** pauses between rows like the real run, with and without Fast Mode. Before,
  the delay you had set applied only to the real run.
- **Want-list edits and deletes** are sent only if the address in Cardmarket's form is a path on
  the same site. Otherwise the entry counts as failed and nothing is sent.
- The line after an export says "1 minute" instead of "1 minutes".
- **Browsers in other languages get English.** With the language on "auto", a French, Italian or
  Spanish browser showed the German interface. Now only German browsers get German.

### Added

- **A pointer to Stock Exporter Pro**, a separate paid extension. The popup has
  four buttons marked PRO: pick list, value history, sales statistics and price suggestions.
  Each opens a box that says what the feature does, with the price and a link to
  lupzn.de/stock-exporter-pro. After an export, one line about Pro appears above the
  support box; its × hides it for good, and the box has an × too. The pointer sends
  nothing, loads nothing until you click the link, and needs no new permission.
- **A question about a review**, once, after your third complete export, with a link to the
  store. It sends nothing. The popup counts complete exports up to three for this, on your
  computer only.
- **Store name and short description in French, Italian and Spanish.** The interface stays in
  German and English.

### Changed

- The name in the Chrome Web Store now says what the tool does. In Firefox it stays as it was.
- The "Rate" button leads Firefox users to Firefox Add-ons, no longer to the Chrome Web Store.
- Switching the language now also translates messages, notices and buttons that are already on
  screen. Several boxes of the bulk update preview were always German and are now translated.
- The "Export selected sets" button is grey and readable while no set is selected.
- The support box no longer says "no ads", since the pointer to Pro is one.
- CSV files above 50 MB are refused before they are read, for Bulk Update and want lists.
  An export of 20,000 listings is less than a fifth of that.
- The browser console no longer shows excerpts of Cardmarket pages or the names of your want
  lists. The Bulk Update keeps address and status of recent responses in the tab, no longer
  their first 500 characters. If the edit form of a listing is not recognised, the log names
  the fields it found and asks you to send those lines.

---

## [2.4.4] - 2026-10-25

### Fixed

- **Fast Mode never ran; every row went through the edit dialog instead.** Reported by Maarten, who wanted to raise the prices on his Yu-Gi-Oh stock. With Fast Mode on, his log said "Bestandsmenge unbekannt" for every row, and the run stopped after the first card.

  Fast Mode sends the number of copies a listing has, and it reads that number from Cardmarket's edit form. The tool looked for a text field named `editAmount`. Cardmarket renders it as a drop-down with one option per copy, the highest one preselected, so the number was never found. Fast Mode then refused the row, as it should when a value is missing, and handed it to the slower route through the edit dialog. That route has a fault of its own: after the first save, the dialog for the next card no longer opens, and every further row ends with `form-timeout-15000`.

  The number is now read from the drop-down's preselected option, which is the value Cardmarket's own form would submit. If no option is preselected, the row still takes the edit-dialog route rather than guessing.

  Checked live on a listing with 61 copies: price raised by one cent and set back, with quantity, condition, language, comment and flags unchanged and the listing not split.

### Known issue

- Without Fast Mode, the edit-dialog route still stops after the first saved card. With Fast Mode working, that route is only used for rows Fast Mode cannot handle. Use Fast Mode for bulk price updates.

---

## [2.4.3] - 2026-10-04

### If you used want-list bulk edit before this version

Wants you changed through a CSV may have lost their quantity (reset to 1), every language but one, their signed and altered setting, and their mail alert. The tool cannot reconstruct what was there. Wants you only exported or deleted are not affected. A fresh export with 2.4.3 shows the real state of every want, which is the quickest way to check.

### Fixed

- **The want-list export wrote `N` for every attribute, whatever the want said.** Reported by Alexander Storm in a Chrome Web Store review: wants that must be foil or signed came out as `IsFoil = N`, `IsSigned = N`.

  A want-list attribute on Cardmarket has three states: must be, must not be, no preference. The list page shows them as `Y`, `N` and `Any`, one table column each. The export never read those columns. It searched the text of the row for words like "foil" or "signed", which the row does not contain, and wrote `N` when it found nothing. So `N` was wrong twice: for wants that require the attribute, and for the far more common "no preference", which is not the same as "must not be".

  The export now reads the attribute columns themselves and writes `Y`, `N` or `Any`. Which column belongs to which field is taken from the page: the column titles are matched against the labels of Cardmarket's own bulk-edit form on the same page. The CSV therefore carries the attributes that game actually has (Magic: `IsFoil`, `IsSigned`, `IsAltered`) instead of a fixed set of five, two of which Magic does not know. A column the tool cannot match is reported in the log and left out, not guessed.

- **`Quantity` was always `1`, and `Language` held one language at most.** The quantity was looked for in an input field the list page does not have, with `1` as the fallback. Of a want that accepts several languages only the first survived. Both are now read from their table cells. Several languages are written comma-separated; an empty cell means any language.

- **Changing one field of a want through the CSV overwrote the others.** The edit request was assembled from the CSV row alone and sent every field, including the ones the export had read wrongly. Measured on a test want, with nothing but the price changed in the CSV:

  | | Quantity | Languages | Foil | Signed | Mail alert |
  |---|---|---|---|---|---|
  | before | 3 | English, German | must be | must not be | on |
  | after  | 1 | English | must be | no preference | off |

  The request also used `1` and `0` where the form expects `Y`, `N` and `0`, never sent `isFoil` at all, filled `isFirstEd` from the `IsPlayset` column, and sent a single printing where a want can hold several.

  Editing now works the way you would do it by hand. For each changed want the tool loads that want's edit form, takes every value as the server has it, replaces only the fields whose column differs from its `_Original` twin in your CSV, and submits the form. Printings, languages, attributes, quantity and mail alert you did not touch go back exactly as they came. The same test now leaves all five columns of the table above unchanged.

- **"OK" only meant that the server had answered.** A request counted as done on HTTP 200, saved or not, and the log told you to go and check by hand. After saving, the tool now loads the form again and compares it with what it sent. An entry counts as OK only when they match; otherwise the log names the fields that did not take. Deletions are checked the same way: the entry has to be gone.

- **The dry run did not look at the entries.** It requested the list page once per row and reported success if the page loaded. It now opens each want, resolves languages, condition and attributes against the real form, and reports wants that no longer exist, without sending anything.

- **A run kept going into a Cloudflare block.** When Cardmarket starts throttling, the run now stops, says how many entries were left untouched, and counts nothing as done that it could not read back. The export does the same and names the lists it could not read, where it used to drop them without a word.

- **Wants without a fixed expansion were exported without a name.** A want set to "any expansion" links to the card's overview page (`/Cards/…`), not to a product page, and the export only recognised product links. `ProductName` and `ProductUrl` stayed empty for what is probably the most common kind of want. If such a want was the only entry on its page, the row was not found as a table row at all and its attributes came out empty too. Rows are now anchored on their own table row, and the card link is taken from the name cell whatever it points to.

- **A price that a spreadsheet had mangled was written as a price.** The max price was accepted as soon as the cell contained a digit. German Excel turns `2.5` into the date `02. Mai` and `1.99` into `Jan 99`; those went through as 2.00 and 99.00, were saved, read back and reported OK. A formula such as `=W2*0,9` yields three decimals, and `2,691` was read as two thousand six hundred ninety-one. The cell now has to be a plain number, with an optional € or EUR. Anything else is listed and skipped, and a single separator followed by exactly three digits is rejected as ambiguous instead of being guessed at.

- **Every row of a want list whose name starts with `#` vanished on upload.** The CSV reader treated any line starting with `#` as a comment, and the list name is the first column. Comment lines are now only recognised above the header row.

- **A CSV saved by Excel in its plain "CSV" format lost its umlauts.** Unlike "CSV UTF-8", that format is written in the Windows code page, so `Französisch` arrived broken and could not be matched to a language. The want-list upload now falls back to that code page when the file is not valid UTF-8.

### Changed

- Attribute cells take `Y`, `N` or `Any`. Also read: yes / no, ja / nein, true / false, wahr / falsch, and an empty cell for any. `Language` takes several names separated by commas. An empty max price, or `0`, removes the price.
- A row with a value the tool cannot read (quantity `0`, an attribute like `maybe`, a price like `02. Mai`) is skipped and listed in the log. The want stays as it is.
- The want-list run shows its progress and can be aborted. It makes three requests per changed want (read, save, read back) where it used to make one, so it takes correspondingly longer.
- Error lines name the card, not its internal ID, and follow the UI language.
- After a live run that sent anything, the loaded CSV is discarded. Its `_Original` columns no longer describe what is on Cardmarket, so the next round starts with a fresh export. If nothing was sent (logged out, wrong game in the tab), the CSV stays loaded and you can retry.
- CSVs exported by 2.4.2 or older can still be uploaded. Only the cells you changed are written, so the wrong `N`s and `1`s in those files do no harm. The log points out that such a file predates the fix.
- `delete` also accepts `J`, `JA`, `WAHR` and `X`.

### Checked

Live on Magic test lists: export of all three attribute states, quantity and two languages; a price-only edit that leaves everything else alone; clearing price and languages; deleting; a want without a fixed expansion; and the error cases unknown language, unknown condition, an attribute the game does not have, and a want that no longer exists.

Offline: 62 CSV cases for the analysis step, 32 runs against a simulated server (saves the server ignores, vanished entries, a logged-out session, throttling mid-run, abort), 15 export cases on rebuilt list pages (single-row lists, wants without a product link, column titles that do not match their form labels, a throttled list), and 19 runs through the popup's three buttons, including the round trip of an untouched export, which has to come back as "nothing to do".

Other games use the same pages. Their attribute columns are picked up from the page, not from a list in the code, but they were not part of the live check.

---

## [2.4.2] - 2026-09-07

### Fixed

- **Bulk Update rejected comma-separated CSVs, and the error message pointed the wrong way.** Reported by Aritz Fernandez, who edits his export in Google Sheets. The export writes semicolons; Google Sheets always writes commas. His whole header therefore parsed as a single column named `ArticleID,Price_EUR,Amount`, and the message listed exactly that. Because `join(", ")` of a one-element list looks identical to three separated names, it read as if the header had parsed correctly and only the rows were broken.

  The separator is now taken from the header row, counting semicolons against commas outside quotes. The header has no decimal commas to confuse the count, and a tie keeps the semicolon. The message now gives the number of columns and quotes each name, and says so plainly when only one column was found.

- **Prices written with a decimal point were multiplied by one hundred.** This one was already in the field and had nothing to do with the separator. The point counted unconditionally as a thousands separator, so `0.02` was read as `2` and `12.50` as `1250`. Anyone editing the export in a spreadsheet set to English hit it. Only the max-change guard stood between that and a stock priced a hundred times too high, which is luck rather than a safeguard.

  Both conventions are read now. With both separators present, the later one marks the decimals. With only one, it is a thousands separator when it occurs more than once or has exactly three digits after it, and a decimal separator otherwise. `1.234` still reads as 1234, and every German case is unchanged.

  Checked against 27 cases covering both conventions, thousands groups, negative values, trailing currency text and empty input.

---

## [2.4.1] - 2026-09-06

### Fixed

- **The want-list export returned one line per list instead of the cards in it.** Reported by asier-paz in [issue #4](https://github.com/LUPZN/cardmarket-stock-exporter/issues/4), whose export showed eight lines for eight lists, none with a card name, each pointing at `/Products/AlteredArt`.

  Cardmarket renders two checkboxes per want: one in the table row (`checkWantsRow[]`) and a second for the narrow layout (`mobileCheckWant`), which sits in an accordion outside the table. The row selector ended in `input[data-id-want]`, so it collected both. Each want was therefore processed twice.

  The duplicates were the visible half of the problem. Entries were located by walking up from a checkbox until an ancestor contained any link with `/Products/` in it, and the mobile checkbox has no card link near it, so that walk kept climbing. Where it stopped decided the outcome. On a German test list it stopped just above each mobile checkbox, producing harmless duplicates that the later de-duplication removed, which is why this was never noticed. Where it climbed past the table instead, every checkbox on the page resolved to the same container and collapsed into a single row, whose "card link" was the `/Products/AlteredArt` entry from the filter navigation and whose `IsAltered`, `IsSigned` and language were read off the filter bar.

  Three changes. Only checkboxes named `checkWantsRow[]` count as want rows, verified against live markup where every one of them sits in a table row. A row container may never span more than one want checkbox. And a link counts as a card link only with at least two path segments after `/Products/`, which `/Products/AlteredArt` and `/Products/Singles` do not have.

  Measured on a live list of three wants: the old code produced six row candidates, the new code produces three, each anchored to its own table row with the correct card link.

- **`WantListName` held `Wantlist 25345330` instead of the list's actual name.** The name was read from the link that carried the list ID, but the card view offers two such links per list: an image link with no text, and a button reading "View / Edit". The first one won, its text was empty, and the column fell back to the ID.

  The name lives in the card's heading, not in either link (`div.card-body > h3`). It is now read from there, walking up from the link and stopping at the first level that has a heading so it cannot drift into the neighbouring card. The link's own text remains the next fallback, which is what the list view provides.

  Checked against a live account: three lists that exported as `Wantlist 25345330`, `Wantlist 25345332` and `Wantlist 25345333` now read `test`, `test2` and `test3`.

---

## [2.4.0] — 2026-08-25

Requested in [issue #3](https://github.com/LUPZN/cardmarket-stock-exporter/issues/3) by mdriessenca-cell: looking up the average price of every card by hand was the last manual step left before repricing. Now the export can bring those numbers with it.

### Added

- **Price trend and the 1/7/30-day averages in the stock export**, behind a new checkbox that is off by default. Adds five columns: `TrendPrice_EUR`, `Avg1_EUR`, `Avg7_EUR`, `Avg30_EUR` and `PriceVsTrend_Pct`. The last one is derived, not fetched — it says how far your own price sits above or below the trend, so you can sort by it and see at a glance what needs adjusting.
- **A 12-hour cache for the fetched values.** Cardmarket recalculates its price statistics once a day, so a second export on the same day costs no requests at all.

### Notes on the cost

Cardmarket publishes these numbers only on the product page, never in your stock listing, so this needs one request per product and print variant. Not per row: conditions and languages of the same card share a lookup, which on a grown stock saves most of the requests.

Measured against a live account: roughly **0.6 s per product** at three parallel requests, with no Cloudflare interference over the sample. Around 300 cards take about three minutes; ten thousand take closer to an hour and a half. That is why the option is off by default, prints a time estimate before it starts, and pairs well with the set export for large stocks. The existing 429 and Cloudflare backoff applies here too, and Abort stops it.

### Foil and Reverse Holo get their own numbers

Cardmarket keeps a separate price guide per print variant, reachable through the same product link plus the parameter behind the "only Reverse?" switch on the product page. A foil row is therefore looked up as foil, a reverse-holo row as reverse holo.

This matters more than it sounds. Thopter Foundry sits at €0.36 normally and €3.94 in foil; Vanquisher's Banner at €5.02 and €16.70. Sharing one value across variants would have put a foil listing roughly 1000% above "its" trend, which is exactly the column someone sorts by before repricing.

Foil and non-foil of the same card therefore count as two lookups. Conditions and languages still share one, since Cardmarket does not split the guide any finer than the variant.

The product link is stripped back to its path before the variant parameter is added. Cardmarket appends your saved account filters to the product links in your stock, and a real export carried `?language=3&isReverseHolo=Y` on every single row, including cards that are not reverse holo. Passed through unchanged, that borrowed parameter would have handed every ordinary card the reverse trend, and it would have done so quietly: the figure looks plausible, it is just the wrong one.

Caught by mdriessenca-cell in [issue #3](https://github.com/LUPZN/cardmarket-stock-exporter/issues/3), who questioned an earlier claim here that the guide was per product only. That claim was wrong: it came from reading the served HTML, which carries a single set of values, without checking what the variant switch does.

### Fixed

- **`ExpansionCode`, `SetCode` and `CollectorNumber` were empty for Magic**, and for every other game that does not print the set code in the card name. Reported by Markus Jost, who could not import his MTG export into another tool.

  The set code was being read from a parenthesis at the end of the card name. Only Pokémon writes one there (`Bisaknosp (sv2a 002)`); a Magic row is just `Zwiespaltsszepter`. The code is now taken from the product image URL instead, which carries it as a folder name (`.../1/SUM/16887/16887.jpg` → `SUM`) in every game and independent of interface language. This costs no extra requests. The page title was the obvious alternative and turned out to be unusable: the German site renders `Sonnenring | Cardmarket`, and only the English and French versions include `(SOC)`.

  The collector number is genuinely absent from the stock listing outside Pokémon, so it is filled from the product page, riding along with the price-trend fetch above at no additional cost.

- **`SetCode` held a version marker instead of a set code** on Magic basic lands. `Gebirge (V.1)` produced `V.1`, which is a print variant, not a set. The name's parenthesis is now trusted only when it agrees with the code from the image URL, so that row now reads `ONS`.

---

## [2.3.1] — 2026-08-23

Polish found while preparing the new store screenshots.

### Fixed

- **Three labels stayed German on an English interface**: the "fetching" state on the confirm button, the `CARDS` column header in both set lists, and the want-list progress line.
- **Sets you hold no cards in are no longer listed** in the set picker. Cardmarket's dropdown includes every expansion, so entries like `Arceus 0` showed up in a list where they could not be selected. The export already skipped them; now they are hidden and counted in the log.
- **The set picker uses the v2.3.0 palette.** It still carried the colours of the old interface and stood out against everything around it.

---

## [2.3.0] — 2026-08-23

Every game Cardmarket sells is now exportable, and along the way several things the export and Bulk-Update relied on turned out to be wrong. Two of them were changing your listings without telling you. Prompted by a store review from Andreas Gast, who pointed out that Cardmarket had outgrown the eight games this extension offered. Thank you!

### Added

- **All 20 Cardmarket games.** The game picker previously offered 8. It now covers every game Cardmarket runs: Riftbound, Star Wars Unlimited, Final Fantasy, Cardfight!! Vanguard, Weiß Schwarz, Battle Spirits Saga, Force of Will, World of Warcraft, Star Wars: Destiny, Dragoborne, My Little Pony and The Spoils join the existing eight.
- **Per-game variant filters.** Cardmarket exposes a different set of variant filters for each game, so the export no longer assumes Pokémon's. Reverse Holo exists only for Pokémon, most games use Foil, Yu-Gi-Oh! uses First Edition, Star Wars: Destiny has "with die", and Force of Will adds Full Art and Uber Rare. The export now reads each game's own filters.
- **All 17 card languages.** Cardmarket lists 17; the filter offered 12. Dutch, Polish, Czech, Hungarian and Thai were missing, and the export's internal subdivision stopped at language 12, so stock in those languages was never checked as its own scope.
- **`FullArt`, `UberRare` and `WithDie` columns** in the stock export, for Force of Will and Star Wars: Destiny. They read `N` for every other game. Bulk-Update reads the CSV by column name, so existing sheets keep working.
- **Fast Mode now honours "verify after update".** The option existed but only ever applied to the slow modal flow; in Fast Mode it was silently ignored. It now re-reads the price from Cardmarket after writing it.
- **Rows that fall back from Fast Mode are reported.** The log now says how many rows went through the slower modal flow and why, grouped by reason. Previously this was only visible in the Cardmarket tab's developer console.

### Fixed

- **Digimon exports failed completely.** The game picker sent `DigimonCardGame`, but Cardmarket's path is `Digimon`, so every Digimon export hit an HTTP 404. One of the eight advertised games had never worked.
- **"Indonesian" filtered Polish.** The card-language checkbox labelled Indonesian sent language ID 13, which is Polish on Cardmarket. Indonesian is 16. Anyone filtering for Indonesian silently got the wrong language.
- **The condition subdivision did nothing.** When a scope hit Cardmarket's 300-listing cap, the export subdivided it by condition. Cardmarket ignores the condition parameter on the stock page entirely (verified: filtering for Mint and for Poor both return the identical, unfiltered result), so that step made seven extra requests per scope and split nothing. It is replaced by **rarity**, which does filter, and whose values are read from the page for whichever game you are exporting.
- **Bulk-Update could overwrite a card's language with German, and its condition with Near Mint.** Fast Mode filled in defaults when a value could not be read from the CSV: language fell back to ID 3 (German) and condition to `NM`, and both were then written to the live listing. The export recognised only 11 of the 17 languages, so Dutch, Polish, Czech, Hungarian, Indonesian and Thai listings were affected, as was any row whose language or condition cell was empty. Language names are now read from Cardmarket's own dropdown, which covers every interface language including French, Spanish and Italian, where none were recognised before. Where a value still cannot be resolved, Fast Mode hands that row to the slower modal flow, which edits Cardmarket's own pre-filled form and therefore updates the price while leaving language and condition untouched. Nothing is guessed any more. **If you have run a Bulk-Update on listings in those languages, or on a CSV with empty language or condition cells, check them.**
- **The listing counter is now read in every interface language.** v2.2.11 compared the export against Cardmarket's result counter by matching words like "Results" and "Ergebnisse". The German stock page says "Treffer", so the check never ran for German users and the v2.2.11 recovery was inactive for them. The count is now read from the `total-count` element Cardmarket renders identically in every language.
- **Fast Mode counted failed updates as successes.** It treated any HTTP 200 as proof the update went through. Cardmarket's AJAX endpoints return validation failures *with* status 200, so a listing whose price was never written still counted as OK. The response is now inspected, and a row that reports an error is handed to the modal flow instead.
- **A capped scope was abandoned when card languages were filtered.** Picking specific card languages in the popup put the language into the base filter, and the subdivision then stopped before it began. A set-plus-language scope over Cardmarket's 300-listing cap was silently truncated. It is now subdivided by rarity and variant like any other scope.
- **Six games had no fallback axis.** Yu-Gi-Oh!, One Piece, Digimon, Flesh and Blood, Cardfight!! Vanguard and Weiß Schwarz have no print variant, so a capped scope could not be split at all if the rarity list was unavailable. Each game now has an ordered list of axes (first edition, signed, altered as applicable), and the subdivision keeps going while a half is still capped, instead of stopping after one split.
- **Want-Lists bulk-edit could send an unrecognised language straight to Cardmarket.** An unresolved language name was passed through as-is. It is now resolved against Cardmarket's own dropdown; if that fails the field is left out and the affected entries are named in the log.
- **A blocked rarity lookup no longer stalls the run.** It retries a 429 once, refuses to treat a Cloudflare page as "this game has no rarity filter", and gives up for the rest of the run after three failures instead of paying the retry cost on every capped scope.

---

## [2.2.12] — 2026-08-23

### Fixed

- **Whole expansions could silently drop out of an export.** A transient empty/challenge response on the *first* page of a set's stock view returned zero rows without erroring — and unlike pages 2+, page 1 was never retried — so the entire set vanished from the CSV with no warning (a real case lost a 913-card set). Page 1 now retries once, like the other pages.

### Added

- **Stock completeness self-check.** After a full export, the tool now reconciles what it captured against Cardmarket's own per-set card counts (the `(N)` numbers in the expansion dropdown, e.g. `Journey Together (913)`). These numbers are identical in every Cardmarket UI language, so unlike the previous "Results" counter — which does not exist on the **German** stock UI, leaving German-language exports unprotected — this check works regardless of language. Any set that came up short gets one automatic re-scan (forced language/condition/reverse-holo subdivision), and the log ends with a clear verdict: `✓ all 36,116 cards across 151 sets exported completely`, or an explicit list of which sets are still short. **Silent under-counts are no longer possible.**

  This closes the gap behind the v2.2.11 recovery on non-English/Spanish UIs, where the result-counter it relied on was never present.

---

## [2.2.11] — 2026-08-10

### Fixed

- **Stock export no longer under-counts large or awkwardly-paginated stock.** Two Cardmarket pagination quirks could silently drop listings from the export:
  - **Sort-order pagination gap:** under some sort orders Cardmarket occasionally omits a listing between pages, even in small sets (e.g. 36 cards exporting as 35). The export now reads Cardmarket's own result counter and, when it collected fewer unique ArticleIDs than Cardmarket reports, re-runs that scope with a different sort order (`price_desc`) and merges the results by ArticleID.
  - **Exact 300-listing cap:** a scope that hit Cardmarket's 300-listing cap could look "complete" — the affected stock view serves 20 rows per page, so the old "last page full" cap check missed it — and skip the language/condition subdivision. Reaching 300 listings now always triggers subdivision.

  Together these recover listings that were previously lost. Diagnosed and verified in detail by a user (Ángel), who confirmed a full export going from 6,853 to the correct 6,964 cards. Thank you! The export now logs a short "pagination recovery" summary when it recovers anything.

---

## [2.2.10] — 2026-08-09

### Added

- **`Foil` column in the stock export.** Completes the variant flags added in v2.2.9 — the exported CSV now has a `Foil` (Y/N) column right next to `ReverseHolo`, read from each listing's foil icon on the stock page. Especially useful for Magic: The Gathering sellers, where Foil is the key variant. Requested by e-mail.

---

## [2.2.9] — 2026-08-06

### Added

- **Variant-flag columns in the stock export.** The exported CSV now has four new Y/N columns next to the existing `ReverseHolo` — **`FirstEd`, `Signed`, `Altered`, `Playset`** — read from each listing's variant icons on the stock page (the same tooltip source as reverse-holo). Requested in [#2](https://github.com/lupzn/cardmarket-stock-exporter/issues/2). The columns are informational in the export; Bulk-Update is unaffected (it still preserves these flags from Cardmarket's own data, and reads the CSV by column name, so existing sheets keep working).

---

## [2.2.8] — 2026-07-16

Fixes Bulk-Update on Cardmarket's newer stock-page markup, plus a pinned-tab targeting bug. Both reported in [#1](https://github.com/lupzn/cardmarket-stock-exporter/issues/1).

### Fixed

- **Fast Mode works on Cardmarket's new stock markup again.** In the same rollout that moved rows from `articleRow<id>` to `stockRow<id>` (see v2.2.6), Cardmarket also moved the CSRF token (`__cmtkn`) off the stock page and into each edit modal. Fast Mode's direct update read that token from the page DOM, found nothing (`__cmtkn missing`), fell back to the modal flow and timed out. It now reads the token from the page when present and otherwise fetches a single edit modal once, caches the token, and reuses it for the whole run — so Fast Mode is markup-independent and works on both the old and new stock pages. (Diagnosed from a user console dump: `cmtknInputs: 0`, `stockRows: 20`, `articleRows: 0`.)
- **Pinned popup no longer targets the wrong tab.** When the popup was pinned into its own window, it kept using the originally-pinned tab without checking it was still on Cardmarket. If that tab had navigated elsewhere, `chrome.scripting.executeScript` failed with Chrome's raw *"Cannot access contents of the page…"*. `getTargetTab()` now re-validates the pinned tab against the extension's host permission (`https://www.cardmarket.com/*`), falls back to a real Cardmarket tab, and returns nothing when none is open — so you get a clear "open your Cardmarket stock page" message instead of the cryptic Chrome error.

---

## [2.2.7] — 2026-07-13

Export gains targeted set selection, and the remaining German-only log lines are now localized.

### Added

- **Targeted set export.** A new "Load my sets" section on the Export tab reads the expansions you actually hold in stock (from Cardmarket's `idExpansion` filter), lists them as checkboxes with a per-set card count, and lets you export only the sets you tick — instead of the whole stock. Counts come from Cardmarket's filter labels when present, otherwise from a light per-set page-1 scan (shown with a `~` when estimated). Partial exports get a filename marker (`…-Pokemon-v2.2.7-3sets.csv`, or the set name for a single set). The existing "Start full export" flow is unchanged, and a targeted run never falls back to a full export.

### Changed

- **All Bulk-Update and Want-Lists log/status messages now follow the selected UI language.** v2.2.6 localized the core analyze-phase lines; this release covers the rest — fetch/preview progress, Slow-Mode/Cloudflare guidance, comment-update warnings, diagnostics, recovery, "update done", and the entire Want-Lists tab. On an English UI the logs are now English throughout (~74 message strings via the `tl()` helper).

---

## [2.2.6] — 2026-07-11

Critical fix: Cardmarket changed their stock-page markup — the extension could no longer read the `ArticleID`, which broke Bulk-Update for everyone. Reported in [#1](https://github.com/LUPZN/cardmarket-stock-exporter/issues/1).

### Fixed

- **ArticleID extraction rewritten for Cardmarket's current markup.** Cardmarket removed the `id="articleRow<id>"` attribute (rows are now `stockRow<id>` and several CSS classes are obfuscated), so every export produced an **empty `ArticleID` column** — and Bulk-Update rejected every row as *"invalid (missing ID)"* before it ever checked your `Price_EUR`/`Comments` edits (hence the confusing "0 user-edits"). `parseRow` now resolves the article ID from, in order: (1) the edit-pencil link's `data-modal="…Article_EditArticleModal?…idArticle=X"`, (2) the amount input's `name="groupCountAmount<id>"`, (3) the row's `onclick`/`stockRow<id>` blob, (4) legacy `articleRow<id>` fallback. Triple-redundant, so a single future markup tweak won't break it again.
- Stock Export and Bulk-Update both work again with no workflow change — just re-export once with this version.

### Changed

- **Bulk-Update log/status messages now follow the selected UI language.** On an English UI the core analyze-phase messages (CSV read, price comparison, skip-fetch summary, "no edits detected", "X rows invalid", "nothing to do", wrong-CSV/column errors, etc.) were still shown in German — confusing for non-German users (also surfaced via #1). Added a lightweight inline bilingual helper (`tl()`) driven by the current UI locale.

### Notes

- Only the ID extraction was affected; card name, price, `idProduct`, condition, language etc. were always read correctly, so **Want-Lists and the CSV structure are unchanged**.
- Remaining verbose Export/Want-Lists log lines are still German-only and will be localized in v2.2.7.

---

## [2.2.5] — 2026-05-06

Codebase audit + variant-flag preservation hardening.

### Fixed

- **`directUpdate` now preserves all variant flags** (`isFoil`, `isSigned`, `isAltered`, `isFirstEd`, `isPlayset`) from the article's current Cardmarket state, not just `isReverseHolo` from CSV. Previously these flags were never sent → CM may have stripped them silently for foil/signed/altered cards. Now `fetchArticleState` reads each flag's checkbox/input from the modal-form HTML and pipes the values through to `directUpdate` so the listing keeps its variant attributes after bulk price/comment update.
- **Robust form-detection** propagated to all 4 modal-parsing call sites (was already in 2 of them: `fetchArticleState`, `fastUpdate`; now also in `parseCurrentPrice` and `openModalAndGetFormCore`'s mutation observer + shown-handler). Consistent `form[id^="Edit"] || closest("form") of input[name="price"]` fallback everywhere.

### Internal

- i18n key coverage audit: all 82 keys referenced in popup.js + popup.html exist in both DE and EN messages.json (no missing translations).
- 20 unused i18n keys retained in messages.json for future log-message localization (csv_*, update_*, wants_*, cf_*).

---

## [2.2.4] — 2026-05-06

Reverse-Holo bulk-update fix + Fast-Mode form-detection robustness.

### Fixed

- **Reverse-Holo cards silently skipped/dropped during bulk-update.** Reported by LUPZN. Root cause: `directUpdate()` (the verified Direct AJAX endpoint) never passed the `isReverseHolo` form field to `/AjaxAction/Article_EditSingleArticle`, so Cardmarket either rejected the update or stripped the reverse-holo flag from the listing. Fixed: `directUpdate` now passes `isReverseHolo` (`1`/`0` derived from CSV's `ReverseHolo` Y/N column) on every update, plus pass-through fields for `isFoil` / `isSigned` / `isAltered` / `isFirstEd` / `isPlayset` if available on the update object.
- **Fast Mode form-detection** updated to match v2.2.3's robust selector. Previous `form[id^="Edit"]` query missed extension-articles and any other modal whose form-id pattern differs. Now falls back to "any form containing `input[name="price"]`".

---

## [2.2.3] — 2026-05-06

Likely fix for the extension-set bulk-update issue.

### Fixed

- **Robust modal-form detection.** Previous selector `form[id^="Edit"]` missed extension-articles whose form id pattern differs. Now falls back to "any form containing an `input[name="price"]`" — should catch regular articles, extension articles, language-variants, and any future form-id changes from Cardmarket.
- Comments-textarea lookup also relaxed to fall back to document-level if no enclosing form is found.

### Added — Diagnostics

- When the modal-form parser fails for any article, captures up to 3 sample diagnostics: article ID, all form IDs found, all input/textarea names found, plus first 800 chars of HTML. Logged to popup + browser console for paste-back debugging.

### v2.2.2 (rolled into 2.2.3)

Diagnostic release for the extension-set bulk-update issue surfaced by LUPZN. Verified via DevTools trace that the modal URL is identical for ext-articles (`/Modal/Article_EditArticleModal?idArticle=X`) and returns 200 OK — root cause is form-detection, not endpoint mismatch.

---

## [2.2.2] — 2026-05-06

Diagnostic release for extension-set bulk-update issue.

### Investigation

User-reported (LUPZN, follow-up): comment edits on extension/expansion sets (e.g. "Black Bolt JP: Ergänzungen", SetCode `x-...`) are silently skipped during bulk-update **even when the "Comments mit-updaten" toggle is ON** — regular sets get their comments updated correctly in the same run. The v2.2.1 silent-skip-warning fix did not address this case. Suspected root cause: the `/Modal/Article_EditArticleModal?idArticle=X` endpoint may return no edit-form for extension-article IDs → fetch returns null → status "not found" → row not applied. Cannot confirm without a DevTools network trace.

### Added — Diagnostics

- **Per-Expansion status breakdown** after analyze. Lists every expansion with a row count breakdown: ok / not-found / unchanged / capped. Surfaces patterns like "expansion X has 100% not-found" immediately.
- **Extension-set auto-detection** — expansions matching `/erg[äa]nzung|extension/i` with 100% not-found rows trigger a special diagnostic block requesting a DevTools network trace of the modal-load URL.
- **Sample articleIDs** for problematic expansions: prints first 3 `articleId / idProduct / language / condition / expansion` tuples for direct DevTools inspection.

---

## [2.2.1] — 2026-05-06

Defensive fix for users who forget the "Update comments" toggle.

### Fixed

- **Silent-skip of comment-only edits when "Update comments" toggle was OFF.** Pre-existing bug surfaced by LUPZN's investigation: the v2.1 Skip-Fetch optimization treated comment-only edits as "no change" when the toggle was off, even if the user had actually edited the Comments column. Now the analyzer detects when `Comments` differs from `_OriginalComments` even with the toggle off, counts those rows, and surfaces a loud red warning in the preview area listing affected articles. The user must now either enable the toggle or explicitly accept that comment edits will be ignored.
- Diagnostic logs now show up to 3 sample silent-skip cases with article ID, expansion, old comment, new comment for quick verification.

> Note: this fix is **defensive** — it does NOT address the toggle-ON extension-set bug. See v2.2.2 for that investigation.

---

## [2.2.0] — 2026-05-03

i18n release — UI now supports German + English with auto-detection from browser locale plus manual override toggle.

### Added

- **`_locales/de/messages.json` + `_locales/en/messages.json`** — Chrome standard i18n dictionaries with ~100 keys covering UI labels, buttons, hints, banners, progress text, and key log/error messages.
- **i18n.js** helper module — hybrid approach combining `chrome.i18n.getMessage()` (browser-locale-based) with `chrome.storage.local` override for in-popup language toggle.
- **🌐 UI Language toggle** in popup header — Auto / 🇩🇪 DE / 🇬🇧 EN. Override persists across sessions via `chrome.storage.local`.
- **`storage` permission** added to manifest for persisting the user's preferred UI language.

### Changed

- `manifest.json` — `name`, `description`, `default_title` now use `__MSG_*__` placeholders. `default_locale: "de"` set as fallback.
- `popup.html` — all visible UI strings (labels, buttons, hints, options) now carry `data-i18n*` attributes for runtime translation.
- `popup.js` — wired i18n init at startup, replaced key user-visible strings with `t()` helper calls (progress text, error logs, status banners, button labels).

### Compatibility

- Existing v2.1 installs auto-update without data loss. Stored UI language preference: defaults to "auto" (browser locale).
- Existing CSV exports remain compatible — CSV column structure unchanged.
- Some verbose internal log messages remain in German for v2.2 and will be fully translated in v2.3.

---

## [2.1.0] — 2026-04-29

Major release driven by community feedback from Reddit (r/Cardmarket) and direct user reports. Focus: hardening Bulk-Update against real-world edge cases + Want-Lists support + speed.

### Added — Stock Export

- **CSV Header Metadata**
  CSV files now begin with a comment line `# CMSE-META | exported=ISO | lang=XX | game=XX | tool=vX.Y.Z`. Used by Bulk-Update to detect tab-mismatch and stale-export warnings. Backwards compatible — old CSVs still parse fine.
- **`idProduct` column**
  New column extracted from row markup (multiple fallback sources: data attributes, hidden inputs, edit-link href, onclick blobs). Required for the new idArticle auto-rebind feature.
- **`SetCode` + `CollectorNumber` columns**
  Parsed from `ExpansionCode` (e.g. `sv2a 063` → `sv2a` + `063`). `ExpansionCode` is preserved for backwards compatibility. Handles edge formats like `001/250` and pure-numeric collector numbers.
- **Cascading Filter for >300-listing expansions**
  When an expansion's listings exceed Cardmarket's per-query cap (~300 with sortBy), the scraper now auto-splits by `idLanguage` → `idCondition` → `isReverseHolo` until each sub-query stays under the cap. Power sellers with thousands of variants per set will no longer silently lose entries.

### Added — Bulk Update

- **idArticle Auto-Rebind**
  When the price-fetch returns 404 for a stale `idArticle`, the tool now refetches `/Stock/Offers/Singles?idProduct={idProduct}` and tries to match an active listing on `(language, condition, isReverseHolo)`. Unique match → automatic rebind, original ID seamlessly replaced under the hood. Multi-match or no-match → kept as "not found" for safety. The preview UI shows a `↻NEW_ID` badge on rebound rows and a green banner with the rebind count.
- **Stale-Export Sanity Check**
  Two new warnings:
  - CSV older than 24h → `⚠ CSV ist Xh alt — empfohlen: vor Bulk-Update neu exportieren`
  - More than 5% of IDs not found after rebind attempts → recommendation to re-export
- **Tab-Mismatch Detection**
  Compares CSV's `lang`/`game` metadata against the active Cardmarket tab. Mismatch shows a confirm dialog before continuing — prevents the common failure mode of "exported from `/de/Pokemon/`, ran update on `/en/Magic/`, all 5000 IDs 404'd."
- **Comments Bulk-Edit**
  New "Comments mit-updaten" toggle. When enabled, abweichende `Comments` in the CSV are written back to Cardmarket along with prices. Safety default: empty CSV comments are ignored (won't accidentally wipe existing comments). Diff preview shows a second row per article when comments will change, with truncated old/new text and full text in the tooltip.
- **⚡ Fast Mode / Direct Mode (opt-in, recommended for >100 items)**
  Direct AJAX POST to `/{lang}/{game}/AjaxAction/Article_EditSingleArticle` — verified via DevTools network trace. Skips modal-fetch + modal-render + Bootstrap-init entirely. **1 POST per article instead of 2-3**. ~10× faster than modal-flow, ~70% less Cloudflare load. Eliminates "modal did not load form within 5s" errors entirely. Auto-fallback to modal-flow on any per-request error.
  **Production-verified:** 1201 cards price-update in single run with 0 errors using Fast Mode + Slow Mode (LUPZN, 2026-05-01). Second run: 1900+ cards Comments-bulk-update successful (LUPZN, 2026-05-02). Recommended setup for >1000 items: ⚡ Fast Mode + 🐢 Slow Mode + Pin-to-Window, **keep popup in foreground for the full run, do not use Cardmarket manually during the run** (no tab switching, no parallel edits).
- **🐢 Slow Mode (recommended for >500 items)**
  Reduces request rate to ~1 req/2s — stays under Cloudflare Bot Management thresholds. Sequential batches with explicit pauses. Trade-off: ~40 min wall-time for 1200 items, but bulletproof success rate. Auto-warns if >500 items submitted without Slow Mode active.
- **🛡️ Cloudflare Detection + Cascade-Abort**
  Detects CF challenge responses (status 403/520/521/522/524, body markers like "Just a moment", "Checking your browser"), backs off with exponential pause (5s/10s/15s/20s/up to 90s for CF-specific codes). If 20 consecutive fetch fails detected → auto-abort with clear recovery instructions (close tabs, wait 10-15 min, clear cookies, re-login, retry with Slow Mode).
- **♻️ Skip-Fetch Optimization**
  CSV exports now include `_OriginalPrice_EUR` + `_OriginalComments` reference columns. On re-import, only rows where the user actually edited a field get fetched from Cardmarket. 1500 rows with 50 edits → 50 fetches instead of 1500. Massive reduction in CF-load.
- **🎯 Set-Filter (pre-fetch)**
  After CSV analysis, a checkbox panel shows all expansions with their edit-counts + total card-counts. User can deselect sets to skip — selected-out sets are not fetched and not updated. Live-updates the [Bestätige Update]-button count as user toggles.
- **idProduct Recovery from Excel**
  Same scientific-notation salvage as `ArticleID` now applies to `idProduct` (Excel mangles long IDs into `1.23e+10` format).

### Added — Want-Lists (new feature)

- **Want-Lists Export**
  Brand-new `📋 Wants` tab. Auto-discovers all your wantlists from `/Wants`, then paginates each `/Wants/EditWantsList/{id}` to build a combined CSV. Columns: `WantListName, idWantsList, idProduct, idWant, ProductName, Expansion, ExpansionCode, Language, MinCondition, IsFoil, IsSigned, IsAltered, IsPlayset, IsReverseHolo, MaxPrice_EUR, Quantity, ProductUrl, delete`. Use case: cleaning up old wantlists after years of buying.
- **Want-Lists Bulk-Delete via CSV**
  Edit the exported CSV in Excel/Sheets, set `delete=Y` on rows you want gone, re-upload. Tool validates IDs, shows preview, requires confirmation before live delete. Dry-Run is on by default for safety.

### Changed

- **License: MIT → GPL-3.0** (relicensed starting v2.1). Forks and derivative Chrome Web Store uploads must now remain open-source under GPL-3.0 and disclose their source. Existing v1.0–v2.0 releases stay under MIT.
- `manifest.json` version bumped 2.0.0 → 2.1.0
- `parseCsv` now skips comment lines (lines starting with `#`) and surfaces metadata as third return value
- `scrapePages` signature changed from `(idExpansion, label, ...)` to `(filterObj, label, ...)` and returns `{added, capSuspect, totalPagesSeen, pagesFetched}` instead of just `added`. Driven by Cascading Filter requirements.

### Compatibility

- v2.0 CSVs (without `# CMSE-META` header, without `idProduct`/`SetCode`/`CollectorNumber` columns) still parse and bulk-update — `idProduct` will simply be empty for those rows, which means **no auto-rebind** is possible. Re-export with v2.1 is recommended for active sellers.
- New CSV columns are appended; existing column positions unchanged. Excel/Sheets workflows that reference columns by name continue to work.

### Known limitations

- **Popup must stay in foreground during Export/Bulk-Update — and Cardmarket must NOT be used manually during the run.** Chrome MV3 terminates popup-context on blur, killing the scrape/update loop silently. Manual Cardmarket activity (clicks, edits, second tab, mobile app) collides with scraper fetches (CSRF rotation, session conflicts, CF rate-spike) → run aborts. **Recommended setup:** open Cardmarket in one Chrome window (Tab A), click **📌 Pin-to-Window** to detach the extension into its own window (B, 720×1000), place A + B side-by-side, and let the run finish — do not switch the Cardmarket tab, do not minimize window B, do not interact with Cardmarket anywhere else until done. Service-Worker migration planned for v2.2.
- **Want-Lists Bulk-Delete endpoint** is based on the most likely Cardmarket pattern (`POST /Wants/EditWantsList/{id}` with `action=remove`). If your account uses a different flow, please file an issue with a DevTools network-trace of a manual delete.
- **Fast Mode** assumes the form's `action` URL accepts the same FormData payload as the Bootstrap modal submit. Auto-fallback to modal-flow on any error keeps the run safe, but if you see consistently high fallback counts, switch off Fast Mode and report the response status.
- **Cascading Filter language IDs** cover IDs 1-12 (DE, EN, FR, ES, IT, S-CN, JP, KO, RU, PT + buffer). New Cardmarket languages added later may need a manifest bump.

### Acknowledgements

This release exists thanks to detailed feedback from r/Cardmarket users:
- Cascading-filter request from a user pointing out variant-rich expansions
- idArticle-drift technical writeup from an experienced API user
- Bug report on "262 ArticleIDs not found" that turned out to be the same drift issue
- Want-Lists export request (cited by 2 different users in the same thread)
- Comments bulk-edit request (also cited by 2 different users)
- Direct-AJAX speed suggestion from a Cardmarket-API power user

---

## [2.0.0] — earlier

- Initial Bulk Price Update via CSV-Import
- 8 games, 5 languages
- Pin-to-window
- Auto-pause on HTTP 429
- Excel-formula-wrapped IDs (avoid scientific-notation mangling)
- Live diff preview, dry-run mode, max-change-% safety cap
- Verify mode (re-fetch each price after update)

## [1.0.0] — initial

- Stock-only export to CSV
- Per-expansion iteration to bypass 300-entry cap
- 8 games, 5 languages

---

Maintained by [LUPZN](https://github.com/lupzn). Issues + PRs welcome.
