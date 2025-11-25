import { Suspense } from "react";

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default function Home() {
  return (
    <div>
      <main>
        <Suspense>
          <Suspended />
        </Suspense>
      </main>
    </div>
  );
}

async function Suspended() {
  await sleep(100);
  throw new Error("Test error from Async component");
}
