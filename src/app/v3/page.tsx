export default function V3Home() {
  return (
    <main className="kv-grain relative mx-auto flex min-h-svh max-w-5xl flex-col justify-center px-6 py-24">
      <p className="kv-label">Sandbox · v3</p>
      <h1 className="kv-display mt-6 text-[clamp(3.5rem,13vw,10rem)]">
        Waiting on
        <br />
        the frame
        <span style={{ color: "var(--kv-green)" }}>.</span>
      </h1>
      <p className="kv-aside mt-6 text-2xl">next round</p>
      <p className="mt-8 max-w-xl text-[1.0625rem] leading-relaxed text-[color:var(--kv-grey)]">
        Third build space. Separate from the live homepage at <code>/</code> and
        from the v2 sandbox. Sections land once the structure is agreed.
      </p>
    </main>
  );
}
