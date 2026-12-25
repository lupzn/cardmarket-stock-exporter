# Cardmarket Stock Exporter

<p align="center">
  <img src="icons/icon-128.png?v=2" alt="Cardmarket Stock Exporter Logo" width="96" height="96">
</p>

<p align="center">
  <b>Export your complete Cardmarket stock &amp; wantlists to CSV — and bulk-update prices &amp; comments via CSV import.</b><br>
  Every game Cardmarket sells · German/English UI · Chrome and Firefox · bypasses the 300-entry pagination limit.
</p>

<p align="center">
  <sub>🦊 Now also for Firefox: <a href="https://addons.mozilla.org/firefox/addon/cardmarket-stock-exporter/">install from Firefox Add-ons</a>. Same features as the Chrome version.</sub>
</p>

<p align="center">
  <a href="https://chromewebstore.google.com/detail/fdhioinnlcopijnekmkpfkopeplpgdkj"><img src="https://img.shields.io/badge/Chrome%20Web%20Store-Install-4285F4?logo=google-chrome&logoColor=white" alt="Chrome Web Store"></a>
  <a href="https://addons.mozilla.org/firefox/addon/cardmarket-stock-exporter/"><img src="https://img.shields.io/badge/Firefox%20Add--ons-Install-FF7139?logo=firefoxbrowser&logoColor=white" alt="Firefox Add-ons"></a>
  <a href="https://github.com/LUPZN/cardmarket-stock-exporter/releases/latest"><img src="https://img.shields.io/github/v/release/LUPZN/cardmarket-stock-exporter?color=2563eb" alt="Latest Release"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-GPL--3.0-blue.svg" alt="GPL-3.0 License"></a>
  <a href="https://www.paypal.com/donate/?hosted_button_id=X8MG6CZK2PETS"><img src="https://img.shields.io/badge/PayPal-Donate-ffc439?logo=paypal&logoColor=white" alt="Donate via PayPal"></a>
</p>

---

## 🎯 Why This Tool?

Cardmarket does not provide a built-in way to export your full stock as CSV. Their web UI caps unsorted stock views at ~300 entries and has no bulk export button. If you manage thousands of cards, keeping an accurate inventory (quantity, unit price, total value) is painful.

This Chrome extension scrapes your own stock listings page-by-page, **per expansion**, bypassing the pagination limit, and builds a clean CSV with everything you need for accounting, insurance, or portfolio tracking.

Tested on collections with **19,000+ cards**. Works reliably.

---

## ✨ Features

### 📥 Stock Export
- **Full stock export** — handles 20,000+ cards without issues
- **Every game Cardmarket sells** *(v2.3)* — all 20 of them, each with its own variant filters (Reverse Holo, Foil, First Edition, With Die, Full Art, Uber Rare — whichever that game actually has)
- **All 17 card languages** *(v2.3)* — individually filterable
- **5 Cardmarket site locales** — `/de/`, `/en/`, `/fr/`, `/es/`, `/it/`. Determines the language of set and card names in your CSV
- **Stock completeness check** *(v2.2.12)* — compares the export with Cardmarket's own counts, per set or, with a card language filter or without the set loop, per search. It counts cards per set and offers per search. Up to 3 missing cards or offers (0.05% of a large stock) count as sold during the export and are only named in the log. If Cardmarket shows no count, the log says that completeness could not be checked
- **Live progress bar** — current expansion, page number, running total
- **Cancel button** — abort mid-export, keep what was already collected
- **Auto-calculates total value** — unit price × quantity per row + grand total
- **Deduplication** — via Cardmarket article ID, no duplicate rows
- **Rate-limit aware** — automatic 10-second pause on HTTP 429
- **Excel-ready CSV** — UTF-8 BOM, semicolon separator, proper escaping
- **📈 Price trend, 1/7/30-day averages and collector numbers** *(v2.4, opt-in)* — the numbers Cardmarket only shows on the product page, brought into the CSV, plus a derived `PriceVsTrend_Pct` column to sort by. Foil and reverse-holo rows get their own values, because Cardmarket keeps a separate guide per print variant. One request per product and variant (not per row) at roughly 0.6 s each, cached for 12 hours, with a time estimate before it starts. Off by default; for large stocks combine it with the set export.

