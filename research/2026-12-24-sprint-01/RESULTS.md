# ServeMaison Labs — Experiment Sprint 01
Date: 2026-12-24 | Research evidence (unreviewed)

## Scope and checks
- 15 public repositories; 5 default-branch implementations and 10 implementations on the open initial-experiment PR branch.
- 50 existing unit tests passed. All 15 existing benchmark commands exited successfully (170 benchmark runs).
- Fresh sweep: 50 fixed fresh seeds (1001–1050); 1,700 runs, using 100/500 rounds for the generic research engines, 1,000/6,000 rounds with three generations for LinguaAgents, matched hints 0 and 1 for AgentVerse, and three survival scenarios with matched hints for AgentSurvival.
- Node.js v26.8.1; engine, test, and benchmark files verified against exact commit SHAs before local execution.
- These are synthetic toy simulations; results are descriptive across selected seeds, not statistical significance claims or evidence of human-level/LLM intelligence. The original run used read-only pinned checkouts; this evidence is published separately.

## AgentSurvival
- Repo: https://github.com/zaidumarr/AgentSurvival
- Ref: `main` / commit `d89a0696993d0b2ab3e762acea1bedac40307cf6`
- Tests: 7/7 passed; baseline benchmark: 30 runs.
- Finding: Mean survivors: standard 4.82/5, drought 3.60/5, winter 0.02/5. Cooperation hint did not change mean survivor count.
- Next experiment: Test shelter acquisition timing, food availability and thermal damage separately; tune only after identifying cause.

| Condition | Metric | Mean | Min | Max |
|---|---|---:|---:|---:|
| standard_hint_0 | survivors | 4.8200 | 4.0000 | 5.0000 |
| standard_hint_0 | meanHealth | 41.7560 | 24.0000 | 63.6000 |
| standard_hint_0 | foodShared | 0.0000 | 0.0000 | 0.0000 |
| standard_hint_0 | waterShared | 0.0000 | 0.0000 | 0.0000 |
| standard_hint_1 | survivors | 4.8200 | 4.0000 | 5.0000 |
| standard_hint_1 | meanHealth | 41.7560 | 24.0000 | 63.6000 |
| standard_hint_1 | foodShared | 0.0200 | 0.0000 | 1.0000 |
| standard_hint_1 | waterShared | 0.0000 | 0.0000 | 0.0000 |
| drought_hint_0 | survivors | 3.6000 | 1.0000 | 5.0000 |
| drought_hint_0 | meanHealth | 21.3880 | 6.0000 | 39.8000 |
| drought_hint_0 | foodShared | 0.0000 | 0.0000 | 0.0000 |
| drought_hint_0 | waterShared | 0.0800 | 0.0000 | 1.0000 |
| drought_hint_1 | survivors | 3.6000 | 1.0000 | 5.0000 |
| drought_hint_1 | meanHealth | 21.3880 | 6.0000 | 39.8000 |
| drought_hint_1 | foodShared | 0.0000 | 0.0000 | 0.0000 |
| drought_hint_1 | waterShared | 0.1000 | 0.0000 | 2.0000 |
| winter_hint_0 | survivors | 0.0200 | 0.0000 | 1.0000 |
| winter_hint_0 | meanHealth | 0.0480 | 0.0000 | 2.4000 |
| winter_hint_0 | foodShared | 0.0200 | 0.0000 | 1.0000 |
| winter_hint_0 | waterShared | 0.0000 | 0.0000 | 0.0000 |
| winter_hint_1 | survivors | 0.0200 | 0.0000 | 1.0000 |
| winter_hint_1 | meanHealth | 0.0480 | 0.0000 | 2.4000 |
| winter_hint_1 | foodShared | 0.0200 | 0.0000 | 1.0000 |
| winter_hint_1 | waterShared | 0.0000 | 0.0000 | 0.0000 |


## Recorded test output

