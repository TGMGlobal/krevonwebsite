export default function V2Home() {
  return (
    <main className="kv-grain relative mx-auto flex min-h-svh max-w-5xl flex-col justify-center px-6 py-24">
      <p className="kv-label">Sandbox · 00</p>
      <h1 className="kv-display mt-6 text-[clamp(3.5rem,13vw,10rem)]">
        Brands that
        <br />
        keep moving
        <span style={{ color: "var(--kv-green)" }}>.</span>
      </h1>
      <p className="kv-aside mt-6 text-2xl">what we believe</p>
      <p className="mt-8 max-w-xl text-[1.0625rem] leading-relaxed text-[color:var(--kv-grey)]">
        Isolated build space for the Krevon rebuild. Nothing in here touches the
        live homepage at <code>/</code>. Structure and sections land once the
        page map is agreed.
      </p>
    </main>
  );
}
