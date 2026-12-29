# Family Quiz

A pass-the-phone family quiz for iPhone, iPad and Android (Capacitor apps, see [docs/app-stores.md](docs/app-stores.md)). Since 29 December 2026 the game is native only; the website is the landing page, the store pages, the email-link page and the browser watch page. Each player gets questions graded for their own age (6 to adult), everyone answers question 1, then question 2, and so on, and a leaderboard closes each round.

The game is plain HTML, CSS and JavaScript in `play/`, with no build step beyond copying it into the apps. Questions come from the Supabase database (see [`supabase/`](supabase/README.md)) plus a Google Sheet, with a bundled copy for offline play.

## Run it locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000 for the website and http://localhost:8000/play/app.html for the game (in a browser it runs as it does in the app, minus the phone features).

## Put it online with GitHub Pages

1. In the repository, go to **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, and save.
3. After a minute the site is live at `https://familyquiz.app` (the custom domain is set in **Settings → Pages** and in the `CNAME` file; name.com DNS has the four GitHub Pages A records plus a `www` CNAME to `kendarcy01.github.io`). The old `https://kendarcy01.github.io/Quiz/` address redirects there.
4. Pages builds with Jekyll only so that `_config.yml` can leave the game out: `play/app.html` and the game's scripts and questions are not published. Every published file is copied unchanged. `/play/` itself says the game is now an app, and `/play/sw.js` removes the old offline copy from browsers and home-screen icons.
5. Supabase **Authentication → URL Configuration** has `https://familyquiz.app` as the Site URL. Sign-up and password-reset emails ask for `https://familyquiz.app/account/` (add it to the Redirect URLs); if Supabase falls back to the Site URL, the landing page forwards the login to `/account/`, which confirms the email or sets the new password.

## Questions

The app combines two sources:

1. **The question bank** in Supabase. When the database can't be reached, the app uses the bundled copy, [`play/questions/questions.csv`](play/questions/questions.csv). Both are built by `python3 questions/build.py` from `questions/src/`, and the database is refreshed with `select * from public.import_bank_questions();` after each push. New batches go into `questions/src/band_*.py`. The build checks every question has four different options and makes sense without the choices, and it prints how many questions each age band has at each grade.
2. **The family's own questions** from a Google Sheet (`DEFAULT_SHEET_URL` in `js/questions.js`, or a link pasted into **Edit players → Google Sheet link**). The sheet must be shared as **Anyone with the link → Viewer**. The app keeps a copy of the last sheet it loaded, so a quiz still runs without signal.

Both use the same columns:

| topic | age | grade | question | answer | wrong1 | wrong2 | wrong3 |
|---|---|---|---|---|---|---|---|

- `topic`: any name, such as Geography. Topics appear in the home screen's topic picker.
- `age`: who the question suits, as a band (`6-7`, `8-9` … `16-17`), one age (`10`), `16+`, `adult`, or blank for everyone.
- `grade`: difficulty from 1 (easiest) to 5 (hardest) for that age.
- `wrong1`–`wrong3`: optional. With them, a stuck player can tap **Show choices**.

## How a round works

Pick a topic (or mixed) and a difficulty, then each player is dealt questions that suit their age, easiest first. The app remembers which questions each player has had, so they don't repeat until the pool runs out (Settings has a button to start fresh).

- **2 points** for answering out loud straight away. The family agrees whether it was right.
- **1 point** if the player taps **Show choices** and picks the right one.

## Files

The website and the app are separate: the repo root is the website, and `play/` is the quiz.

| Path | What it does |
|---|---|
| `index.html`, `site.css`, `img/` | Landing page at familyquiz.app |
| `privacy.html`, `terms.html`, `support.html`, `delete-account.html` | Pages the App Store and Google Play link to |
| `404.html`, `robots.txt`, `sitemap.xml` | Not-found page and search engine files |
| `sw.js`, `watch.html` (root) | Leftovers from before the move: `sw.js` retires the old offline cache, `watch.html` forwards old watch links |
| `play/app.html` | The game's page (becomes `index.html` inside the apps; not published) |
| `play/index.html` | Public page at /play/ saying the game is now an app |
| `account/index.html` | Finishes sign-up and password-reset email links |
| `_config.yml` | What GitHub Pages leaves out |
| `play/styles.css` | Sticker Pop theme |
| `play/fonts/` | Lilita One and Rubik, served from the site (no Google Fonts) |
| `play/js/app.js` | Screens and game flow |
| `play/js/questions.js` | Loads questions and picks them by age, grade and topic |
| `play/js/supabase.js` | Supabase address, public key and question loading |
| `play/js/multiplayer.js` | Hosting and joining games on everyone's phones |
| `play/watch.html` | Follow a game live in any browser, no app or account |
| `play/js/account.js` | Sign-in, profiles, kids' profiles and account deletion (Supabase Auth) |
| `play/js/native.js` | Phone features in the iOS and Android apps; `SITE_URL`, `AUTH_REDIRECT_URL`, `WATCH_URL` |
| `play/js/vendor/supabase.js` | Supabase client library 2.45.4, kept in the repo so it works offline |
| `play/js/csv.js` | CSV parser |
| `play/sw.js` | Removes the old web game's offline copy |
| `play/manifest.webmanifest`, `play/icons/` | Install as an app |
| `play/questions/questions.csv` | Bundled copy of the questions (built by `questions/build.py`) |
| `play/media/` | Flag pictures |

## Later

Scores live only on the device for now. Questions and results are moving to Supabase (see [`supabase/`](supabase/README.md)).

## iOS and Android apps

The same files are packaged as store apps with Capacitor. See [`docs/app-stores.md`](docs/app-stores.md).
