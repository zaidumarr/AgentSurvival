# Architecture

engine.mjs manages seeded terrain, scenarios, agent needs, utility decisions, movement, shelter construction, resource sharing and cumulative damage. index.html consumes snapshots, and play.html is generated offline. Tests preserve bounded health, nonnegative resources, deterministic results and gift conservation. No network or backend needed.
