# Talky Heads SDK Integration Documentation Validation

This directory contains sample applications built by an AI agent using **only** the
integration documentation served at `http://localhost:4000/docs/integration-examples/avatar`.

## Purpose

Validate that the integration docs are complete and accurate enough for a developer
(or AI agent with no prior context) to build a working avatar integration from scratch.

## Structure

```
<framework>/
  <framework>_01/   # first attempt
  <framework>_02/   # second attempt (if first failed — docs were updated)
  <framework>_03/   # third attempt (if second failed)
```

## How to re-run

1. Start the docs site: `cd v0-talky-heads-landing-page && npx next dev -p 4000`
2. Run the test script: `bash run-validation.sh`
3. Check `results.json` for pass/fail per framework.

## Results

See `results.json` for the latest validation run.
