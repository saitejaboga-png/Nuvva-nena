# Nuvva Nena (నువ్వా నేనా)

A Telugu cinema trump card game for 2 to 6 players, each on their own phone.

## Rules (v1)

- Each game shuffles the 150-card deck and deals a pile to each player. Auto deal: 2 players get 20 cards each, 3 get 15, 4 get 12, 5 get 10, 6 get 8. The host can change this.
- You see only your top card. Turns go clockwise. On your turn, pick one of the 7 stats.
- Everyone still in the game shows their top card. The highest value takes all the shown cards. For Debut year, the earliest year wins.
- Tie at the top: the tied cards are set aside. The player who chose the stat picks a new stat from their next card (if they aren't in the tie, the next tied player clockwise picks). The tied players show their next cards, and that winner takes everything. If nobody tied has cards left, the set-aside cards go to the next round's winner.
- Quick game (on by default): the weakest card of each round leaves the game. The deck shrinks every round, so every game ends with one player left, usually in 35 to 50 rounds.
- Run out of cards and you are out.
- Untimed: the last player holding cards wins. The round limit (default 100) is a backstop where the most cards wins. Timed: the most cards when the clock runs out wins.
- Turn timer (default 20 s): if it runs out, a random stat is picked.
- Compare with "Next player only" is available as an option: only you and the next player show cards.

## Card photos

Photos are 4:3 in the card banner. New photos: 1200 × 900 px landscape (800 × 600 minimum), face in the upper two-thirds. Square photos also work.

## Stats on each card

Movies (Telugu films), Debut year (first Telugu film), Age, Hits, Awards (Nandi + Filmfare South + National), Instagram (millions), Top grosser (Rs crore, worldwide gross of their biggest Telugu film). The data lives in `js/cards.js`; see `card-data-review.xlsx` for which values are estimates.

## How online play works

Same approach as Vendi Tera: no game server and no accounts.

- Phones talk through free public MQTT brokers over secure websockets (HiveMQ first, EMQX as backup).
- The host's phone runs the game: deals, timers, and sends the latest state every change plus a heartbeat every 8 s. Players only see their own top card.
- Room codes are 5 letters without I, L or O. Share links look like `?r=ABCDE&b=0`.
- Players who reload go straight back into their room. The host can tap "Resume room" after a reload.
- It's an installable web app (PWA). The service worker fetches the newest version first and uses the saved copy as a backup.

## Files

- `index.html`, `style.css`: page and styles
- `js/cards.js`: the 150 cards (edit values here)
- `js/engine.js`: rules, runs on the host only
- `js/net.js`: MQTT and local test transport
- `js/app.js`: screens, host loop and player client
- `tools/fetch_photos.py`: optional helper that fetches free photos from Wikimedia Commons (not needed to run the game)
- `js/photos.js`, `img/cards/`: card photos (one `<slug>.webp` per card; the slug is the card's row name in lowercase with dashes)
- `sw.js`, `manifest.webmanifest`, `icons/`: installable app
- `vercel.json`: makes sure phones always pick up new versions
- `vendor/mqtt.min.js`: MQTT.js 5, `fonts/`: Noto Sans Telugu (OFL)

## Run it locally

Any static file server works, for example `npx serve .` and open the printed address.
Testing tips: `?local=1` lets several tabs in one browser play each other without the internet (each tab is its own player), and `?broker=ws://host:port/mqtt` points the game at your own MQTT broker.

## Deploy

It's a static site. On Vercel: New Project, import the folder or its GitHub repo, framework "Other", no build command, output directory `.`.
