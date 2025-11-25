export default function Home() {
  return (
    <div>
      <main>
        <ul>
          <li><a href="/expected">Expected tracing behaviour (with span error)</a></li>
          <li><a href="/not-expected">Unexpected tracing behaviour (without span error)</a></li>
          <li><a href="/no-suspense">Expected tracing behaviour without suspense (with span error)</a></li>
        </ul>
      </main>
    </div>
  );
}
