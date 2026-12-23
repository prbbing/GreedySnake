# GreedySnake · QED

A classroom game about connecting particles at Feynman vertices. Start with a photon and steer into a diagram that accepts it. The gold leg becomes your next particle.

## Play

Open `index.html` in a browser. No installation, build step or account is required. Use the arrow keys, WASD or swipes to steer. Press Space or tap the button to pause.

Try both opening moves. Go straight to connect two photon lines, or turn up to complete the electron–positron vertex. Each match adds one segment and 10 points. A mismatch, a wall or your own tail ends the round. The best score stays in your browser.

## Classroom guide

Blue labels show incoming particles. A blue question mark asks which external particle would complete the vertex, treating all three legs as outgoing.

| Head | Labelled input | Visible pair beside a question mark |
| --- | --- | --- |
| γ | γ | e⁺ and e⁻ |
| e⁻ | e⁻ | γ and e⁺ |
| e⁺ | e⁺ | γ and e⁻ |

Ask students why an electron and a photon need a positron in the all-outgoing convention. Then compare the diagram with one where an electron enters and an electron leaves.

The game checks local QED vertex structure only. It omits energy and momentum constraints. A valid vertex does not imply that an isolated real photon can decay into a pair in vacuum. Each move is a separate puzzle.

## Development

HTML, CSS and JavaScript live in `index.html`. Run the checks with `node test.cjs` using Node.js 18 or newer. No dependencies are needed.
