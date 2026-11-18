# keutru.

**Trading ideas. Tested against reality.**

keutru. is an experimental quantitative trading and engineering project. Its research question is whether a promising signal can survive the realities of market-data delivery, timing uncertainty, execution constraints, and operational risk.

A backtest starts with historical records. A running system starts with what has actually arrived. Those are different inputs. keutru. studies how to make the second observable and testable before drawing conclusions from the first.

- [Technical case study](docs/case-study.md) covers causality, ingestion, provenance, execution, and operating safeguards.
- [Engineering milestones](docs/milestones.md) distinguishes offline qualification, actual provider connectivity, and open research and trading gates.
- [Roadmap](docs/roadmap.md) describes the next evidence needed at each gate.
- [keutru Development Log](docs/development-log.md) records verified changes.
- The interactive site is in [site/](site/). Open `site/index.html` locally to explore the pipeline and a deterministic synthetic experiment. It runs in the browser without a network connection.

One live market-data diagnostic authenticated, received the expected subscription acknowledgment, and durably admitted a message array before a WebSocket guard stopped the session. That was an incomplete transport diagnostic. An updated candidate passed offline qualification. Research admission, paper trading, live trading, and live profitability are unverified.

All interactive inputs, examples, and outcomes on the site are fabricated for teaching. They are separate from the private strategy and its results. The site offers no signals or investment advice.

The name derives from French *verlan* for *truc* (“thing”).