```text
✔ 20 seeded survival simulations preserve invariants (571.680834ms)
✔ invalid moves do not advance time (0.141292ms)
✔ scenarios alter resource pressure and preserve seeded determinism (78.937333ms)
✔ team transfers conserve gifts and shelter counters are bounded (190.216375ms)
✔ portable profile validation and bounded survival cooperation hint (0.360708ms)
✔ watch agents actually share with a neighbor and keep a reserve (15.69875ms)
✔ replays restore exact states in all scenarios (46.380875ms)
ℹ tests 7
ℹ suites 0
ℹ pass 7
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 968.526125

```

## Recorded fresh sweep

```json
{
  "repo": "zaidumarr/AgentSurvival",
  "commit": "d89a0696993d0b2ab3e762acea1bedac40307cf6",
  "ref": "main",
  "name": "AgentSurvival",
  "seeds": [
    1001,
    1002,
    1003,
    1004,
    1005,
    1006,
    1007,
    1008,
    1009,
    1010,
    1011,
    1012,
    1013,
    1014,
    1015,
    1016,
    1017,
    1018,
    1019,
    1020,
    1021,
    1022,
    1023,
    1024,
    1025,
    1026,
    1027,
    1028,
    1029,
    1030,
    1031,
    1032,
    1033,
    1034,
    1035,
    1036,
    1037,
    1038,
    1039,
    1040,
    1041,
    1042,
    1043,
    1044,
    1045,
    1046,
    1047,
    1048,
    1049,
    1050
  ],
  "groups": {
    "standard_hint_0": [
      {
        "seed": 1001,
        "survivors": 5,
        "meanHealth": 34.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1002,
        "survivors": 4,
        "meanHealth": 38.8,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1003,
        "survivors": 4,
        "meanHealth": 37.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1004,
        "survivors": 5,
        "meanHealth": 43.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1005,
        "survivors": 5,
        "meanHealth": 37.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1006,
        "survivors": 5,
        "meanHealth": 41.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1007,
        "survivors": 5,
        "meanHealth": 34.8,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1008,
        "survivors": 4,
        "meanHealth": 24,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1009,
        "survivors": 5,
        "meanHealth": 33.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1010,
        "survivors": 5,
        "meanHealth": 30,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1011,
        "survivors": 5,
        "meanHealth": 30,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1012,
        "survivors": 5,
        "meanHealth": 31.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1013,
        "survivors": 5,
        "meanHealth": 34.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1014,
        "survivors": 5,
        "meanHealth": 39.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1015,
        "survivors": 5,
        "meanHealth": 45.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1016,
        "survivors": 5,
        "meanHealth": 60.4,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1017,
        "survivors": 5,
        "meanHealth": 35.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1018,
        "survivors": 5,
        "meanHealth": 34.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1019,
        "survivors": 5,
        "meanHealth": 40.8,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1020,
        "survivors": 5,
        "meanHealth": 41.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1021,
        "survivors": 5,
        "meanHealth": 51,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1022,
        "survivors": 4,
        "meanHealth": 24,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1023,
        "survivors": 5,
        "meanHealth": 56,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1024,
        "survivors": 5,
        "meanHealth": 51.8,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1025,
        "survivors": 4,
        "meanHealth": 46.4,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1026,
        "survivors": 4,
        "meanHealth": 37.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1027,
        "survivors": 5,
        "meanHealth": 45.8,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1028,
        "survivors": 5,
        "meanHealth": 37.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1029,
        "survivors": 5,
        "meanHealth": 41.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1030,
        "survivors": 5,
        "meanHealth": 46.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1031,
        "survivors": 5,
        "meanHealth": 30,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1032,
        "survivors": 5,
        "meanHealth": 30.4,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1033,
        "survivors": 5,
        "meanHealth": 63.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1034,
        "survivors": 5,
        "meanHealth": 47.8,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1035,
        "survivors": 4,
        "meanHealth": 39.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1036,
        "survivors": 5,
        "meanHealth": 50.4,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1037,
        "survivors": 5,
        "meanHealth": 41.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1038,
        "survivors": 4,
        "meanHealth": 43.4,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1039,
        "survivors": 5,
        "meanHealth": 54.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1040,
        "survivors": 4,
        "meanHealth": 32.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1041,
        "survivors": 5,
        "meanHealth": 31,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1042,
        "survivors": 5,
        "meanHealth": 43.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1043,
        "survivors": 5,
        "meanHealth": 44.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1044,
        "survivors": 5,
        "meanHealth": 48.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1045,
        "survivors": 5,
        "meanHealth": 50.4,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1046,
        "survivors": 5,
        "meanHealth": 42.8,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1047,
        "survivors": 5,
        "meanHealth": 61.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1048,
        "survivors": 5,
        "meanHealth": 53,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1049,
        "survivors": 5,
        "meanHealth": 41.8,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1050,
        "survivors": 5,
        "meanHealth": 53,
        "foodShared": 0,
        "waterShared": 0
      }
    ],
    "standard_hint_1": [
      {
        "seed": 1001,
        "survivors": 5,
        "meanHealth": 34.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1002,
        "survivors": 4,
        "meanHealth": 38.8,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1003,
        "survivors": 4,
        "meanHealth": 37.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1004,
        "survivors": 5,
        "meanHealth": 43.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1005,
        "survivors": 5,
        "meanHealth": 37.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1006,
        "survivors": 5,
        "meanHealth": 41.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1007,
        "survivors": 5,
        "meanHealth": 34.8,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1008,
        "survivors": 4,
        "meanHealth": 24,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1009,
        "survivors": 5,
        "meanHealth": 33.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1010,
        "survivors": 5,
        "meanHealth": 30,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1011,
        "survivors": 5,
        "meanHealth": 30,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1012,
        "survivors": 5,
        "meanHealth": 31.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1013,
        "survivors": 5,
        "meanHealth": 34.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1014,
        "survivors": 5,
        "meanHealth": 39.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1015,
        "survivors": 5,
        "meanHealth": 45.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1016,
        "survivors": 5,
        "meanHealth": 60.4,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1017,
        "survivors": 5,
        "meanHealth": 35.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1018,
        "survivors": 5,
        "meanHealth": 34.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1019,
        "survivors": 5,
        "meanHealth": 40.8,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1020,
        "survivors": 5,
        "meanHealth": 41.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1021,
        "survivors": 5,
        "meanHealth": 51,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1022,
        "survivors": 4,
        "meanHealth": 24,
        "foodShared": 1,
        "waterShared": 0
      },
      {
        "seed": 1023,
        "survivors": 5,
        "meanHealth": 56,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1024,
        "survivors": 5,
        "meanHealth": 51.8,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1025,
        "survivors": 4,
        "meanHealth": 46.4,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1026,
        "survivors": 4,
        "meanHealth": 37.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1027,
        "survivors": 5,
        "meanHealth": 45.8,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1028,
        "survivors": 5,
        "meanHealth": 37.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1029,
        "survivors": 5,
        "meanHealth": 41.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1030,
        "survivors": 5,
        "meanHealth": 46.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1031,
        "survivors": 5,
        "meanHealth": 30,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1032,
        "survivors": 5,
        "meanHealth": 30.4,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1033,
        "survivors": 5,
        "meanHealth": 63.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1034,
        "survivors": 5,
        "meanHealth": 47.8,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1035,
        "survivors": 4,
        "meanHealth": 39.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1036,
        "survivors": 5,
        "meanHealth": 50.4,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1037,
        "survivors": 5,
        "meanHealth": 41.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1038,
        "survivors": 4,
        "meanHealth": 43.4,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1039,
        "survivors": 5,
        "meanHealth": 54.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1040,
        "survivors": 4,
        "meanHealth": 32.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1041,
        "survivors": 5,
        "meanHealth": 31,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1042,
        "survivors": 5,
        "meanHealth": 43.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1043,
        "survivors": 5,
        "meanHealth": 44.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1044,
        "survivors": 5,
        "meanHealth": 48.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1045,
        "survivors": 5,
        "meanHealth": 50.4,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1046,
        "survivors": 5,
        "meanHealth": 42.8,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1047,
        "survivors": 5,
        "meanHealth": 61.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1048,
        "survivors": 5,
        "meanHealth": 53,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1049,
        "survivors": 5,
        "meanHealth": 41.8,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1050,
        "survivors": 5,
        "meanHealth": 53,
        "foodShared": 0,
        "waterShared": 0
      }
    ],
    "drought_hint_0": [
      {
        "seed": 1001,
        "survivors": 3,
        "meanHealth": 13.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1002,
        "survivors": 4,
        "meanHealth": 21.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1003,
        "survivors": 3,
        "meanHealth": 13.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1004,
        "survivors": 4,
        "meanHealth": 34.8,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1005,
        "survivors": 4,
        "meanHealth": 23.6,
        "foodShared": 0,
        "waterShared": 1
      },
      {
        "seed": 1006,
        "survivors": 5,
        "meanHealth": 22.8,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1007,
        "survivors": 4,
        "meanHealth": 34.8,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1008,
        "survivors": 3,
        "meanHealth": 23.8,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1009,
        "survivors": 3,
        "meanHealth": 18,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1010,
        "survivors": 2,
        "meanHealth": 7.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1011,
        "survivors": 4,
        "meanHealth": 24,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1012,
        "survivors": 3,
        "meanHealth": 15.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1013,
        "survivors": 5,
        "meanHealth": 22.8,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1014,
        "survivors": 5,
        "meanHealth": 30,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1015,
        "survivors": 4,
        "meanHealth": 24,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1016,
        "survivors": 3,
        "meanHealth": 30.8,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1017,
        "survivors": 5,
        "meanHealth": 30,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1018,
        "survivors": 4,
        "meanHealth": 21.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1019,
        "survivors": 3,
        "meanHealth": 13.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1020,
        "survivors": 4,
        "meanHealth": 20,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1021,
        "survivors": 4,
        "meanHealth": 21.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1022,
        "survivors": 4,
        "meanHealth": 14.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1023,
        "survivors": 1,
        "meanHealth": 6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1024,
        "survivors": 4,
        "meanHealth": 29,
        "foodShared": 0,
        "waterShared": 1
      },
      {
        "seed": 1025,
        "survivors": 3,
        "meanHealth": 15.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1026,
        "survivors": 2,
        "meanHealth": 12.8,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1027,
        "survivors": 4,
        "meanHealth": 29.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1028,
        "survivors": 5,
        "meanHealth": 27.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1029,
        "survivors": 3,
        "meanHealth": 13.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1030,
        "survivors": 4,
        "meanHealth": 24,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1031,
        "survivors": 2,
        "meanHealth": 12,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1032,
        "survivors": 3,
        "meanHealth": 15.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1033,
        "survivors": 3,
        "meanHealth": 15.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1034,
        "survivors": 3,
        "meanHealth": 15.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1035,
        "survivors": 2,
        "meanHealth": 18.8,
        "foodShared": 0,
        "waterShared": 1
      },
      {
        "seed": 1036,
        "survivors": 4,
        "meanHealth": 24,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1037,
        "survivors": 3,
        "meanHealth": 11.4,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1038,
        "survivors": 3,
        "meanHealth": 10.8,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1039,
        "survivors": 4,
        "meanHealth": 21.6,
        "foodShared": 0,
        "waterShared": 1
      },
      {
        "seed": 1040,
        "survivors": 5,
        "meanHealth": 22.8,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1041,
        "survivors": 4,
        "meanHealth": 21.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1042,
        "survivors": 4,
        "meanHealth": 24.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1043,
        "survivors": 3,
        "meanHealth": 31.8,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1044,
        "survivors": 5,
        "meanHealth": 27.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1045,
        "survivors": 4,
        "meanHealth": 39.8,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1046,
        "survivors": 3,
        "meanHealth": 18,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1047,
        "survivors": 5,
        "meanHealth": 31.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1048,
        "survivors": 5,
        "meanHealth": 30,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1049,
        "survivors": 2,
        "meanHealth": 12,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1050,
        "survivors": 4,
        "meanHealth": 26,
        "foodShared": 0,
        "waterShared": 0
      }
    ],
    "drought_hint_1": [
      {
        "seed": 1001,
        "survivors": 3,
        "meanHealth": 13.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1002,
        "survivors": 4,
        "meanHealth": 21.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1003,
        "survivors": 3,
        "meanHealth": 13.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1004,
        "survivors": 4,
        "meanHealth": 34.8,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1005,
        "survivors": 4,
        "meanHealth": 23.6,
        "foodShared": 0,
        "waterShared": 1
      },
      {
        "seed": 1006,
        "survivors": 5,
        "meanHealth": 22.8,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1007,
        "survivors": 4,
        "meanHealth": 34.8,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1008,
        "survivors": 3,
        "meanHealth": 23.8,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1009,
        "survivors": 3,
        "meanHealth": 18,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1010,
        "survivors": 2,
        "meanHealth": 7.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1011,
        "survivors": 4,
        "meanHealth": 24,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1012,
        "survivors": 3,
        "meanHealth": 15.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1013,
        "survivors": 5,
        "meanHealth": 22.8,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1014,
        "survivors": 5,
        "meanHealth": 30,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1015,
        "survivors": 4,
        "meanHealth": 24,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1016,
        "survivors": 3,
        "meanHealth": 30.8,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1017,
        "survivors": 5,
        "meanHealth": 30,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1018,
        "survivors": 4,
        "meanHealth": 21.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1019,
        "survivors": 3,
        "meanHealth": 13.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1020,
        "survivors": 4,
        "meanHealth": 20,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1021,
        "survivors": 4,
        "meanHealth": 21.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1022,
        "survivors": 4,
        "meanHealth": 14.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1023,
        "survivors": 1,
        "meanHealth": 6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1024,
        "survivors": 4,
        "meanHealth": 29,
        "foodShared": 0,
        "waterShared": 2
      },
      {
        "seed": 1025,
        "survivors": 3,
        "meanHealth": 15.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1026,
        "survivors": 2,
        "meanHealth": 12.8,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1027,
        "survivors": 4,
        "meanHealth": 29.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1028,
        "survivors": 5,
        "meanHealth": 27.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1029,
        "survivors": 3,
        "meanHealth": 13.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1030,
        "survivors": 4,
        "meanHealth": 24,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1031,
        "survivors": 2,
        "meanHealth": 12,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1032,
        "survivors": 3,
        "meanHealth": 15.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1033,
        "survivors": 3,
        "meanHealth": 15.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1034,
        "survivors": 3,
        "meanHealth": 15.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1035,
        "survivors": 2,
        "meanHealth": 18.8,
        "foodShared": 0,
        "waterShared": 1
      },
      {
        "seed": 1036,
        "survivors": 4,
        "meanHealth": 24,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1037,
        "survivors": 3,
        "meanHealth": 11.4,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1038,
        "survivors": 3,
        "meanHealth": 10.8,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1039,
        "survivors": 4,
        "meanHealth": 21.6,
        "foodShared": 0,
        "waterShared": 1
      },
      {
        "seed": 1040,
        "survivors": 5,
        "meanHealth": 22.8,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1041,
        "survivors": 4,
        "meanHealth": 21.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1042,
        "survivors": 4,
        "meanHealth": 24.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1043,
        "survivors": 3,
        "meanHealth": 31.8,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1044,
        "survivors": 5,
        "meanHealth": 27.6,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1045,
        "survivors": 4,
        "meanHealth": 39.8,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1046,
        "survivors": 3,
        "meanHealth": 18,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1047,
        "survivors": 5,
        "meanHealth": 31.2,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1048,
        "survivors": 5,
        "meanHealth": 30,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1049,
        "survivors": 2,
        "meanHealth": 12,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1050,
        "survivors": 4,
        "meanHealth": 26,
        "foodShared": 0,
        "waterShared": 0
      }
    ],
    "winter_hint_0": [
      {
        "seed": 1001,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1002,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1003,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1004,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1005,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1006,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1007,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1008,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1009,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1010,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1011,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1012,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1013,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1014,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1015,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1016,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1017,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1018,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1019,
        "survivors": 1,
        "meanHealth": 2.4,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1020,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1021,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1022,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 1,
        "waterShared": 0
      },
      {
        "seed": 1023,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1024,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1025,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1026,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1027,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1028,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1029,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1030,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1031,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1032,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1033,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1034,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1035,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1036,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1037,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1038,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1039,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1040,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1041,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1042,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1043,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1044,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1045,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1046,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1047,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1048,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1049,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1050,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      }
    ],
    "winter_hint_1": [
      {
        "seed": 1001,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1002,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1003,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1004,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1005,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1006,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1007,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1008,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1009,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1010,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1011,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1012,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1013,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1014,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1015,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1016,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1017,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1018,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1019,
        "survivors": 1,
        "meanHealth": 2.4,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1020,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1021,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1022,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 1,
        "waterShared": 0
      },
      {
        "seed": 1023,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1024,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1025,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1026,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1027,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1028,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1029,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1030,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1031,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1032,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1033,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1034,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1035,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1036,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1037,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1038,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1039,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1040,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1041,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1042,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1043,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1044,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1045,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1046,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1047,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1048,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1049,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      },
      {
        "seed": 1050,
        "survivors": 0,
        "meanHealth": 0,
        "foodShared": 0,
        "waterShared": 0
      }
    ]
  },
  "summary": {
    "standard_hint_0": {
      "survivors": {
        "mean": 4.82,
        "min": 4,
        "max": 5
      },
      "meanHealth": {
        "mean": 41.756,
        "min": 24,
        "max": 63.6
      },
      "foodShared": {
        "mean": 0,
        "min": 0,
        "max": 0
      },
      "waterShared": {
        "mean": 0,
        "min": 0,
        "max": 0
      }
    },
    "standard_hint_1": {
      "survivors": {
        "mean": 4.82,
        "min": 4,
        "max": 5
      },
      "meanHealth": {
        "mean": 41.756,
        "min": 24,
        "max": 63.6
      },
      "foodShared": {
        "mean": 0.02,
        "min": 0,
        "max": 1
      },
      "waterShared": {
        "mean": 0,
        "min": 0,
        "max": 0
      }
    },
    "drought_hint_0": {
      "survivors": {
        "mean": 3.6,
        "min": 1,
        "max": 5
      },
      "meanHealth": {
        "mean": 21.388,
        "min": 6,
        "max": 39.8
      },
      "foodShared": {
        "mean": 0,
        "min": 0,
        "max": 0
      },
      "waterShared": {
        "mean": 0.08,
        "min": 0,
        "max": 1
      }
    },
    "drought_hint_1": {
      "survivors": {
        "mean": 3.6,
        "min": 1,
        "max": 5
      },
      "meanHealth": {
        "mean": 21.388,
        "min": 6,
        "max": 39.8
      },
      "foodShared": {
        "mean": 0,
        "min": 0,
        "max": 0
      },
      "waterShared": {
        "mean": 0.1,
        "min": 0,
        "max": 2
      }
    },
    "winter_hint_0": {
      "survivors": {
        "mean": 0.02,
        "min": 0,
        "max": 1
      },
      "meanHealth": {
        "mean": 0.048,
        "min": 0,
        "max": 2.4
      },
      "foodShared": {
        "mean": 0.02,
        "min": 0,
        "max": 1
      },
      "waterShared": {
        "mean": 0,
        "min": 0,
        "max": 0
      }
    },
    "winter_hint_1": {
      "survivors": {
        "mean": 0.02,
        "min": 0,
        "max": 1
      },
      "meanHealth": {
        "mean": 0.048,
        "min": 0,
        "max": 2.4
      },
      "foodShared": {
        "mean": 0.02,
        "min": 0,
        "max": 1
      },
      "waterShared": {
        "mean": 0,
        "min": 0,
        "max": 0
      }
    }
  }
}
```

## Reproduction
Use the exact tested commit listed above. These are synthetic simulations, not live foundation-model benchmarks.
