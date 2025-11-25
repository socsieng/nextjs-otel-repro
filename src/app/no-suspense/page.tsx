function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default function Home() {
  return (
    <div>
      <main>
        <AsyncComponent />
      </main>
    </div>
  );
}

async function AsyncComponent() {
  await sleep(100);
  throw new Error("Test error from Suspended component");
}