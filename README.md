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

## v2: survival scenarios and adaptation inspector

Choose Standard, Drought (higher hydration demand and lower regeneration) or Harsh winter (higher food demand and storm damage). Scenarios use the same map seed so pressure can be compared. Inspect agents' bounded priority weights, actual cumulative damage by cause, chosen utility and ranked alternatives. This is transparent heuristic adaptation, not a neural training result. Changing the scenario starts a fresh world.

## P3: team survival prototype

Nearby survivors can share food or water as an action, conserving inventory. AI agents consider assisting critically low neighbors only when they have at least two units to offer and can keep one in reserve; player actions explicitly choose to share with the first eligible nearby agent. All survivors can use existing shelters. Inspect resource gift counts and time spent sheltered. Formal teams, shelter ownership and evolutionary populations remain future tasks.

Run `node scripts/benchmark.mjs` for a ten-seed, three-scenario JSON benchmark.

## Save and replay

Download or import local JSON with the starting seed, scenario, mode and accepted actions. Restore the same session with the same engine version. Invalid or oversized files are rejected without replacing the game. No cloud storage or accounts.
