import Link from "next/link";

const PHONE = "(352) 593-5922";
const PHONE_HREF = "tel:+13525935922";
const ADDR = "7050 Broad St, Brooksville, FL 34601";

const services = [
  {
    n: "01",
    name: "Tires",
    note: "New & used. All sizes. Often in stock when nobody else has it.",
  },
  {
    n: "02",
    name: "Oil Change",
    note: "Conventional, blend, full synthetic. In and out.",
  },
  {
    n: "03",
    name: "Brakes",
    note: "Pads, rotors, calipers. Squeak, grind, soft pedal — bring it.",
  },
  {
    n: "04",
    name: "Diagnostics",
    note: "Check-engine, electrical, weird noises. Honest read.",
  },
  {
    n: "05",
    name: "Alignment",
    note: "Pulling left? Eating tires? Get it set right.",
  },
  {
    n: "06",
    name: "General Repair",
    note: "Suspension, A/C, belts, batteries, the rest.",
  },
];

const hours = [
  { day: "Mon", t: "8:00 — 5:00" },
  { day: "Tue", t: "8:00 — 5:00" },
  { day: "Wed", t: "8:00 — 5:00" },
  { day: "Thu", t: "8:00 — 5:00" },
  { day: "Fri", t: "8:00 — 5:00" },
  { day: "Sat", t: "8:00 — 1:00" },
  { day: "Sun", t: "Closed", closed: true },
];

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#used", label: "Used Tires" },
  { href: "#about", label: "About" },
  { href: "#visit", label: "Visit" },
  { href: "#contact", label: "Contact" },
];

