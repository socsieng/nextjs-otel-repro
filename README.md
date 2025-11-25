# Repository

This repository contains a Next.js application set up to demonstrate OpenTelemetry tracing behavior when an unhandled error is thrown within a Suspense component.

## Getting Started

```bash
# Run a local OpenTelemetry Collector
docker-compose up -d

# Install dependencies
pnpm install
pnpm dev
```

Open [http://localhost:8888/traces](http://localhost:8888/traces) with your browser to see the OpenTelemetry traces UI.

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Reproduction Steps

1. Start the development server.
2. Trigger the error by interacting with the app.
   1. Click on the **Expected tracing behaviour (with span error)** link to see the expected behavior where the span records the error.
   2. Click on the **Unexpected tracing behaviour (without span error)** link to see the unexpected behavior where the span does not record the error.
   3. Click on the **Expected tracing behaviour without suspense (with span error)** link to see the expected behavior without Suspense where the span records the error.
3. Observe the tracing behavior in the OpenTelemetry UI.

## Expected Behavior

When an unhandled error is thrown within a Suspense component, the corresponding span in the trace should include the error in the events field.

![Example with expected error and event](docs/expected.png)

## Actual Behavior

When an unhandled error is thrown within a Suspense component, the corresponding span in the trace does not record the error.

![Example where the error is not recorded](docs/unexpected.png)
