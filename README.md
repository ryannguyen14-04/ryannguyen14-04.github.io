# Ryan Nguyen · Engineering portfolio

[View the portfolio](https://ryannguyen14-04.github.io/) · [GitHub profile](https://github.com/ryannguyen14-04)

Open index.html in a browser. Run `node labs.test.js` for 11 model checks. No build step or package installation is needed.

## Interactive examples

| Tool | Input | Check |
|---|---|---|
| Event triage | Minimum severity 10 | Two alerts, ordered by severity |
| Network health | Increase latency limit to 120 ms | VPN becomes healthy, packet loss remains visible |
| IT inventory | Assign an occupied asset | A second assignment is blocked until return |

The demos use synthetic events, simulated probes and in-memory assignments. They do not access real networks or customer records. The robot chart uses the same integration steps as the [Python model](https://github.com/ryannguyen14-04/robot-balance-control).

## Architecture

```mermaid
flowchart TD
  A[Sample inputs] --> B[Pure functions in labs.js]
  B --> C[DOM views in app.js]
  B --> D[Node regression tests]
  C --> E[Browser and print layout]
```

The portfolio includes an original case study and a printable résumé. The interactive tools deliberately discard state on reload. A future version could add a local JSON export for repeatable scenarios.
