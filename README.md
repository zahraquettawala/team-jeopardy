# Team Trivia Jeopardy

A browser trivia board for our team offsite. No install or build step: it's just `index.html` + `questions.js`.

## How to play (one big screen)
1. Open the GitHub Pages link on the laptop that's connected to the screen.
2. Enter 2–4 team names and press **Let's Play**.
3. A team picks a tile. The host reads the clue and presses **Space** to show the answer.
4. Press **+ / −** next to a team to give or take away points. Press **Esc** to go back to the board.
5. When the board is done, press **Final Jeopardy** to take wagers, run the 30-second timer, and show the winner.

- Click a team's score to change it by hand.
- Progress is saved in the browser, so refreshing the page won't lose the game.
- **Reset Game** clears all scores and played clues.

## Editing questions
Everything is in `questions.js`: the categories, clues, answers, Daily Double positions (0-based), and the Final Jeopardy clue.
