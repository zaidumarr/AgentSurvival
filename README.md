# AgentSurvival

Survive 45 turns of changing weather alongside four autonomous agents.

An open-source agent simulation by ServeMaison LLC.

## Play locally

**Quick start:** Download [`play.html`](./play.html) using GitHub's Download raw file button, then open it directly in your browser. It is a generated offline bundle of the engine and interface; edit `engine.mjs` and `index.html` for development.

Clone or download the repository. From its directory, run `python3 -m http.server 8000` and open http://localhost:8000. No API key, account or npm install needed. Select Play or Watch AI and change the seed to reproduce worlds.

Move using arrows or WASD. Gather on water, forest or berry tiles. Drink, eat and rest to replenish needs. Build a shelter using two wood. Storms damage unprotected agents and heat increases thirst. Health reaching zero ends your run. Hunger and thirst meters represent fullness and hydration; higher is better.

## Agent architecture

Agents plan with breadth-first search, score candidate actions against survival needs, remember visited locations and adapt their food, water and shelter priority weights after environmental damage. This is heuristic adaptation, not a trained neural model.

## Tests

Run `node --test test.mjs` with Node.js 18+. The deterministic engine is separated from the browser interface. Tests cover seeded simulations, resource bounds, ending conditions and invalid moves.

## Hosting

This is a static site. In GitHub Settings → Pages, choose Deploy from a branch, main, /(root), Save. After a successful Pages deployment, the repository's Pages settings will display the public URL. No server-side API required.

## Contributing

Ideas: additional agent policies, scenarios, richer memory, telemetry, and accessible interfaces. Licensed under MIT.
