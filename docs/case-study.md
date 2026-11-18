# When did the system actually know?

Historical data can be revised, consolidated, or backfilled. A realistic decision process needs evidence of which version arrived locally, when it arrived, and whether it was available before the decision. A provider event time is one field in that record. It cannot substitute for receipt time or prove completeness.

**Ingestion and provenance.** A generic research pipeline records the source and scope, preserves message boundaries, and treats duplicates, late revisions, disconnects, and gaps explicitly. Versioned inputs and a replayable journal let a reviewer check what the observer could see. Replay can prove the observed prefix. The upstream feed can still be incomplete.

**Historical research.** Candidate hypotheses, development data, and holdout evaluation have distinct roles. Point-in-time inputs and predeclared tests help guard against look-ahead and selection bias. An attractive historical estimate does not show that the same inputs will be actionable live.

**Causal validation.** Ask whether the available feed supplies the information a method assumes. Missing finality guarantees can make exact reconstruction impossible, even with good connectivity. Measure elapsed time with a monotonic clock and record the limits of any wall-clock comparison. A synthetic clock and an independently bounded live clock answer different questions.

**Execution and risk.** A simulated fill depends on assumptions about spreads, slippage, latency, and available size. Real systems also need order ownership, duplicate prevention, partial-fill reconciliation, position limits, and safe shutdown. Model and fault tests can inform those controls. Broker qualification and permission to use capital remain separate gates.

**Operational lesson.** A real connection passed authentication and subscription, then stopped on a WebSocket check after admitting data. Offline testing found a valid frame combination that an earlier decoder could reject. The live cause remains unknown. Narrow reason codes and clean shutdown make a future failure easier to investigate without exposing market data.

This case study describes general patterns and the evidence boundary. The browser experiment uses independently authored synthetic inputs.