### ✏️ Bulk Price Update *(v2.0, hardened in v2.1)*
- **Edit prices in Excel/Google Sheets**, re-upload CSV → all listings updated on Cardmarket
- **Live preview with diff** — see exactly what changes before confirming
- **Dry-Run mode** — test without actually updating
- **Price limits** — rows that change by more than 200% or drop by more than 50% are skipped and named (both adjustable)
- **Unreadable prices are skipped, not guessed** — a price is a plain number with at most two decimals, without a thousands separator (`1300,00`, not `1.300,00`)
- **Skip unchanged rows** automatically
- **~1.5 seconds per card** in modal-flow, **~300-400ms in Fast Mode** (v2.1)
- **Verify mode** — reads prices, written comments and deletes back from Cardmarket. Only a confirmed row counts as "OK". Without Verify, or if the answer is unclear, it is reported as "sent, not verified". Condition, language and attributes are not compared
- **Stop rule** — the run stops after 5 failures in a row or when Cardmarket shows the login page, and says how many rows were not processed
- **idArticle Auto-Rebind** *(new in v2.1)* — when Cardmarket re-issues an internal article ID after edits, the tool looks the product up by `idProduct` and takes your only listing with the same language, condition, reverse holo, foil, first edition, signed, altered, playset, comment and original price. Never for `delete=Y` rows
- **Stale-Export warning** *(new in v2.1)* — flags CSVs older than 24h or runs where >5% of IDs come back 404
- **Tab-Mismatch detection** *(new in v2.1)* — compares CSV's locale/game metadata against the active Cardmarket tab and warns before running
- **Comments Bulk-Edit** *(new in v2.1)* — toggle to push CSV `Comments` back to Cardmarket alongside prices. With the toggle on, an empty CSV cell clears the comment; the log says how many before you confirm. With it off, comments are left alone.
- **⚡ Fast Mode** *(new in v2.1, opt-in)* — direct AJAX POST instead of native Bootstrap modal submit. 4-5× faster, auto-fallback to modal-flow on error. Quantity, condition, language and attributes come from Cardmarket's own form, never from the CSV.

### 📋 Want-Lists *(new in v2.1)*
- **Export all wantlists** — auto-discovers each list, paginates entries, outputs combined CSV with `WantListName` column
- **Bulk-Delete via CSV** — edit CSV, set `delete=Y` on entries to remove, re-upload. Dry-Run on by default. Use case: cleaning up years of stale "still want this" entries after you've bought them.
- **Bulk-Edit via CSV** *(rewritten in v2.4.3)* — change language, condition, attributes, max price or quantity in the CSV and re-upload. Only the fields you changed are written; everything else on the want stays as it is, and each change is read back from Cardmarket before it counts as done.