export default function Page() {
  return (
    <>
      {/* ─── Top hazard hairline ─── */}
      <div className="h-1 hazard-band" aria-hidden="true" />

      {/* ─── Header ─── */}
      <header className="sticky top-0 z-50 bg-coal-tex hairline-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link
            href="#top"
            className="flex items-baseline gap-2 group shrink-0"
            aria-label="C&C Auto & Tire Connection — Home"
          >
            <span className="font-stencil text-2xl text-bone tracking-tight leading-none stencil-shadow">
              C&amp;C
            </span>
            <span className="hidden lg:inline font-mono text-[0.65rem] uppercase tracking-ultra text-concrete whitespace-nowrap">
              Auto · Tire · Brooksville FL
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-5 lg:gap-7" aria-label="Primary">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="font-condensed uppercase text-base tracking-widest text-bone hover:text-hivis transition-colors whitespace-nowrap"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <a
            href={PHONE_HREF}
            className="font-condensed text-base sm:text-lg tracking-widest uppercase px-3 py-2 border-2 border-hivis text-hivis hover:bg-hivis hover:text-coal transition-colors tnum whitespace-nowrap shrink-0"
          >
            <span className="hidden lg:inline">Call </span>
            {PHONE}
          </a>
        </div>
      </header>

      <main id="top">
        {/* ───────────────────── HERO ───────────────────── */}
        <section className="relative bg-coal-tex overflow-hidden">
          {/* corner stencil mark */}
          <div className="absolute top-6 right-4 sm:right-8 hidden sm:block font-mono text-[0.65rem] tracking-ultra text-hairline">
            ◤ NO. 7050 ◢
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-20 sm:pb-28">
            {/* eyebrow ribbon */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[0.7rem] sm:text-xs uppercase tracking-ultra text-concrete mb-10">
              <span className="text-hivis">EST. 2016</span>
              <span className="text-hairline">/</span>
              <span>7050 BROAD ST</span>
              <span className="text-hairline">/</span>
              <span>BROOKSVILLE, FL</span>
              <span className="text-hairline">/</span>
              <span>SOUTH OF LOWES, US-41</span>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end">
              {/* big mark */}
              <div className="lg:col-span-8">
                <h1 className="mega text-bone text-[3.75rem] sm:text-[6rem] md:text-[8rem] lg:text-[9.5rem] font-display">
                  <span className="block">C&amp;C</span>
                  <span className="block">Auto &amp; Tire</span>
                  <span className="block text-hivis stencil-shadow">Connection</span>
                </h1>

                <p className="mt-8 max-w-2xl font-condensed uppercase tracking-widest text-bone text-xl sm:text-2xl">
                  Tires & Auto Repair — Brooksville, FL
                </p>
                <p className="mt-4 max-w-xl text-concrete text-base sm:text-lg leading-relaxed">
                  Tires, repair, no runaround. Independent shop on Broad
                  Street since 2016 — same owner, same wrench, fair price.
                </p>

                <div className="mt-10 flex flex-col sm:flex-row gap-4 sm:gap-5">
                  <a href={PHONE_HREF} className="btn btn-primary">
                    Call {PHONE}
                  </a>
                  <a href="#visit" className="btn btn-ghost">
                    Get Directions
                  </a>
                </div>
              </div>

              {/* vital stats panel */}
              <aside className="lg:col-span-4 hairline bg-asphalt p-6 sm:p-7 animate-fade-up">
                {/* live status — pulsing hi-vis dot */}
                <div className="flex items-center justify-between gap-3 pb-5 hairline-b">
                  <div className="flex items-center gap-3">
                    <span className="relative flex h-3 w-3" aria-hidden="true">
                      <span className="absolute inline-flex h-full w-full bg-hivis opacity-75 animate-ping-slow"></span>
                      <span className="relative inline-flex h-3 w-3 bg-hivis"></span>
                    </span>
                    <span className="font-condensed uppercase tracking-widest text-bone text-base">
                      Open · Walk-Ins
                    </span>
                  </div>
                  <span className="font-mono text-[0.65rem] uppercase tracking-ultra text-concrete tnum">
                    Bay 01
                  </span>
                </div>

                <div className="mt-5 font-mono text-[0.65rem] uppercase tracking-ultra text-hivis mb-3">
                  ◢ Now Serving
                </div>
                <ul className="space-y-2.5 font-condensed uppercase tracking-widest text-bone text-lg">
                  <li className="flex justify-between gap-4">
                    <span className="text-concrete">Tires</span>
                    <span>New + Used</span>
                  </li>
                  <li className="flex justify-between gap-4">
                    <span className="text-concrete">Used start</span>
                    <span className="tnum">$25 &amp; up</span>
                  </li>
                  <li className="flex justify-between gap-4">
                    <span className="text-concrete">Single tire</span>
                    <span className="tnum">~20 min</span>
                  </li>
                </ul>

                <div className="mt-5 pt-4 hairline-t flex items-end justify-between gap-4">
                  <div>
                    <div className="font-mono text-[0.65rem] uppercase tracking-ultra text-concrete mb-1">
                      Open Today
                    </div>
                    <div className="font-condensed uppercase tracking-widest text-bone text-lg tnum leading-tight">
                      Mon–Fri 8–5
                      <br />
                      Sat 8–1
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono text-[0.65rem] uppercase tracking-ultra text-concrete mb-1">
                      BBB
                    </div>
                    <div className="font-display text-hivis text-3xl leading-none stencil-shadow">
                      A+
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </div>

          {/* hi-vis fact strip */}
          <div className="bg-coal hairline-t hairline-b">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-2 sm:grid-cols-4 gap-y-3 gap-x-6 font-mono text-[0.7rem] uppercase tracking-ultra text-concrete">
              <div>
                <span className="text-hivis tnum">402</span> Google Reviews
              </div>
              <div>
                <span className="text-hivis">A+</span> BBB Rated
              </div>
              <div>
                <span className="text-hivis tnum">9+</span> Years on Broad St
              </div>
              <div>
                <span className="text-hivis">Independent</span> · Family Owned
              </div>
            </div>
          </div>
        </section>

        {/* ───────────────────── SERVICES ───────────────────── */}
        <section id="services" className="bg-asphalt-tex py-20 sm:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
              <div>
                <span className="label-tag">Sec. 01 / What We Do</span>
                <h2 className="mt-3 mega text-bone text-5xl sm:text-7xl lg:text-8xl">
                  Services
                </h2>
              </div>
              <p className="max-w-md text-concrete leading-relaxed">
                Six things, done well. If it bolts to the underside of a car
                and it's wrong, we can probably make it right.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-hairline">
              {services.map((s) => (
                <div key={s.name} className="tile">
                  <div className="flex flex-col gap-3 w-full">
                    <span className="tile-num tnum">{s.n} / 06</span>
                    <h3 className="font-display uppercase text-bone text-4xl sm:text-5xl leading-none tracking-tight">
                      {s.name}
                    </h3>
                    <p className="text-concrete text-sm leading-snug max-w-[28ch]">
                      {s.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-8 font-mono text-xs uppercase tracking-ultra text-concrete">
              Don't see it? Call us — chances are we do that too.
            </p>
          </div>
        </section>

        {/* ───────────────────── USED TIRES ───────────────────── */}
        <section id="used" className="bg-coal-tex py-20 sm:py-28 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              <div className="lg:col-span-7">
                <span className="label-tag">Sec. 02 / What We're Known For</span>
                <h2 className="mt-3 mega text-bone text-5xl sm:text-7xl lg:text-[7.5rem]">
                  <span className="block">Used Tires</span>
                  <span className="block text-hivis stencil-shadow">
                    Are Our Thing.
                  </span>
                </h2>
                <p className="mt-8 text-bone text-lg leading-relaxed max-w-xl">
                  Big inventory, fair prices, weird sizes welcome. If you
                  popped a tire on the way home and need to be rolling
                  again before dinner — call first, but we usually have
                  what you need.
                </p>
                <p className="mt-4 text-concrete text-base leading-relaxed max-w-xl">
                  Single replacements done in about twenty minutes. New
                  tires too if that's the call. We'll tell you straight
                  which one makes sense.
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="hairline bg-asphalt divide-y divide-hairline">
                  <div className="flex items-baseline justify-between p-6">
                    <span className="font-mono text-xs uppercase tracking-ultra text-concrete">
                      Starting at
                    </span>
                    <span className="font-display text-bone text-6xl tnum leading-none">
                      $25
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between p-6">
                    <span className="font-mono text-xs uppercase tracking-ultra text-concrete">
                      Single tire swap
                    </span>
                    <span className="font-display text-bone text-6xl tnum leading-none">
                      ~20<span className="text-2xl text-concrete ml-1">min</span>
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between p-6">
                    <span className="font-mono text-xs uppercase tracking-ultra text-concrete">
                      Sizes in stock
                    </span>
                    <span className="font-display text-bone text-5xl leading-none">
                      Wide
                    </span>
                  </div>
                  <div className="bg-hivis text-coal p-5 text-center">
                    <span className="font-condensed uppercase tracking-widest text-lg">
                      Walk-ins Welcome — or Call Ahead
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── shop-floor strip with rolling tire ─── */}
        <div
          className="relative bg-coal overflow-hidden hairline-t"
          aria-hidden="true"
        >
          <div className="relative h-20">
            {/* shop-floor ticks */}
            <div
              className="absolute inset-x-0 bottom-3 h-1 opacity-40"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, #3A3A3A 0 8px, transparent 8px 28px)",
              }}
            />
            {/* ground line */}
            <div className="absolute inset-x-0 bottom-3 h-px bg-hairline" />
            {/* rolling tire — translate wrapper + nested spin */}
            <div className="absolute bottom-3 left-0 animate-tire-roll">
              <div className="animate-tire-spin origin-center">
                <TireSvg />
              </div>
            </div>
          </div>
        </div>

        {/* hazard divider */}
        <div className="h-2 hazard-band" aria-hidden="true" />

        {/* ───────────────────── ABOUT ───────────────────── */}
        <section id="about" className="bg-asphalt-tex py-20 sm:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-5">
              <span className="label-tag">Sec. 03 / The Shop</span>
              <h2 className="mt-3 mega text-bone text-5xl sm:text-7xl lg:text-8xl">
                <span className="block tnum">20+ Yrs</span>
                <span className="block text-concrete">Under the</span>
                <span className="block text-hivis stencil-shadow">Hood.</span>
              </h2>
            </div>

            <div className="lg:col-span-7 lg:pl-12 lg:border-l lg:border-hairline space-y-6 text-bone text-base sm:text-lg leading-relaxed">
              <p>
                Carlos Hernandez has been turning wrenches since long
                before the C&amp;C sign went up on Broad Street in 2016 —
                fifteen years before, by his count. Heavy mechanical
                background. There's a customer review out there about a
                stage-3 supercharger build on a 1999 Pontiac Montana, if
                that gives you a sense.
              </p>
              <p>
                It's an independent shop, plain and simple. Not a chain,
                not a dealership, not a franchise. Carlos works on your
                car. Kristina runs the front desk and will tell you
                straight what's going on and what it costs.
              </p>
              <p className="text-concrete">
                That's it. That's the whole pitch.
              </p>

              <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 hairline-t">
                <div>
                  <dt className="font-mono text-[0.65rem] uppercase tracking-ultra text-concrete">
                    Owner
                  </dt>
                  <dd className="mt-1 font-condensed uppercase tracking-widest text-bone text-lg">
                    Carlos H.
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[0.65rem] uppercase tracking-ultra text-concrete">
                    Front Desk
                  </dt>
                  <dd className="mt-1 font-condensed uppercase tracking-widest text-bone text-lg">
                    Kristina
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[0.65rem] uppercase tracking-ultra text-concrete">
                    Since
                  </dt>
                  <dd className="mt-1 font-condensed uppercase tracking-widest text-bone text-lg tnum">
                    Jun 2016
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[0.65rem] uppercase tracking-ultra text-concrete">
                    Bay
                  </dt>
                  <dd className="mt-1 font-condensed uppercase tracking-widest text-bone text-lg">
                    Independent
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* ───────────────────── PROOF ───────────────────── */}
        <section id="proof" className="bg-coal-tex py-20 sm:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-2">
              <div>
                <span className="label-tag">Sec. 04 / Receipts</span>
                <h2 className="mt-3 mega text-bone text-5xl sm:text-7xl lg:text-8xl">
                  Receipts.
                </h2>
              </div>
              <p className="max-w-md text-concrete leading-relaxed">
                The numbers, the rating, the reviews. Make of it what you will.
              </p>
            </div>

            {/* stats row */}
            <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 hairline">
              <Stat n="402" sub="Google Reviews" />
              <Stat n="A+" sub="BBB Rated" mono={false} />
              <Stat n="9+" sub="Years on Broad St" />
              <Stat n="100%" sub="Family Owned" />
            </div>

            {/* quotes */}
            <div className="mt-16 grid md:grid-cols-2 gap-px bg-hairline">
              <blockquote className="bg-asphalt p-8 sm:p-10">
                <p className="font-display uppercase text-bone text-3xl sm:text-4xl leading-tight tracking-tight">
                  “Solid and always fair. Tires &amp; repairs.”
                </p>
                <footer className="mt-6 font-mono text-xs uppercase tracking-ultra text-concrete">
                  ◢ Google Review
                </footer>
              </blockquote>
              <blockquote className="bg-asphalt p-8 sm:p-10">
                <p className="font-display uppercase text-bone text-3xl sm:text-4xl leading-tight tracking-tight">
                  “Super fast and usually have a single used tire for a
                  reasonable price.”
                </p>
                <footer className="mt-6 font-mono text-xs uppercase tracking-ultra text-concrete">
                  ◢ Google Review
                </footer>
              </blockquote>
            </div>

            <p className="mt-10 font-mono text-xs uppercase tracking-ultra text-concrete text-center">
              ◤ “Carlos is a good dude.” — also a Google Review ◢
            </p>
          </div>
        </section>

        {/* ───────────────────── VISIT ───────────────────── */}
        <section id="visit" className="bg-asphalt-tex py-20 sm:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
              <div>
                <span className="label-tag">Sec. 05 / Visit Us</span>
                <h2 className="mt-3 mega text-bone text-5xl sm:text-7xl lg:text-8xl">
                  Come By.
                </h2>
              </div>
              <p className="max-w-md text-concrete leading-relaxed">
                On US-41 (Broad St) just south of Lowes. You can't miss it —
                shop bay doors, tires out front.
              </p>
            </div>

            <div className="grid lg:grid-cols-12 gap-px bg-hairline">
              {/* Address card */}
              <div className="lg:col-span-5 bg-coal p-8 sm:p-10 flex flex-col">
                <div className="font-mono text-[0.65rem] uppercase tracking-ultra text-hivis mb-4">
                  ◢ Address
                </div>
                <p className="font-display uppercase text-bone text-4xl sm:text-5xl leading-none tracking-tight">
                  7050 Broad St
                </p>
                <p className="mt-2 font-condensed uppercase tracking-widest text-bone text-2xl">
                  Brooksville, FL 34601
                </p>
                <p className="mt-3 text-concrete text-sm">
                  US-41 · just south of Lowes
                </p>

                <div className="mt-8 pt-6 hairline-t">
                  <div className="font-mono text-[0.65rem] uppercase tracking-ultra text-hivis mb-2">
                    ◢ Phone
                  </div>
                  <a
                    href={PHONE_HREF}
                    className="font-display text-bone hover:text-hivis text-4xl sm:text-5xl leading-none tnum transition-colors"
                  >
                    {PHONE}
                  </a>
                </div>

                <div className="mt-auto pt-8 flex flex-wrap gap-3">
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=7050+Broad+St+Brooksville+FL+34601"
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary text-base"
                  >
                    Open in Maps
                  </a>
                  <a href={PHONE_HREF} className="btn btn-ghost text-base">
                    Call Now
                  </a>
                </div>
              </div>

              {/* Hours card */}
              <div className="lg:col-span-3 bg-coal flex flex-col">
                <div className="px-6 pt-8 pb-4">
                  <div className="font-mono text-[0.65rem] uppercase tracking-ultra text-hivis">
                    ◢ Shop Hours
                  </div>
                  <p className="mt-2 font-condensed uppercase tracking-widest text-bone text-2xl">
                    Hours
                  </p>
                </div>
                <div className="border-t-2 border-hivis">
                  {hours.map((h) => (
                    <div
                      key={h.day}
                      className={`hours-row ${h.closed ? "closed" : ""}`}
                    >
                      <span className="uppercase">{h.day}</span>
                      <span className="text-bone">{h.t}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Map placeholder */}
              <div
                className="lg:col-span-4 bg-coal-tex hairline relative min-h-[280px] lg:min-h-0 flex items-center justify-center overflow-hidden"
                aria-label="Map placeholder — 7050 Broad St, Brooksville, FL"
              >
                {/* faux grid */}
                <div
                  className="absolute inset-0 opacity-30"
                  style={{
                    backgroundImage:
                      "linear-gradient(#3A3A3A 1px, transparent 1px), linear-gradient(90deg, #3A3A3A 1px, transparent 1px)",
                    backgroundSize: "24px 24px",
                  }}
                  aria-hidden="true"
                />
                {/* faux road */}
                <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-12 bg-asphalt hairline-l hairline-r" aria-hidden="true">
                  <div
                    className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-1"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(180deg, #FFC107 0 14px, transparent 14px 28px)",
                    }}
                  />
                </div>
                {/* pin */}
                <div className="relative z-10 text-center">
                  <div className="inline-block bg-hivis text-coal font-condensed uppercase tracking-widest px-3 py-1 text-sm">
                    ◤ You Are Here
                  </div>
                  <div className="mt-3 font-mono text-[0.65rem] uppercase tracking-ultra text-concrete">
                    7050 Broad St — Brooksville, FL
                  </div>
                  <div className="mt-1 font-mono text-[0.65rem] uppercase tracking-ultra text-hairline">
                    [ Map placeholder ]
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ───────────────────── CONTACT ───────────────────── */}
        <section id="contact" className="bg-coal-tex py-20 sm:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-16">
            {/* Left — call to action */}
            <div className="lg:col-span-5">
              <span className="label-tag">Sec. 06 / Get in Touch</span>
              <h2 className="mt-3 mega text-bone text-5xl sm:text-7xl lg:text-8xl">
                <span className="block">Or just</span>
                <span className="block text-hivis stencil-shadow">Call Us.</span>
              </h2>
              <p className="mt-8 text-bone text-lg leading-relaxed max-w-md">
                We usually pick up. If we don't, leave a message — Kristina
                will get back to you the same day.
              </p>
              <a
                href={PHONE_HREF}
                className="mt-6 inline-block font-display text-hivis hover:text-bone text-5xl sm:text-6xl tnum transition-colors leading-none"
              >
                {PHONE}
              </a>
              <p className="mt-6 text-concrete text-sm leading-relaxed max-w-md">
                Prefer to write it out? Fill in what you need and we'll
                ring you back. No newsletters. No upsells. No bots.
              </p>
            </div>

            {/* Right — form (visual only) */}
            <form
              className="lg:col-span-7 hairline bg-asphalt p-6 sm:p-10 space-y-5"
              aria-label="Contact form (mockup)"
            >
              <div className="font-mono text-[0.65rem] uppercase tracking-ultra text-hivis">
                ◢ Work Order — Quick Quote
              </div>

              <div>
                <label
                  htmlFor="name"
                  className="block font-condensed uppercase tracking-widest text-bone text-sm mb-2"
                >
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  className="field"
                  placeholder="Your name"
                  autoComplete="name"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="phone"
                    className="block font-condensed uppercase tracking-widest text-bone text-sm mb-2"
                  >
                    Phone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    className="field tnum"
                    placeholder="(352) 000-0000"
                    autoComplete="tel"
                  />
                </div>
                <div>
                  <label
                    htmlFor="vehicle"
                    className="block font-condensed uppercase tracking-widest text-bone text-sm mb-2"
                  >
                    Vehicle <span className="text-concrete normal-case font-sans tracking-normal text-xs">(optional)</span>
                  </label>
                  <input
                    id="vehicle"
                    name="vehicle"
                    type="text"
                    className="field"
                    placeholder="Year / Make / Model"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="needs"
                  className="block font-condensed uppercase tracking-widest text-bone text-sm mb-2"
                >
                  What you need
                </label>
                <textarea
                  id="needs"
                  name="needs"
                  rows={5}
                  className="field resize-none"
                  placeholder="e.g. one used 215/55R17, oil change, brakes squeaking…"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
                <p className="font-mono text-[0.65rem] uppercase tracking-ultra text-concrete">
                  ◤ Mockup form — does not submit
                </p>
                <button type="button" className="btn btn-primary self-start sm:self-auto">
                  Send Work Order
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* hazard divider */}
        <div className="h-2 hazard-band" aria-hidden="true" />
      </main>

      {/* ───────────────────── FOOTER ───────────────────── */}
      <footer className="bg-coal text-bone">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-2">
            <div className="font-stencil text-3xl text-bone tracking-tight stencil-shadow">
              C&amp;C
            </div>
            <p className="mt-2 font-condensed uppercase tracking-widest text-bone text-lg">
              Auto &amp; Tire Connection
            </p>
            <p className="mt-1 font-mono text-xs uppercase tracking-ultra text-concrete">
              Independent · Family Owned · Brooksville, FL
            </p>
          </div>

          <div>
            <div className="font-mono text-[0.65rem] uppercase tracking-ultra text-hivis mb-3">
              ◢ Find Us
            </div>
            <p className="font-condensed uppercase tracking-widest text-bone">
              7050 Broad St
            </p>
            <p className="text-concrete text-sm">Brooksville, FL 34601</p>
            <a
              href={PHONE_HREF}
              className="mt-3 inline-block font-condensed text-hivis hover:text-bone text-xl tnum transition-colors"
            >
              {PHONE}
            </a>
          </div>

          <div>
            <div className="font-mono text-[0.65rem] uppercase tracking-ultra text-hivis mb-3">
              ◢ Hours
            </div>
            <p className="font-mono text-sm text-bone tnum">Mon–Fri 8–5</p>
            <p className="font-mono text-sm text-bone tnum">Sat 8–1</p>
            <p className="font-mono text-sm text-concrete">Sun closed</p>
          </div>
        </div>

        <div className="hairline-t">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-[0.65rem] uppercase tracking-ultra text-concrete">
            <span>
              © {new Date().getFullYear()} C Auto &amp; Tire Connection LLC ·
              7050 Broad St, Brooksville, FL 34601 · {PHONE}
            </span>
            <span className="text-concrete">
              site by{" "}
              <a
                href="https://websuitedigital.com"
                target="_blank"
                rel="noreferrer"
                className="text-bone hover:text-hivis transition-colors"
              >
                WebSuite Digital
              </a>
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}

