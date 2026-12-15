# Shell Quest

Practice 108 terminal commands for macOS, Linux, Git, Docker, uv, Google Cloud, Kubernetes, GitHub CLI, and Python tooling. Play 10-command rounds to build recall, unlock difficulty levels, and fill your activity calendar.

## Play with SQLite

Run `npm start` with Python 3 installed, then open <http://127.0.0.1:4173>. The server creates `data/progress.sqlite3` and saves one local player's XP, command history, activity, and in-progress round. Progress is available after a server restart or when you open the app in another browser on the same machine.

If you played an earlier browser-only version at that address, the app imports its progress into an empty database. If you played the standalone file, use **Export progress** in its footer. In the server version, choose **Import progress** before starting a round, then select the exported JSON file.

## Play offline

Open [the standalone game](dist/Shell%20Quest.html) directly in a browser. It saves progress in that browser and can export it to JSON.

## Develop

There are no package dependencies to install. After editing the app, run `npm run build` to refresh the standalone HTML in `dist/`. The local database and its sidecar files are excluded from Git.
