# Bingo

A bingo game for a big screen, with printable cards and six themes. The game and cards are in Dutch.

![The game with the Halloween theme](docs/screenshot.png)

Open `index.html` in a browser to play, no install or server needed. Share the whole folder, not just that file.

To print cards, click Afdrukken (or open `print.html`) and choose A4 landscape. Each theme also has a ready-made PDF: `themes/<id>/kaarten.pdf`.

Themes: Christmas (`kerst`), birthday (`verjaardag`), numbers 1 to 36 (`getallen`), dice (`dobbelsteen`), Easter (`pasen`) and Halloween (`halloween`). The game asks which one to use when you open it in a new tab. Switch later with the Thema button, or skip the question by opening `index.html?thema=<id>`.

## Adding a theme

1. Copy `themes/kerst/theme.js` to `themes/<id>/theme.js` and change the title, colours and symbols. Give `opslag` a unique value, or the themes will overwrite each other's saved game.
2. Run `node tools/maak-kaarten.js <id>` to make 30 random cards (needs Node.js; add a number for more or fewer cards).
3. Add `<id>: 'Name'` to `THEMAS` in `js/themes.js`.

Optional: `effect` is the background animation (`'sneeuw'`, `{tekens: ['🎈'], omhoog: true}` for floating emoji, or `null`), and `woord` replaces the words "symbool" and "symbolen" (see `themes/getallen/theme.js`). Give a symbol a `kaartSvg` to show a different drawing on the cards than on the screen; its name is then left off the printed card. The dice theme uses this: the screen shows a number, and children look for the dice with that many dots.

The board has 6 columns, so 24, 30 or 36 symbols fill it neatly. The minimum is 17.

## Changing symbols or cards

After adding, removing or renaming symbols, run the card tool again. It replaces all cards, so previously printed cards stop working: reprint them, save the new PDF over `kaarten.pdf`, and change `opslag` (for example `-v2` to `-v3`) so that no old saved game is loaded.

## License

The code, drawings and cards are available under the [MIT License](LICENSE). The Fredoka font (`fonts/Fredoka.ttf`) is not covered by it: that is licensed separately under the [SIL Open Font License 1.1](fonts/OFL.txt).