function TireSvg() {
  return (
    <svg
      width="64"
      height="64"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* tire body */}
      <circle cx="32" cy="32" r="30" fill="#0F0F0F" stroke="#3A3A3A" strokeWidth="1.5" />
      {/* tread (dashed ring) */}
      <circle
        cx="32" cy="32" r="28" fill="none"
        stroke="#3A3A3A" strokeWidth="3" strokeDasharray="3 5"
      />
      {/* rim */}
      <circle cx="32" cy="32" r="20" fill="#1A1A1A" stroke="#FF6A00" strokeWidth="1.5" />
      {/* spokes */}
      <g stroke="#9A9A9A" strokeWidth="2.5" strokeLinecap="round">
        <line x1="32" y1="14" x2="32" y2="50" />
        <line x1="14" y1="32" x2="50" y2="32" />
        <line x1="19.5" y1="19.5" x2="44.5" y2="44.5" />
        <line x1="44.5" y1="19.5" x2="19.5" y2="44.5" />
      </g>
      {/* hub cap */}
      <circle cx="32" cy="32" r="4.5" fill="#FF6A00" />
      <circle cx="32" cy="32" r="2" fill="#0F0F0F" />
    </svg>
  );
}

function Stat({
  n,
  sub,
  mono = true,
}: {
  n: string;
  sub: string;
  mono?: boolean;
}) {
  return (
    <div className="bg-asphalt p-6 sm:p-8 flex flex-col items-center text-center hairline">
      <div
        className={`font-display text-bone text-6xl sm:text-7xl leading-none ${
          mono ? "tnum" : ""
        }`}
      >
        {n}
      </div>
      <div className="mt-3 font-mono text-[0.65rem] uppercase tracking-ultra text-concrete">
        {sub}
      </div>
    </div>
  );
}
