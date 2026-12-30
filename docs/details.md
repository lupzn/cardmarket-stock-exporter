# Details

## Columns in the stock export

| Column | Description |
|--------|-------------|
| `ArticleID` | Cardmarket internal article ID |
| `idProduct` | Cardmarket internal product ID, used to find a listing again when its ID has changed |
| `Name` | Card name including set code |
| `ExpansionCode` | Combined set + collector code (e.g. `sv2a 063`), kept for older files |
| `SetCode` | Set code only (e.g. `sv2a`, `SUM`). Read from the product image URL, so it works for every game, not just the ones that print it in the card name. Empty if Cardmarket uses only a number there; that number is in `ExpansionCode` |
| `CollectorNumber` | Collector number only (e.g. `063`, or `001/250`). Outside Pokémon the stock listing does not carry it; tick **"Load price trend + collector number"** to fill it from the product page |
| `Expansion` | Full expansion name (e.g. `Pokémon Card 151`) |
| `Rarity` | Card rarity (Common, Uncommon, Rare, ...) |
| `Language` | Card language |
| `Condition` | Short condition (NM, EX, LP, ...) |
| `ConditionFull` | Full condition name (Near Mint, ...) |
| `ReverseHolo` | Y if Reverse Holo, N otherwise |
| `Foil` | Y if Foil |
| `FirstEd` / `Signed` / `Altered` / `Playset` | Variant flags (Y/N), read from the listing's icons |
| `FullArt` / `UberRare` / `WithDie` | Variant flags for Force of Will and Star Wars: Destiny. `N` for every other game |
| `Comments` | Your listing comments, editable |
| `_OriginalComments` | The comment at export time. Leave it alone, it shows the extension which rows you changed |
| `Price_EUR` | Unit price in EUR, editable |
| `_OriginalPrice_EUR` | The price at export time. Leave it alone too |
| `Amount` | Quantity in stock |
| `Total_EUR` | Price × Amount |
| `TrendPrice_EUR` | Cardmarket price trend. Only present when **"Load price trend + collector number"** was ticked |
| `Avg1_EUR` / `Avg7_EUR` / `Avg30_EUR` | 1-, 7- and 30-day average sale price |
| `PriceVsTrend_Pct` | Derived: how far `Price_EUR` sits above (+) or below (−) the trend, in percent. Sort by it to find what needs repricing. Empty when either value is missing |
| `ProductUrl` | Direct link to the card on Cardmarket |
| `ImageUrl` | Direct link to the card image |
| `delete` | Set to `Y` to remove the listing during Bulk-Update. Default `N` |

The file name holds the date, site language, game and version. Bulk Update reads it, so keep the name.

## Columns in the want list export

| Column | Description |
|--------|-------------|
| `WantListName` | Name of the wantlist this entry belongs to |
| `idWantsList` | Cardmarket internal ID of the wantlist |
| `idProduct` | Cardmarket internal product ID |
| `idWant` | Cardmarket internal want-entry ID, used for deleting |
| `ProductName` | Card name |
| `Expansion` / `ExpansionCode` | Expansion info |
| `Language` | Accepted languages, comma-separated. Empty = any |
| `MinCondition` | Minimum acceptable condition |
| `IsFoil` / `IsSigned` / `IsAltered` / … | Attribute requirements exactly as on the list page: `Y` = must be, `N` = must not be, `Any` = no preference. Which columns exist depends on the game; they are read from the page |
| `MaxPrice_EUR` | Your maximum buy price. Empty = none |
| `Quantity` | How many you want |
| `_Original…` | One twin per editable column. Leave them alone: Bulk-Edit compares each column with its twin to find what you changed |
| `ProductUrl` | Direct link to the card |
| `delete` | Default `N`. Change to `Y` and re-upload to remove that entry via Bulk-Delete. |

## How an update is written

By default the extension opens Cardmarket's own edit dialog, fills in the price and submits it, about 1.5 seconds per card. Fast Mode sends the change directly, about 0.3 to 0.4 seconds per card, and falls back to the dialog if that request fails. Quantity, condition and language always come from Cardmarket, not from the CSV.

- Prices are plain numbers with at most two decimals, `1300,00` and not `1.300,00`. Rows with an unreadable price are skipped.
- If a price has changed on Cardmarket since the preview, the row is skipped.
- With "Verify after update" each row is read back. Without it the result says "sent, not verified".
- The run stops after 5 failures in a row or when Cardmarket shows the login page.

Cardmarket sometimes gives a listing a new ID. The extension then looks for your only listing of that product with the same language, condition, attributes, comment and original price. If there is more than one, the row stays "not found". Rows with `delete=Y` are never matched this way.

## Known limits

- Up to 3 missing cards (0.05% on a large stock) count as sold during the export and only appear in the log.
- With a card language filter, or picked sets with two or more languages, a file can be incomplete without `TEILEXPORT` in its name, if Cardmarket's rarity or set list fails to load. The default export is checked against Cardmarket's card count.
- In Fast Mode the quantity from the preview is sent if the preview is less than 60 seconds old. A copy sold in that time is not noticed.
- Want list editing was tested live on one game only.

## Permissions

| Permission | Why |
|-----------|-----|
| `activeTab` | Access the current tab when you click the icon |
| `tabs` | Find the Cardmarket tab when popup is pinned to a separate window |
| `scripting` | Run the export, price-trend, update and want-list code in the Cardmarket tab |
| `downloads` | Pass the generated CSV to Chrome, which opens a Save As dialog |
| `storage` | Remember the UI language, cache price-trend values for 12 hours and remember whether you closed the line about Pro, locally in `chrome.storage.local` |
| `host_permissions: cardmarket.com` | Load your stock, want-list and product pages on `www.cardmarket.com` and submit the changes you confirm |

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Export returns 0 rows | Make sure you're logged in and the tab is on `/Stock/Offers/Singles` |
| Only ~300 cards exported | Enable **"Iterate per expansion"** checkbox |
| Export hangs | Pin the popup, check browser console (F12) for errors |
| HTTP 429 errors | Increase Delay to 1000-2000ms |
| CSV opens wrong in Excel | Use **Data → From Text/CSV**, set delimiter to `;` and encoding to `UTF-8` |
| Prices look wrong | Confirm you're on the correct locale: EUR only |
| Bulk Update: "the edit dialog did not load a form" | Refresh the Cardmarket tab so the page JS is fresh, then retry |
| Bulk Update hangs after first card | Turn on Fast Mode. Without it the dialog can get stuck after the first saved card; the run then stops after 5 failures |
| Bulk Update: "verification failed" | Cardmarket still shows another price than the one sent, so it probably refused it. Check the listing by hand |
| Bulk Update: "sent, not verified" | Submitted, but not confirmed. Tick "Verify after update" to have rows read back. With Verify it can still appear if a comment differs or the answer after a delete is unclear |
| Export file ends in `-TEILEXPORT` | The export is incomplete. The red notice in the popup says what is missing; run it again |
| Bulk Update: many "not found" | The IDs in the file are out of date. Export again |
| Bulk Update: "Tab-Mismatch" warning | Switch the active Cardmarket tab to the same locale + game your CSV was exported from |
| Want-Lists Export returns 0 rows | Ensure you're logged in and have at least one wantlist created |
| Want-Lists Bulk-Delete: HTTP 4xx | Open an issue and name the game and the HTTP code |
| Fast Mode: high fallback count | Switch off Fast Mode and report the response status: endpoint may have changed |
