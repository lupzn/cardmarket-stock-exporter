# Cardmarket Stock Exporter

I sell cards on Cardmarket and wanted my stock in a spreadsheet. Cardmarket has no export button, and if you don't sort your stock page it stops at about 300 entries. This browser extension goes through your stock set by set and saves everything as a CSV. You can also change prices and comments in that file and send them back.

Get it for [Chrome](https://chromewebstore.google.com/detail/fdhioinnlcopijnekmkpfkopeplpgdkj) or [Firefox](https://addons.mozilla.org/firefox/addon/cardmarket-stock-exporter/) (desktop, version 140 or newer).

Claude wrote most of the code. I decide what goes in and test it on my own stock.

## What you can do with it

- export your whole stock or just the sets you tick, for all 20 games and 17 card languages
- add the price trend, the 1/7/30-day averages and the collector number to the file
- update prices and comments from the edited CSV
- delete listings by putting `Y` in the `delete` column
- export your want lists, then edit or delete wants the same way

Creating new listings from a CSV doesn't work, and neither does exporting orders.

## Exporting

Log in to Cardmarket, open your stock page (for example `https://www.cardmarket.com/en/Pokemon/Stock/Offers/Singles`) and click the extension icon. Leave "Iterate per expansion" switched on, because without it you're back to the 300 cards. Then start the export and pick a place for the file.

Sometimes the file name ends in `-TEILEXPORT.csv`. That's German for partial export, so something is missing. The popup tells you what, and you should run it again.

## Changing prices

Export first and keep a copy of that file. There is no undo, but uploading the old file gets you the old prices back.

1. Change `Price_EUR` in Excel or Google Sheets. Don't touch the `_Original…` columns.
2. Upload the file in the "Bulk Update" tab.
3. Check the old and new prices in the preview.
4. Turn off the dry run if it all looks right, and start the update.

Anything above +200% or below -50% gets skipped, in case you mistyped a price. Both limits can be changed.

Careful with "Update comments": when that's on, an empty comment cell deletes the comment on Cardmarket.

The list of columns, Fast Mode, known limits and help with errors are in [docs/details.md](docs/details.md).

## Privacy and risk

It runs in the Cardmarket tab where you're already logged in, so it never sees your password. There's no tracking, and it only talks to cardmarket.com ([PRIVACY.md](PRIVACY.md)).

Cardmarket hasn't approved this tool and you use it at your own risk. It does wait between requests, and it pauses when Cardmarket tells it to slow down.

## Running it from source

It's plain JavaScript without a build step. Download the ZIP from [Releases](https://github.com/LUPZN/cardmarket-stock-exporter/releases/latest), extract it, open `chrome://extensions`, turn on developer mode and choose the folder with "Load unpacked".

If something breaks, please [open an issue](https://github.com/LUPZN/cardmarket-stock-exporter/issues). What changed in each version is in the [changelog](CHANGELOG.md).

## Paid version

I also make [Stock Exporter Pro](https://lupzn.de/en/stock-exporter-pro), which costs money and adds a pick list for orders, value history and sales statistics. The four PRO buttons in the popup link to it. This one stays free.

## License

[GPL-3.0](LICENSE), versions before 2.1 were MIT.

Made by [LUPZN](https://www.cardmarket.com/en/Pokemon/Users/LUPZN). If it saves you some time, you can [send me something via PayPal](https://www.paypal.com/donate/?hosted_button_id=X8MG6CZK2PETS).

This is an unofficial tool and has nothing to do with Cardmarket / Sammelkartenmarkt GmbH.
