# Cardmarket Stock Exporter

Browser extension that exports your own Cardmarket stock and want lists to CSV, and writes changed prices and comments back.

- [Install for Chrome](https://chromewebstore.google.com/detail/fdhioinnlcopijnekmkpfkopeplpgdkj)
- [Install for Firefox](https://addons.mozilla.org/firefox/addon/cardmarket-stock-exporter/) (desktop, 140 or newer)

I sell cards on Cardmarket and wanted my stock in a spreadsheet. Cardmarket has no export button, and an unsorted stock view stops at about 300 entries. The extension goes through your stock set by set instead.

Built with AI assistance, tested on my own stock.

## What it does

- Exports your whole stock, or only the sets you tick. All 20 games and 17 card languages.
- Adds the price trend, the 1/7/30-day averages and the collector number if you want them.
- Updates prices and comments from the edited CSV, and deletes listings you mark with `delete=Y`.
- Exports your want lists. You can edit or delete wants through the CSV too.

It can't create new listings from a CSV, and it doesn't export orders.

## Export your stock

1. Log in to Cardmarket and open your stock page, for example `https://www.cardmarket.com/en/Pokemon/Stock/Offers/Singles`.
2. Click the extension icon.
3. Leave "Iterate per expansion" on, otherwise you get about 300 cards at most.
4. Start the export and choose where to save the file.

If the file name ends in `-TEILEXPORT.csv`, something is missing. The popup says what. Run the export again.

## Change prices

1. Export your stock first and keep a copy of that file. There is no undo, but you can upload the old file to get the old prices back.
2. Change `Price_EUR` in Excel or Google Sheets. Leave the `_Original…` columns alone.
3. Upload the file in the "Bulk Update" tab and check the old and new prices in the preview.
4. Dry run is on by default. Turn it off when the preview looks right.

Changes above +200% or below -50% are skipped. You can adjust both limits. If you switch on "Update comments", an empty comment cell deletes the comment on Cardmarket.

Column list, Fast Mode, known limits and troubleshooting: [docs/details.md](docs/details.md)

## Privacy and risk

The extension runs in your browser, in the Cardmarket tab where you are logged in. It never sees your password, has no tracking and only talks to cardmarket.com. See [PRIVACY.md](PRIVACY.md).

It waits between requests and pauses when Cardmarket asks it to slow down. Cardmarket has not approved this tool, so you use it at your own risk.

## Run it from source

Download the ZIP from [Releases](https://github.com/LUPZN/cardmarket-stock-exporter/releases/latest) and extract it. Open `chrome://extensions`, turn on developer mode, click "Load unpacked" and pick the folder. It is plain JavaScript without a build step.

Found a bug? [Open an issue](https://github.com/LUPZN/cardmarket-stock-exporter/issues). Changes are listed in the [changelog](CHANGELOG.md).

## Pro version

There is also a paid extension, [Stock Exporter Pro](https://lupzn.de/en/stock-exporter-pro), with a pick list for orders, value history and sales statistics. This one stays free. Its popup has four buttons that link to Pro.

## License

[GPL-3.0](LICENSE). Versions before 2.1 were MIT.

Made by [LUPZN](https://www.cardmarket.com/en/Pokemon/Users/LUPZN). If it saves you time, you can [donate via PayPal](https://www.paypal.com/donate/?hosted_button_id=X8MG6CZK2PETS).

Unofficial tool, not affiliated with Cardmarket / Sammelkartenmarkt GmbH.
