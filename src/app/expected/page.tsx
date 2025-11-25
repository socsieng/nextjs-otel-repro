import { Suspense } from "react";

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default function Home() {
  return (
    <div>
      <main>
        <AsyncComponent />
        <Suspense>
          <Suspended />
        </Suspense>
      </main>
    </div>
  );
}

async function Suspended() {
  await sleep(100);
  throw new Error("Test error from Suspended component");
}

async function AsyncComponent() {
  await sleep(200);
  return <div>Async Component Loaded</div>;
}