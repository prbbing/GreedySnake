# GreedySnake · Particle physics

A classroom game about connecting particles at Feynman vertices on a responsive board with at least 31 × 31 cells. Choose [QED](https://prbbing.github.io/GreedySnake/#qed) or [W decays](https://prbbing.github.io/GreedySnake/#w). Each stage tracks its own best score. The gold leg becomes your next particle.

## Play

Open `index.html` in a browser. No installation, build step or account is required. Use the arrow keys, WASD or swipes to steer. Press Space or tap the button to pause.

In QED, try both opening moves. Go straight to connect two photon lines, or turn up to complete the electron–positron vertex. Each match adds one segment and 10 points. A mismatch, a wall or your own tail ends the round. The best score stays in your browser.

## Stage 1 · QED

Blue labels show incoming particles. A blue question mark asks which external particle would complete the vertex, treating all three legs as outgoing.

| Head | Labelled input | Visible pair beside a question mark |
| --- | --- | --- |
| γ | γ | e⁺ and e⁻ |
| e⁻ | e⁻ | γ and e⁺ |
| e⁺ | e⁺ | γ and e⁻ |

Ask students why an electron and a photon need a positron in the all-outgoing convention. Then compare the diagram with one where an electron enters and an electron leaves.

The game checks local QED vertex structure only. It omits energy and momentum constraints. A valid vertex does not imply that an isolated real photon can decay into a pair in vacuum. Each move is a separate puzzle.

## Stage 2 · Leptonic W decays

Start with W⁻. Go straight for an electron or turn up for a muon. Fill the blue question mark and follow the gold label.

* W⁻ gives a negative charged lepton and its antineutrino (bar over ν).
* W⁺ gives a positive charged lepton and its neutrino.
* Match the flavour too. The e, μ or τ underneath ν must agree with the charged lepton.

With a charged lepton head, find a W decay with that daughter missing to trace back to the W. Or complete a Z or virtual photon (γ*) decay to follow the other member of the pair.

**Challenge** — Reach W⁺ from W⁻ in three catches. Try W⁻ → e⁻ + ν̅ₑ, then Z → e⁻ + e⁺, then W⁺ → e⁺ + νₑ. These are three separate puzzles. Selecting the other particle in a pair changes which charge you follow. A neutral vertex preserves charge along a lepton line.

## Development

HTML, CSS and JavaScript live in `index.html`. Run the checks with `node test.cjs` using Node.js 18 or newer. No dependencies are needed.