### 🧾 Pick List *(Stock Exporter Pro)*
The pick list for paid orders (sorted by set, name, number, order or description, printable) is part of **Stock Exporter Pro**, a separate paid extension with a 7-day free trial. This extension stays free and open source; its popup has four small buttons marked PRO (pick list, value history, sales statistics, price suggestions) with a link to [lupzn.de/stock-exporter-pro](https://lupzn.de/stock-exporter-pro). It sends nothing anywhere.

### 🔧 Quality of Life
- 🌐 **German / English UI** *(v2.2)* — auto-detected from your browser language, plus a manual toggle (Auto / 🇩🇪 DE / 🇬🇧 EN) in the popup. Bulk-Update status messages follow the selected UI language *(v2.2.6)*.
- 📌 **Pin to window** — detach popup so it stays open during long operations
- 🌍 Auto-detect card language + game from current tab
- **Metadata in the filename** *(v2.1)* — exports are named `cardmarket-stock-{date}-{locale}-{game}-v{version}.csv`. Bulk-Update reads it back for tab-mismatch and stale-export warnings. It used to be a comment line inside the file, but Excel mangled it on re-save. If reading the pages of a set or search failed for good, the run was aborted, a page limit cut pages off or more cards or offers are missing than the tolerance allows, the name ends in `-TEILEXPORT.csv` and a red notice says what is missing. Only a set-by-set export without a card language filter reads an incomplete set a second time; if the set is complete then, the failed request no longer counts. A set whose card count was already reached also counts as settled.

## 📋 CSV Columns (Stock Export)

| Column | Description |
|--------|-------------|
| `ArticleID` | Cardmarket internal article ID |
| `idProduct` *(v2.1)* | Cardmarket internal product ID — used for auto-rebind on bulk-update |
| `Name` | Card name including set code |
| `ExpansionCode` | Combined set + collector code (e.g. `sv2a 063`) — kept for backwards compat |
| `SetCode` *(v2.1, fixed in v2.4)* | Set code only (e.g. `sv2a`, `SUM`). Read from the product image URL, so it works for every game, not just the ones that print it in the card name. Empty if Cardmarket uses only a number there; that number is in `ExpansionCode` |
| `CollectorNumber` *(v2.1, fixed in v2.4)* | Collector number only (e.g. `063`, or `001/250`). Outside Pokémon the stock listing does not carry it; tick **"Load price trend + collector number"** to fill it from the product page |
| `Expansion` | Full expansion name (e.g. `Pokémon Card 151`) |
| `Rarity` | Card rarity (Common, Uncommon, Rare, ...) |
| `Language` | Card language |
| `Condition` | Short condition (NM, EX, LP, ...) |
| `ConditionFull` | Full condition name (Near Mint, ...) |
| `ReverseHolo` | Y if Reverse Holo, N otherwise |
| `Foil` *(v2.2.10)* | Y if Foil |
| `FirstEd` / `Signed` / `Altered` / `Playset` *(v2.2.9)* | Variant flags (Y/N), read from the listing's icons |
| `FullArt` / `UberRare` / `WithDie` *(v2.3)* | Variant flags for Force of Will and Star Wars: Destiny. `N` for every other game |
| `Comments` | Your listing comments — **editable** for Bulk-Update |
| `_OriginalComments` *(v2.1)* | **Read-only reference** — leave untouched. Used for Skip-Fetch optimization (compares against `Comments` to detect user edits → fetches Cardmarket only for changed rows → drastically reduces Cloudflare load). |
| `Price_EUR` | Unit price in EUR — **editable** for Bulk-Update |
| `_OriginalPrice_EUR` *(v2.1)* | **Read-only reference** — leave untouched. Same Skip-Fetch role as `_OriginalComments`. |
| `Amount` | Quantity in stock |
| `Total_EUR` | Price × Amount |
| `TrendPrice_EUR` *(v2.4)* | Cardmarket price trend. Only present when **"Load price trend + collector number"** was ticked |
| `Avg1_EUR` / `Avg7_EUR` / `Avg30_EUR` *(v2.4)* | 1-, 7- and 30-day average sale price |
| `PriceVsTrend_Pct` *(v2.4)* | Derived: how far `Price_EUR` sits above (+) or below (−) the trend, in percent. Sort by it to find what needs repricing. Empty when either value is missing |
| `ProductUrl` | Direct link to the card on Cardmarket |
| `ImageUrl` | Direct link to the card image |
| `delete` | Set to `Y` to remove the listing during Bulk-Update. Default `N` |

Export metadata (timestamp, locale, game, tool version) lives in the **filename**, not inside the file. Bulk-Update parses it from there.

## 📋 CSV Columns (Want-Lists Export, v2.1)

| Column | Description |
|--------|-------------|
| `WantListName` | Name of the wantlist this entry belongs to |
| `idWantsList` | Cardmarket internal ID of the wantlist |
| `idProduct` | Cardmarket internal product ID |
| `idWant` | Cardmarket internal want-entry ID — used for bulk-delete |
| `ProductName` | Card name |
| `Expansion` / `ExpansionCode` | Expansion info |
| `Language` | Accepted languages, comma-separated *(all of them since v2.4.3)*. Empty = any |
| `MinCondition` | Minimum acceptable condition |
| `IsFoil` / `IsSigned` / `IsAltered` / … | Attribute requirements exactly as on the list page *(v2.4.3)*: `Y` = must be, `N` = must not be, `Any` = no preference. Which columns exist depends on the game; they are read from the page |
| `MaxPrice_EUR` | Your maximum buy price. Empty = none |
| `Quantity` | How many you want *(read from the page since v2.4.3)* |
| `_Original…` | One twin per editable column. Leave them alone: Bulk-Edit compares each column with its twin to find what you changed |
| `ProductUrl` | Direct link to the card |
| `delete` | Default `N`. Change to `Y` and re-upload to remove that entry via Bulk-Delete. |

---

## 🚀 Installation

### Option A — Chrome Web Store (recommended)

1. Open the [Chrome Web Store listing](https://chromewebstore.google.com/detail/fdhioinnlcopijnekmkpfkopeplpgdkj)
2. Click **"Add to Chrome"**
3. Confirm the permissions
4. Done — icon appears in the Chrome toolbar

### Option B — Firefox Add-ons

1. Open the [Firefox Add-ons listing](https://addons.mozilla.org/firefox/addon/cardmarket-stock-exporter/) (Firefox 140 or newer, desktop only)
2. Click **"Add to Firefox"** and confirm the permissions
3. If Firefox asks for access to www.cardmarket.com, allow it (also under `about:addons` → the extension → **Permissions**)
4. Firefox closes the popup when the save dialog opens; the CSV is still saved. For long runs, use the 📌 pin button so the window stays open.

### Option C — Manual install from source (developer mode, Chrome)

1. Download the latest release ZIP from [Releases](https://github.com/LUPZN/cardmarket-stock-exporter/releases/latest)
2. Extract the ZIP anywhere on your computer
3. Open Chrome → `chrome://extensions`
4. Toggle **Developer mode** (top right)
5. Click **Load unpacked**
6. Select the extracted folder
7. Extension appears in the toolbar

---

## 📖 Usage

1. Log in to [cardmarket.com](https://www.cardmarket.com)
2. Open your stock page, for example:
   `https://www.cardmarket.com/en/Pokemon/Stock/Offers/Singles`
3. Click the **Cardmarket Stock Exporter** icon in the Chrome toolbar
4. The language and game are auto-detected from the current tab
5. Adjust options if needed:
   - **Max pages** — set `0` for all pages
   - **Delay (ms)** — 500ms is a good default; raise to 1000 if you hit rate limits
   - **sortBy=name_asc** — should stay enabled (unlocks full pagination)
   - **Iterate per expansion** — **required** to export more than 300 cards
6. **Tip:** click the **📌 Pin** button top-right to detach the popup into its own window — it won't close when you accidentally click elsewhere
7. Click **"Start full export"**
8. Wait for the export to finish (progress bar shows live status)
9. When finished, Chrome opens a **Save As** dialog and you choose where the CSV goes. The suggested file name is:
   `cardmarket-stock-{date}-{locale}-{game}-v{version}.csv`
   A set export or a partial export appends a suffix to that name.

### What you will see during export

```
Expansion 12/67 Pokemon-Card-151 | Page 4 | Rows 1247 | Stock 2891
```

- `12/67` — current expansion index vs total detected
- `Page 4` — current page within that expansion
- `Rows 1247` — cumulative listings collected (after deduplication)
- `Stock 2891` — sum of all Amount values (actual card count)

---

## ✏️ Bulk Price Update Workflow

1. **Export** your stock first (Export tab) — gives you a CSV with `ArticleID` + `Price_EUR` columns
2. **Edit prices in Excel/Google Sheets** — change `Price_EUR` values for the rows you want to update
3. Save as CSV (keep semicolon separator, UTF-8 encoding)
4. **Switch to "Bulk Update" tab** in the extension
5. **Upload the edited CSV** via "Datei wählen"
6. **Click "CSV analysieren + Preview"** — extension fetches current prices from Cardmarket and shows diff:
   - Green = price increase
   - Red = price decrease
   - Greyed out = will be skipped
   - Boxes above the table name rows with an unreadable price, rows whose condition, language or reverse holo differ between CSV and Cardmarket (skipped), and re-matched rows
7. Adjust safety options:
   - **Max Preis-Änderung (%)** — caps maximum allowed change. Default 200%. Increase if you have legitimate huge changes.
   - **Max Preis-Senkung (%)** — separate cap for decreases. Default 50%.
   - **Delay pro Update** — milliseconds between updates. Default 250ms. Increase if you hit rate limits.
   - **Dry-Run** — runs the entire flow but skips actual write to Cardmarket. **Test with dry-run first!**
   - **Verify nach Update** — reads each row back after writing (slower). Without it the result says "sent, not verified"
8. **Click "Bestätige Update: X Artikel"** — confirms then runs
9. Live progress shows current article + step
10. **Cancel** anytime — already-updated articles stay updated

### Safety guarantees

- Unchanged rows are skipped automatically (only diffs are sent)
- Caps on increase and decrease prevent accidental destructive edits
- Fast Mode reads a row again if its preview is older than 60 seconds. If the price has changed since the preview, the row is skipped, with or without Fast Mode
- The edit dialog is only filled in if its form belongs to the expected listing
- Only one run per tab
- Confirmation dialog before any live write
- Per-article error logging — see exactly which IDs failed
- Cardmarket's own form validation runs (price pattern, etc.)

---

## ❓ FAQ

### Is this tool safe? Does it steal my Cardmarket password?

No. The extension does **not** read, store, or transmit your credentials. It relies on your existing browser session cookie, same as you clicking through the site yourself. All scraping happens **locally in your browser**, the CSV is generated and downloaded **client-side only**, nothing is sent to any external server.

Source code is open — review `popup.js` yourself.

### Why does Cardmarket only show me 300 entries?

When your stock view is not sorted (the default), Cardmarket caps results at ~300 unsorted entries. The extension forces `sortBy=name_asc` and iterates each expansion individually to bypass this cap.

### The export stopped with "HTTP 429"

Cardmarket's rate limiter kicked in. The extension auto-pauses 10 seconds and retries. If it repeats, increase the **Delay** setting to 1000-2000ms and run again.

### Can I export a single expansion only?

Yes — load your sets in the Export tab and export only the ones you tick. For a quick test you can set **Max pages** to a low number; if that cuts pages off, the file name ends in `-TEILEXPORT.csv`.

### Does it work on cardmarket.com/fr/, /es/, /it/?

Yes. The language dropdown in the popup rewrites the URL accordingly. Just make sure you are logged in on that locale.

### Will this get my Cardmarket account banned?

The extension uses reasonable request pacing (default 500ms between pages) and respects rate limits. It performs standard `GET` requests that are indistinguishable from normal browsing, just automated. Use reasonable settings. **Use at your own risk** — the author accepts no liability.

### Bulk-Update reports many "ArticleIDs not found" — what's wrong? *(v2.1)*

This usually means your CSV's `idArticle` values are stale. Cardmarket re-issues internal article IDs when you edit listings (price, condition, comments, even server-side stock-cleanups). Without `idProduct` in the CSV, the tool can't find the new ID.

The tool looks the product up by `idProduct` and re-matches a row only if exactly one listing has the same language, condition, reverse holo, foil, first edition, signed, altered and playset, the same comment, and still the original price from the CSV. Re-matched rows carry a "re-matched ↻NEW_ID" mark in the preview, are listed in a box above it and are counted in the confirm dialog. Rows with `delete=Y` are never re-matched.

**To fix on an older CSV:** export again. The re-match needs all attribute columns and the `_Original…` columns; the log names the ones that are missing.

**Other causes worth ruling out:**
- Tab locale/game doesn't match the CSV's metadata (v2.1 detects this automatically)
- Listings actually got sold or deleted between export and update
- CSV was opened in Excel and IDs got mangled into scientific notation (v2.1 auto-recovers ArticleID + idProduct)

### Can I bulk-edit my listing comments? *(v2.1)*

Yes. Toggle "Comments mit-updaten" in the Bulk-Update tab. Edit the `Comments` column in your CSV, re-upload. The diff preview shows comment changes alongside price changes.

**Behavior of empty CSV cells when the toggle is on:**
- Empty CSV cell + Cardmarket has comment → **comment will be CLEARED** on Cardmarket
- Empty CSV cell + Cardmarket already empty → unchanged (skipped)
- CSV cell with text differs from Cardmarket → text written
- CSV cell matches Cardmarket → unchanged (skipped)

The log warns how many comments would be cleared, and the preview table shows old and new comment for the first 50 changes, so you can spot-check before confirming. To preserve a comment without changing it, leave the CSV row exactly as exported (don't blank the cell).

If the toggle is off, comments are completely ignored regardless of CSV content.

### How does Bulk Update work technically?

The extension uses Cardmarket's own "Edit Article" modal flow — same as if you clicked the edit-pencil icon manually. It:
1. Opens the edit modal natively via Bootstrap (so all of Cardmarket's JavaScript handlers attach correctly)
2. Sets the new price in the form
3. Triggers the form submit — Cardmarket's own AJAX framework processes the update
4. (Optional) Reads the row back to verify

This describes the default mode. Fast Mode sends the request itself, see below.

### Can I rollback a bulk update?

Not automatically — but you can re-run with the previous CSV to restore old prices. Always keep your previous CSV as backup before bulk-updating.

### What's "Fast Mode" and is it safe? *(v2.1)*

Fast Mode skips the edit dialog and sends the change directly to a fixed Cardmarket address (`AjaxAction/Article_EditSingleArticle`). It sends article number, condition, language, comment, price, quantity and the attribute checkboxes as `1` or `0`. That is not field for field what the dialog sends: the dialog leaves out unticked boxes and adds a few internal fields. Roughly 4-5× faster (~300-400ms instead of ~1.5s per update).

Auto-fallback is built in: if the direct request fails, or a value in the form is not readable, that article goes through the edit dialog instead. These cases do not: the price changed since the preview, or a reverse-holo row whose form shows no reverse-holo field (both skipped); the form could not be read again before writing, or the check after writing failed (both reported as errors); Cardmarket shows the login page (the run stops). The mode is **opt-in** — default is the safe modal-flow.

All values except the new price (and the comment, if you switched that on) are read from Cardmarket's edit form, not from the CSV. If the preview of a row is older than 60 seconds, the form is read again first and the current quantity is sent. Within those 60 seconds the quantity from the preview is sent, so a copy sold in that short time is not noticed.

### How does Want-Lists Bulk-Delete work? *(v2.1)*

Same idea as Bulk-Price-Update but for wantlist entries. Export your wantlists (combined CSV with one row per entry), open in Excel, set `delete=Y` on rows you want gone, re-upload. The tool validates IDs, shows you a count, requires confirmation, then iterates each row and POSTs a remove-request to Cardmarket. Dry-Run is on by default — flip it off only after you've confirmed the count is right.

### How does Want-Lists Bulk-Edit work? *(v2.4.3)*

Every editable column in the export has an `_Original…` twin holding the value at export time. Change the column, leave the twin, re-upload. For each want where a column differs from its twin, the tool loads that want's edit form from Cardmarket, replaces only the changed fields, submits it, and then loads the form again to confirm the values took. Fields you did not change (other languages, printings, mail alert) are sent back exactly as Cardmarket had them. An entry is counted as OK only after that read-back; a deletion only once the entry is gone.

Attribute columns take `Y` (must be), `N` (must not be) or `Any` (no preference). `Language` takes several names separated by commas, empty for any. If Cardmarket starts throttling, the run stops and tells you how many entries were left untouched. After a live run, export again before the next round — the old file no longer matches what is on Cardmarket.

Before v2.4.3 an edit rewrote the whole want from the CSV row and could reset quantity, languages, attributes and the mail alert. See the changelog if you used it.

---

## 🛠️ Technical Details

- **Manifest V3** Chrome Extension (future-proof)
- Scraping runs in the active tab via `chrome.scripting.executeScript`
- HTML is fetched with `credentials: 'include'` to reuse your session cookies
- Live progress is exchanged via `window.__cmExportProgress` in the isolated world
- CSV is built in-memory and delivered via `chrome.downloads.download`
- No background pages, no remote code, no external analytics

### Permissions requested

| Permission | Why |
|-----------|-----|
| `activeTab` | Access the current tab when you click the icon |
| `tabs` | Find the Cardmarket tab when popup is pinned to a separate window |
| `scripting` | Run the export, price-trend, update and want-list code in the Cardmarket tab |
| `downloads` | Pass the generated CSV to Chrome, which opens a Save As dialog |
| `storage` | Remember the UI language, cache price-trend values for 12 hours and remember whether you closed the line about Pro, locally in `chrome.storage.local` |
| `host_permissions: cardmarket.com` | Load your stock, want-list and product pages on `www.cardmarket.com` and submit the changes you confirm |

No access to any other website, no access to browsing history, no access to tabs outside cardmarket.com.

---

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| Export returns 0 rows | Make sure you're logged in and the tab is on `/Stock/Offers/Singles` |
| Only ~300 cards exported | Enable **"Iterate per expansion"** checkbox |
| Export hangs | Pin the popup (📌 button), check browser console (F12) for errors |
| HTTP 429 errors | Increase Delay to 1000-2000ms |
| CSV opens wrong in Excel | Use **Data → From Text/CSV**, set delimiter to `;` and encoding to `UTF-8` |
| Prices look wrong | Confirm you're on the correct locale — EUR only |
| Bulk Update: "the edit dialog did not load a form" | Refresh the Cardmarket tab so the page JS is fresh, then retry |
| Bulk Update hangs after first card | Turn on Fast Mode. Without it the dialog can get stuck after the first saved card; the run then stops after 5 failures |
| Bulk Update: "verification failed" | Cardmarket still shows another price than the one sent, so it probably refused it. Check the listing by hand |
| Bulk Update: "sent, not verified" | Submitted, but not confirmed. Tick "Verify after update" to have rows read back. With Verify it can still appear if a comment differs or the answer after a delete is unclear |
| Export file ends in `-TEILEXPORT` | The export is incomplete. The red notice in the popup says what is missing; run it again |
| Bulk Update: many "not found" *(v2.1)* | Stale `idArticle`s — export again |
| Bulk Update: "Tab-Mismatch" warning *(v2.1)* | Switch the active Cardmarket tab to the same locale + game your CSV was exported from |
| Want-Lists Export returns 0 rows | Ensure you're logged in and have at least one wantlist created — the discovery step parses `/Wants` overview |
| Want-Lists Bulk-Delete: HTTP 4xx | Capture the network-trace of a manual delete and file a GitHub issue with the exact request URL + payload |
| Fast Mode: high fallback count | Switch off Fast Mode and report the response status — endpoint may have changed |

---

## ❤️ Support the Project

If this extension saves you hours of manual work, consider a small donation. Every coffee helps keep this project maintained.

<p align="center">
  <a href="https://www.paypal.com/donate/?hosted_button_id=X8MG6CZK2PETS">
    <img src="https://img.shields.io/badge/PayPal-Buy%20me%20a%20coffee-ffc439?style=for-the-badge&logo=paypal&logoColor=white" alt="Donate via PayPal">
  </a>
</p>

You can also:
- ⭐ **Star this repo** on GitHub
- 🌟 **Rate 5 stars** on the [Chrome Web Store](https://chromewebstore.google.com/detail/fdhioinnlcopijnekmkpfkopeplpgdkj) or on [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/cardmarket-stock-exporter/)
- 🐦 **Share** with fellow TCG sellers

---

## ⏱️ Performance Expectations

Real-world numbers from a 19,000-listing collection across multiple expansions and variants:

| Operation | Default settings | With Fast Mode (v2.1) |
|-----------|------------------|------------------------|
| **Stock Export** (read-only) | ~5-10 min | n/a (read is already light) |
| **Bulk Update** — 500 prices/week (typical) | ~12 min | ~2-3 min |
| **Bulk Update** — 5,000 prices | ~2 hours | ~25-35 min |
| **Bulk Update** — 19,000 prices | ~8 hours | ~1.5-2 hours |
| **Want-Lists Export** (5 lists × 1k entries) | ~3-5 min | n/a |

Settings that affect timing:
- `Delay (ms)` — default 500ms read / 250ms write. Increase if you hit rate limits, decrease at your own risk.
- `Verify nach Update` — adds one extra fetch per article (~2× slower) to read each row back
- Fast Mode on long runs — rows whose preview is older than 60 seconds need one extra fetch each, so large runs take longer than the numbers above
- `Cascading Filter` (auto, when needed) — adds extra requests per affected expansion

If you exceed Cardmarket's rate limits, the tool auto-pauses 10 seconds and resumes. There's no permanent failure mode for rate-limit hits.

## ⚠️ Known Limitations + Workarounds

**idArticle Auto-Rebind covers most drift scenarios but not all.** If several of your listings of one product share language, condition and all attributes, or if price or comment have changed since the export, the entry stays "not found". Workaround: re-export to refresh IDs.

**Cascading Filter coverage.** v2.3.0 cascades all 17 card languages Cardmarket currently lists (1 English, 2 French, 3 German, 4 Spanish, 5 Italian, 6 Simplified Chinese, 7 Japanese, 8 Portuguese, 9 Russian, 10 Korean, 11 Traditional Chinese, 12 Dutch, 13 Polish, 14 Czech, 15 Hungarian, 16 Indonesian, 17 Thai), then subdivides further by rarity and by the variant filters of the game you are exporting. Cardmarket may add language IDs in the future; if you hit one, file an issue with the language ID from your stock URL.

**A filtered export can be short without `TEILEXPORT`.** If Cardmarket's rarity list or set list itself fails for good during a filtered export (a card language filter, or picked sets with two or more languages), the file can be shorter than your stock without the word `TEILEXPORT` in its name. The default export is protected by the card count.

**Want lists on other games.** Since v2.4.3 the want-list export, edit and delete work from Cardmarket's own forms and check every result, but the live verification was done on one game. The attribute columns are read from the page, not from a fixed list, so other games should behave the same. If an attribute column is missing from your export, the log says so; please open an issue and name the game.

**Fast Mode auto-fallback.** If the direct request fails, that one article goes through the edit dialog instead; the exceptions are listed in the FAQ. If you see consistently high fallback counts, switch off Fast Mode and report.

## 🔒 Cloudflare + Rate Limits + ToS

For full transparency:

- **Cloudflare:** Not bypassed. The extension runs in your own logged-in browser session, sending requests with your real cookies and fingerprint. Cloudflare sees a normal Chrome browser doing things a logged-in seller would do.
- **Rate limits:** Default pacing is 500ms between page reads, 250ms between writes — about 2 requests/second from a single tab. That's slower than active manual browsing. Auto-pause 10 seconds on HTTP 429.
- **Scope:** The extension can only operate on the inventory of whoever is logged in at the keyboard. It cannot scrape other users' accounts, cannot rotate proxies, cannot run headless. By design.
- **ToS:** I read §8 of the Cardmarket Terms before publishing. There's no explicit prohibition on browser-side automation of one's own actions, but Cardmarket has not officially endorsed it either. **Use at your own risk** — the author accepts no liability. If Cardmarket asks me to remove the extension or change its behavior, I will.

## 📜 License

**GNU General Public License v3.0** — see [LICENSE](LICENSE).

You are free to use, study, modify, and redistribute this extension. **Forks and derivative works must remain open-source under GPL-3.0** and disclose their source code. Commercial redistribution is allowed under the same terms. No warranty.

Previously licensed under MIT (v1.0–v2.0). Relicensed to GPL-3.0 starting v2.1 to keep derivative Chrome Web Store uploads open-source.

---

## 👤 Author

**LUPZN** — TCG seller and developer.

- GitHub: [@LUPZN](https://github.com/LUPZN)
- Cardmarket: [LUPZN](https://www.cardmarket.com/en/Pokemon/Users/LUPZN)

---

## ⚠️ Disclaimer

This is an unofficial tool. Not affiliated with, endorsed by, or connected to Cardmarket / Sammelkartenmarkt GmbH. All trademarks belong to their respective owners. Use at your own risk.

---

<p align="center">
  <sub>Made with ♥ by LUPZN · Built with vanilla JS, no frameworks, no tracking</sub>
</p>
