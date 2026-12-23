# Particularly Greedy Snake

Bingxuan Liu created this game with GPT-6.3 Astra. Inspired by the classic Greedy Snake game, it helps students new to particle physics get familiar with interaction vertices in the Standard Model.

A classroom game about connecting particles at Feynman vertices on a responsive board with at least 31 × 31 cells. Choose [QED](https://prbbing.github.io/GreedySnake/#qed), [W decays](https://prbbing.github.io/GreedySnake/#w), [QCD](https://prbbing.github.io/GreedySnake/#qcd) or [Higgs](https://prbbing.github.io/GreedySnake/#higgs). Each stage tracks its own best score. The gold leg becomes your next particle.

## Play

Choose Easy Mode, Normal Mode (default), or Hard Mode in the menu. The snake starts at 540, 360, or 240 milliseconds per move respectively and speeds up as you score. You can change modes mid-game. Your browser remembers the setting across stages. Scores and rankings remain shared across modes within each stage.

Open `index.html` in a browser. No installation, build step or account is required. Use the arrow keys, WASD or swipes to steer. While moving, tap the arrow or WASD key pointing in your current direction to advance one cell immediately. Hold it for double speed until you release it or turn. Press Space or tap the button to pause.

In QED, try both opening moves. Go straight to connect two photon lines, or turn up to complete the electron–positron vertex. Each match adds one segment and 10 points. A mismatch, a wall or your own tail ends the round. The best score stays in your browser.

## Classroom leaderboards

After each round, enter a nickname and select **Save score**, or choose **Skip**. Use **Top 20** to see the current stage’s rankings. Opening the list pauses play.

Each stage keeps the highest score per nickname, ignoring capitalisation. Earlier entries win ties. Use distinct nicknames on a shared device. Scores and nicknames stay in this browser profile and are visible to anyone using it. Clearing site data removes them. No data is sent to a leaderboard server.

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

## Stage 3 · QCD

[Start with a gluon](https://prbbing.github.io/GreedySnake/#qcd). Travel straight for the three-gluon vertex or turn up for the four-gluon vertex. Fill the blue question mark with your current head, then follow the gold leg. Both g and γ can complete the same q q̄ pair. Curly lines represent gluons and wavy lines represent photons.

| Allowed vertex | What to look for |
| --- | --- |
| ggg or gggg | Three or four gluon lines meeting at one point |
| g → q q̄ | A gluon attached to a quark and its antiquark |
| γ → q q̄ | A photon attached to a quark and its antiquark through the electromagnetic interaction |

**Challenge** — Start with g, follow q or q̄, reach γ and return to g. Each catch selects a new leg in a separate puzzle. The arrows above describe vertex structure, with virtual particles allowed. Quark flavour and colour indices are suppressed.

Leptons carry no colour charge. A direct gluon–lepton coupling, a mixed quark–lepton vertex or a direct γgg vertex ends the round. Two quarks or two antiquarks cannot replace a quark–antiquark pair.

## Stage 4 · Higgs

[Start with H](https://prbbing.github.io/GreedySnake/#higgs). Compare the two photon cards directly above and below the snake. Both have two photons. Only the upper card contains a top-quark triangle. Why does that matter?

* **Self-interactions** — Follow the dashed Higgs lines. The three- and four-Higgs vertices represent the trilinear and quartic couplings.
* **Yukawa interactions** — Complete a same-flavour fermion–antifermion pair. Examples include bottom, charm and top quarks and the three charged leptons.
* **Vector bosons** — Look for W⁺W⁻ or ZZ. Two equally charged W bosons fail charge conservation.
* **One-loop diagrams** — Hgg and Hγγ have no elementary tree-level vertex in the Standard Model. The triangle marked t illustrates a virtual top quark circulating in the loop. This is one contribution. W bosons also contribute to H → γγ.

The puzzles test couplings. They omit kinematics and branching fractions. A 125 GeV Higgs cannot decay into two on-shell top quarks or two on-shell Higgs bosons. In its WW and ZZ decays at least one vector boson is off shell.

Further reading: [ATLAS on Higgs self-couplings](https://atlas.cern/Updates/Briefing/First-Tri-Higgs-Search) and [CERN lecture on loop-induced Higgs decays](https://indico.cern.ch/event/763013/contributions/3358697/attachments/1813182/2962418/Higgs-1.pdf#page=34).

## Development

HTML, CSS and JavaScript live in `index.html`. Run the checks with `node test.cjs` using Node.js 18 or newer. No dependencies are needed.
