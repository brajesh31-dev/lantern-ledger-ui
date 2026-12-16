# Opening Cue Register integration

The [opening cue study](../components/opening-cue-register/demo.html) demonstrates manual cueing with fictional rehearsal text. The register does not issue equipment commands or run a sequence on a timer. Use the [API reference](../components/opening-cue-register/README.md) to replace the sample cues and observe state.

## State diagram

```text
Standby --Go--> Live --Hold--> Held
                  ^             |
                  +---Resume----+
Live, last cue --Finish--> Complete
Live, Held, or Complete --Reset--> Standby
```

Go only advances from standby or live. A held or complete run cannot advance. Finishing is distinct from displaying the last cue. Reset explicitly clears the current position and gives focus back to Go.

## Host integration and checks

Assign ordered cues with stable identifiers and plain-text action descriptions. No DOM insertion, names, or source systems are inferred from a cue. React only to the frozen `openingcuechange` snapshot. Empty cue input disables Go, and replacing the list resets silently, so do not replace cues mid-rehearsal unless you intend to start over.

Verify fast or repeated activations, hold and resume while midway through the list, finishing and resetting, and keyboard focus at both boundaries. Reduced motion suppresses the incoming card animation without hiding the new card or delaying the status announcement.
