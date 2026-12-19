# react-testing decision guide
## Failure and repair
Sleeping after submit hides ordering bugs. Control pending responses explicitly and await a visible state or network boundary. Stub only the dependency under test control. Isolate browser contexts and persistent state.

## Acceptance
Demonstrate failure on a controlled defect and recovery. Confirm keyboard and error paths. Name the real services, mocks, browser versions and untested environments.
Record observed failures separately from hypothetical risks. If a check cannot run, name the missing prerequisite and do not claim a pass.

## Procedure
Choose a pure decoder test for malformed data, a mounted form for validation and focus, and a fresh browser context with a real service for cookies. Hold request A at a controlled boundary until B completes. Assert B remains visible after A resolves. Check the failure on a deliberately broken fixture before trusting a passing test. Await the specific alert, role or response, never a fixed delay as evidence of completion.
