# Plynote 1.40

**[Download Plynote v1.40 for Android](https://raw.githubusercontent.com/amonfared73/Plynote/main/downloads/Plynote-1.40.apk)** · 8.2 MB · Android 8+

Previous Android downloads · [v1.39](https://raw.githubusercontent.com/amonfared73/Plynote/main/downloads/Plynote-1.39.apk) · [v1.38](https://raw.githubusercontent.com/amonfared73/Plynote/main/downloads/Plynote-1.38.apk)

In Puzzle Trainer the arrows beside the moves open the previous or next puzzle in the current difficulty, including solved puzzles. Each opens from the start. Skip advances to an unsolved puzzle.

Puzzle Trainer celebrates correct sacrifices using the puzzle solution and the same material-offer rule as Game Analysis.

Brilliant moves in Game Analysis get a special Rooky celebration and a glowing landing. Reduced motion keeps the highlight still.

Use the arrows below the board during a Stockfish game to review earlier moves. Return to the latest move to continue playing. Undo still takes back a turn.

Open **Board & pieces** in the sidebar to preview and save any of 25 combinations offline. The five original board finishes pair with Plynote pieces or four sets from [Lichess](https://github.com/lichess-org/lila/tree/master/public/piece). See [art credits and licenses](assets/art-LICENSE).

Personal Android 8+ test build. Use a current Android System WebView. Paste a finished standard chess game URL such as https://www.chess.com/game/live/123 or use Share > Plynote. Direct lookup depends on an unofficial Chess.com callback. If unavailable, enter either player and the ending month in UTC to search the public archive. Alternatively paste a standard PGN offline. No login required. Only public lookups go to Chess.com. The app keeps the current game in memory.
Scores are in pawns from White's perspective. M indicates forced mate. Analysis starts at the selected position then scans remaining positions. Each position is evaluated separately, so repetition history is omitted.
 
## Build
For releases, stage the versioned APK in `downloads/`, update the latest link above, then run `python3 scripts/refresh-downloads.py` and stage the README. This keeps the three newest APKs on the main branch.

Use Linux, Java 21, zip, Android platform 35 (/tmp/android-35), Android build tools 35.0.0 (/tmp/android-15), Eclipse ECJ 3.38.0 (/tmp/ecj.jar). Run bash build.sh. The script generates a temporary development key. A rebuild with a different key requires uninstalling the previous build.
 
## License
App code GPLv3, see assets/GPL-3. Bundled unmodified Stockfish.js 17.1 Lite single-thread JS and WASM from npm stockfish@17.1.0, GPLv3. Corresponding engine source and build instructions at https://github.com/nmrugg/stockfish.js/tree/v17.1 and upstream https://github.com/official-stockfish/Stockfish/tree/sf_17.1 . chess.js 1.4.0 and DejaVu Sans notices included in assets.
Opening data from https://github.com/lichess-org/chess-openings (CC0), converted to SAN prefixes. Ratings are local heuristics using depth 12, subject to search errors.
The speaker button toggles quiet offline sounds for moves in either direction, captures, checks and checkmates. The app remembers your preference on this device.
Show sequence replays the Stockfish principal variation from before the selected move. Pause, step through the line or return with Back to game. With reduced motion enabled, tap Play to begin.
The material strip counts pieces captured since the imported starting position. Pawns are worth 1, bishops and knights 3, rooks 5 and queens 9.
Tap the top-left Plynote logo to open the side menu. Dark mode and move sounds are enabled by default and saved on this device.

## Position Lab
Open Position Lab from the import screen or the Plynote sidebar. Start from Standard, Clear, From game, or FEN / rights. From game uses the review position visible when you opened the lab. Drag from the palette to place a piece or drag between squares to rearrange. Tap placement and Erase are also available. In play, drag a piece to a legal square or tap its start and destination. Select the moving side. For castling, turn on the appropriate rights in FEN / rights and load the position. The editor checks common invalid setups but does not prove a position is reachable.

Chill mode lets you play both sides. Top 3 is the default and shows ranked depth-11 suggestions for the side to move. All arrows and Focused use independent depth-8 Stockfish searches restricted to the legal moves of each starting square. Tap a piece to isolate its recommendation, then tap a legal destination. The arrow control cycles through Top 3, All arrows, Focused and No arrows. Play Stockfish lets you choose White or Black and a level from 1 to 10. Levels vary Stockfish skill, depth and search time, with no calibrated Elo. Undo takes back one ply in Chill or a human turn plus any engine reply against Stockfish. Restart restores the starting FEN. Changing modes starts a new line at the current position. Choose Game Analysis in the sidebar without losing your game review. Lab state lasts only for this session, so copy the FEN to keep a position.

Paste PGN in the review header reads clipboard text on request and opens the import field for confirmation. Manual paste remains available. In Stockfish games, Top 3 enables separate depth-11 MultiPV hints on your turn. Green, blue and gold indicate first, second and third choice. Only available legal moves are shown.

The black and white bar shows an animated relative advantage, not win probability. The initial board starts equal. The score is in pawns from White’s perspective. Review uses the existing engine analysis. Position Lab play and sequence playback use a separate depth-10 evaluation. Red threat arrows in game review stay on independently of the Move arrows setting.

## Puzzle Trainer
The offline bank contains 50,000 puzzles selected from the Lichess puzzle database (https://database.lichess.org/#puzzles, CC0). Easy covers ratings below 1200 (16,667), Medium 1200–1799 (16,667) and Hard 1800+ (16,666). The first move is played by the opponent. Find the continuation by tapping or dragging. The trainer accepts the stored line and alternative immediate mates. A different move can trigger a depth-10 Stockfish reply; this is a suggestion, not proof the move loses.

Progress and unassisted streaks are saved per stage on this device. A mistake, hint, solution or skip breaks the streak. Watching a solution alone does not count as solving. Retry for practice. Returning starts the current unsolved puzzle from its beginning.

To rebuild the bank, stream the decompressed CSV into python scripts/puzzles.py and run node scripts/check-puzzles.mjs with Node 24. Upstream ratings and positions change over time. The three JSON files contain puzzle ID, initial FEN, moves, rating and themes.
An off-line move remains on its red destination square until Retry undoes just that move. Earlier correct moves are preserved.

## Rooky Coach
In Game Analysis, select a move and tap Rooky to see more detail. Show sequence walks through the engine line. Disable commentary under Preferences. Listen offline uses an installed English Android TTS voice. The coach uses local chess rules and Stockfish lines, with no external model or account. A continuation is one possible line, not necessarily forced.

Enable Rooky voice under Preferences to read each reviewed move aloud. This opt-in setting is separate from move sounds. Pitch and rate depend on the offline Android English voice installed.

In Puzzle Trainer, Rooky reacts to your moves. Enable Rooky Coach and Rooky voice to hear a celebration after a solve without hints, mistakes or retries.

## Language
Use **Language · فارسی** in the sidebar to switch between English and Persian without leaving a game. The choice is saved on the device. Rooky uses an installed offline voice matching the selected language. PGN, FEN, coordinates, opening names and original license texts retain their source format.

برای فارسی‌کردن برنامه، منوی پلای‌نوت را باز کنید و «Language · فارسی» را بزنید. برای شنیدن صدای روکی، یک صدای آفلاین فارسی در تنظیمات گفتار اندروید نصب کنید.

After a non-terminal puzzle, choose Continue vs Stockfish and a level from 1 to 10. You keep your puzzle color. Back to puzzle restores the final position. Practice moves do not affect your streak.
