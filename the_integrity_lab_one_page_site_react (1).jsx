export default function IntegrityLabSite() {
  // Brand Palette
  const navy = "#0b1a2a"; // deep navy
  const ink = "#111827"; // near-black
  const gold = "#C9A227"; // refined gold
  const royal = "#1f3a8a"; // royal blue
  const teal = "#0ea5a4"; // teal accent
  const plum = "#6d28d9"; // plum accent

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* ===== Top Bar ===== */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/80 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="h-9 w-9 rounded-full shadow ring-1 ring-white/40"
              style={{
                background: `conic-gradient(from 180deg, ${gold}, ${royal}, ${teal}, ${gold})`,
              }}
            />
            <div className="font-serif tracking-wide text-lg">The Integrity Lab</div>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm">
            <a href="#services" className="hover:opacity-80">
              Services
            </a>
            <a href="#approach" className="hover:opacity-80">
              Approach
            </a>
            <a href="#cases" className="hover:opacity-80">
              Case Studies
            </a>
            <a href="#about" className="hover:opacity-80">
              About
            </a>
            <a href="#contact" className="hover:opacity-80">
              Contact
            </a>
          </nav>
          <a
            href="#contact"
            className="ml-4 inline-flex items-center rounded-xl px-4 py-2 text-sm text-white transition shadow-lg"
            style={{ background: navy }}
          >
            Request Consultation
          </a>
        </div>
      </header>

      {/* ===== Hero ===== */}
      <section className="relative overflow-hidden">
        {/* layered gradient + shapes */}
        <div
          className="absolute inset-0 -z-10"
          style={{
            background: `radial-gradient(900px 500px at 10% -10%, ${royal}15, transparent 60%),
                       radial-gradient(700px 400px at 100% 10%, ${plum}12, transparent 60%),
                       linear-gradient(180deg, #ffffff 0%, #f8fafc 40%, #ffffff 100%)`,
          }}
        />
        <svg
          className="absolute -right-20 -top-20 w-[500px] h-[500px] opacity-20"
          viewBox="0 0 200 200"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={gold} />
              <stop offset="100%" stopColor={royal} />
            </linearGradient>
          </defs>
          <path
            fill="url(#g1)"
            d="M46.4,-69.4C60.7,-61.9,72.9,-50.6,79.5,-36.8C86.2,-23.1,87.4,-6.9,83.8,7.6C80.2,22.2,71.7,35.1,61.1,46.5C50.4,57.8,37.7,67.7,23.2,73.3C8.6,78.9,-8,80.2,-23.5,76C-39.1,71.8,-53.6,62.1,-63.2,49C-72.9,35.9,-77.7,19.4,-77.1,3.1C-76.5,-13.3,-70.5,-29.4,-60.2,-42.2C-49.8,-55.1,-35.1,-64.7,-19.7,-71.6C-4.4,-78.5,11.5,-82.6,26.1,-80.3C40.7,-78,54.1,-69.2,46.4,-69.4Z"
            transform="translate(100 100)"
          />
        </svg>

        <div className="max-w-7xl mx-auto px-6 py-20 md:py-28 relative">
          <div
            className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ring-1 ring-slate-200 bg-white/70 backdrop-blur-sm"
            style={{ color: navy }}
          >
            <span className="h-2 w-2 rounded-full" style={{ background: gold }} />
            The Integrity Lab by Laura Matei
          </div>
          <h1 className="mt-5 text-4xl md:text-6xl font-serif leading-tight text-slate-900">
            Strategic Clarity for High‑Stakes Decisions
          </h1>
          <p className="mt-6 text-lg md:text-xl text-slate-700 max-w-3xl">
            Reputational intelligence and integrity advisory for leaders, investors, and organizations who understand that information is leverage — and integrity is strategy.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="inline-flex items-center rounded-xl px-5 py-3 text-sm text-white transition shadow-lg"
              style={{ background: navy }}
            >
              Request a Confidential Call
            </a>
            <a
              href="#services"
              className="inline-flex items-center rounded-xl px-5 py-3 text-sm border transition bg-white/70 backdrop-blur-sm"
              style={{ borderColor: gold, color: ink }}
            >
              Explore Services
            </a>
          </div>

          {/* Trust stats */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { k: "Years", v: "11+" },
              { k: "Jurisdictions", v: "25+" },
              { k: "EDD reports / year", v: "150+" },
              { k: "EU ↔ GCC", v: "Cross‑border" },
            ].map((s, i) => (
              <div
                key={i}
                className="rounded-2xl bg-white/80 backdrop-blur border border-slate-100 p-4 text-center shadow-sm"
              >
                <div className="text-2xl font-semibold" style={{ color: royal }}>
                  {s.v}
                </div>
                <div className="text-xs tracking-widest uppercase text-slate-500 mt-1">
                  {s.k}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Logos / Social proof ===== */}
      <section className="border-y border-slate-100 bg-slate-50/60">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="text-center text-xs uppercase tracking-[0.25em] text-slate-500">
            Trusted by Allianz, UniCredit, DB Schenker, and the Chamber of Commercial Diplomacy with the Principality of Monaco
          </div>
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-6 items-center">
            {[
              { name: "Allianz", src: null },
              { name: "UniCredit", src: null },
              { name: "DB Schenker", src: null },
              { name: "Chamber of Commercial Diplomacy – Principality of Monaco", src: null },
            ].map((b, i) => (
              <div
                key={i}
                className="h-14 rounded-2xl bg-white border border-slate-100 shadow-sm flex items-center justify-center px-4"
                title={b.name}
              >
                {b.src ? (
                  <img
                    src={b.src}
                    alt={b.name}
                    className="max-h-8 opacity-90"
                    style={{ filter: "grayscale(100%) brightness(0) invert(0.05)" }}
                  />
                ) : (
                  <svg
                    viewBox="0 0 520 80"
                    className="w-full h-8"
                    aria-label={b.name}
                    role="img"
                  >
                    <defs>
                      <linearGradient id={`grad-${i}`} x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor={navy} />
                        <stop offset="100%" stopColor={royal} />
                      </linearGradient>
                    </defs>
                    <text
                      x="50%"
                      y="58%"
                      textAnchor="middle"
                      fontFamily="ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto"
                      fontSize="28"
                      fontWeight="700"
                      fill={`url(#grad-${i})`}
                    >
                      {b.name}
                    </text>
                  </svg>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Services ===== */}
      <section id="services" className="max-w-7xl mx-auto px-6 py-20">
        <div className="md:flex items-end justify-between gap-6">
          <h2 className="text-3xl md:text-4xl font-serif">Services</h2>
          <p className="text-slate-600 md:max-w-xl">
            Safeguard your decisions by revealing unseen risks, narratives, and motivations. Move forward with clarity, confidence, and credibility.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* EDD */}
          <div className="p-6 rounded-2xl bg-white border border-slate-100 hover:shadow-xl transition relative overflow-hidden">
            <div
              className="absolute -top-10 -right-10 h-32 w-32 rounded-full opacity-20"
              style={{ background: teal }}
            />
            <span
              className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em]"
              style={{ color: teal }}
            >
              Core
            </span>
            <h3 className="mt-2 text-xl font-medium">Enhanced Due Diligence (EDD)</h3>
            <p className="mt-2 text-slate-600">
              Comprehensive background and integrity investigations for companies or individuals before partnerships, acquisitions, or investments.
            </p>
            <ul className="mt-4 text-sm text-slate-700 list-disc pl-5 space-y-1">
              <li>Ownership & UBO mapping</li>
              <li>Cross‑border corporate analysis</li>
              <li>Sanctions / regulatory / legal exposure</li>
              <li>Adverse media, litigation & reputation</li>
            </ul>
            {/* Pricing intentionally removed */}
            <div className="mt-5 text-sm font-medium" style={{ color: navy }}></div>
          </div>

          {/* Cross-border */}
          <div className="p-6 rounded-2xl bg-white border border-slate-100 hover:shadow-xl transition relative overflow-hidden">
            <div
              className="absolute -top-10 -right-10 h-32 w-32 rounded-full opacity-20"
              style={{ background: royal }}
            />
            <span
              className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em]"
              style={{ color: royal }}
            >
              Specialist
            </span>
            <h3 className="mt-2 text-xl font-medium">
              Cross‑Border Partner Integrity (EU ↔ GCC)
            </h3>
            <p className="mt-2 text-slate-600">
              Assessment of business culture, influence networks, reputation, and alignment between European and Gulf region partners.
            </p>
            <ul className="mt-4 text-sm text-slate-700 list-disc pl-5 space-y-1">
              <li>In‑country reputation signals</li>
              <li>Informal influence ecosystems</li>
              <li>Cultural & governance compatibility</li>
              <li>Go / caution / no‑go recommendation</li>
            </ul>
            {/* Pricing intentionally removed */}
            <div className="mt-5 text-sm font-medium" style={{ color: navy }}></div>
          </div>

          {/* Rapid */}
          <div className="p-6 rounded-2xl bg-white border border-slate-100 hover:shadow-xl transition relative overflow-hidden">
            <div
              className="absolute -top-10 -right-10 h-32 w-32 rounded-full opacity-20"
              style={{ background: gold }}
            />
            <span
              className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em]"
              style={{ color: gold }}
            >
              Express
            </span>
            <h3 className="mt-2 text-xl font-medium">Rapid Red‑Flag Screening (48–72h)</h3>
            <p className="mt-2 text-slate-600">
              Fast‑turnaround intelligence scan for urgent deal or partner verification.
            </p>
            <ul className="mt-4 text-sm text-slate-700 list-disc pl-5 space-y-1">
              <li>High‑speed OSINT scan</li>
              <li>PEP / sanctions / adverse media checks</li>
              <li>Key concern indicators</li>
            </ul>
            {/* Pricing intentionally removed */}
            <div className="mt-5 text-sm font-medium" style={{ color: navy }}></div>
          </div>
        </div>

        {/* Signature Offer Banner */}
        <div className="mt-12 relative overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
          <div
            className="absolute inset-0 -z-10"
            style={{ background: `linear-gradient(120deg, ${royal}10, ${plum}12, ${teal}10)` }}
          />
          <div className="p-8 md:p-10 grid md:grid-cols-3 gap-8 items-center">
            <div className="md:col-span-2">
              <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-slate-700">
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: gold }} />
                Signature
              </div>
              <h3 className="mt-2 text-2xl md:text-3xl font-serif">
                Strategic Integrity Advisory (Private Engagement)
              </h3>
              <p className="mt-2 text-slate-700 max-w-3xl">
                High‑touch advisory for founders and executives managing sensitive partnerships, identity transitions, or leadership visibility. Intelligence meets ethics; analysis meets discernment.
              </p>
            </div>
            <div className="text-right">
              {/* Pricing intentionally removed */}
              <div className="text-sm font-medium" style={{ color: navy }}></div>
              <a
                href="#contact"
                className="mt-3 inline-flex items-center rounded-xl px-4 py-2 text-sm text-white transition shadow"
                style={{ background: navy }}
              >
                Request Intro Call
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Approach / Process ===== */}
      <section
        id="approach"
        className="border-y border-slate-100"
        style={{ background: `linear-gradient(180deg, #ffffff 0%, #f5f7fb 100%)` }}
      >
        <div className="max-w-7xl mx-auto px-6 py-20">
          <h2 className="text-3xl md:text-4xl font-serif">How We Work</h2>
          <div className="mt-10 grid md:grid-cols-4 gap-6">
            {[
              { t: "Scope & Brief", d: "Define the decision, risk appetite, and jurisdictions.", c: teal },
              { t: "Research & Analysis", d: "Registry, litigation, media, network & behavioral mapping.", c: royal },
              { t: "Synthesis", d: "Red flags, context, probabilities, strategic options.", c: gold },
              { t: "Decision Support", d: "Clear recommendation and executive briefing.", c: plum },
            ].map((step, i) => (
              <div key={i} className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm">
                <div className="h-10 w-10 rounded-full mb-3" style={{ background: step.c }} />
                <div className="font-medium">{step.t}</div>
                <p className="text-slate-600 mt-1 text-sm">{step.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Case Studies ===== */}
      <section id="cases" className="max-w-7xl mx-auto px-6 py-20">
        <div className="md:flex items-end justify-between gap-6">
          <h2 className="text-3xl md:text-4xl font-serif">Selective Case Studies</h2>
          <p className="text-slate-600 md:max-w-xl">Discreetly summarized to protect client privacy.</p>
        </div>
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {[
            {
              h: "Prevented high‑profile reputational exposure",
              c: "EDD on EU tech target surfaced undisclosed litigation and political exposure; client avoided 7‑figure loss.",
              tag: "EDD",
            },
            {
              h: "De‑risked GCC partnership entry",
              c: "Cross‑border partner integrity analysis mapped influence networks; renegotiated terms with governance safeguards.",
              tag: "Cross‑Border",
            },
            {
              h: "Crisis contained in 48 hours",
              c: "Rapid screen identified sanction‑adjacent risk; halted supplier onboarding and sourced compliant alternative.",
              tag: "Rapid",
            },
          ].map((cs, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl border bg-white hover:shadow-xl transition"
              style={{ borderColor: i === 0 ? teal : i === 1 ? royal : gold }}
            >
              <div
                className="text-[10px] uppercase tracking-[0.25em]"
                style={{ color: i === 0 ? teal : i === 1 ? royal : gold }}
              >
                {cs.tag}
              </div>
              <div className="mt-2 font-medium text-lg">{cs.h}</div>
              <p className="mt-2 text-slate-600 text-sm">{cs.c}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== About ===== */}
      <section id="about" className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-5 gap-10 items-start">
          <div className="md:col-span-3">
            <h2 className="text-3xl md:text-4xl font-serif">About Laura</h2>
            <p className="mt-6 text-slate-700 leading-relaxed">
              Founder of The Integrity Lab — Due Diligence & Integrity Advisor. Over a decade supporting leading financial institutions, investment banks, and consultancies across Europe with enhanced due diligence, reputational risk assessments, and OSINT‑based investigations. One principle has remained constant: decisions built on incomplete truth always carry hidden cost.
              <br />
              <br />
              With over 11 years of experience and a foundational education at a Police Academy, complemented by ongoing advanced training alongside elite military professionals, I bring both analytical discipline and strategic clarity to every engagement.
            </p>
            <p className="mt-4 text-slate-700">
              My work bridges analytical precision with a deep understanding of human behavior, reputation, and context. Integrity is not only ethical — it is strategic advantage.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4">
              {["EDD", "Integrity Risk", "EU ↔ GCC", "Behavioral Intel"].map((k, i) => (
                <div
                  key={i}
                  className="rounded-xl px-4 py-2 text-sm text-white"
                  style={{ background: [royal, teal, navy, plum][i] }}
                >
                  {k}
                </div>
              ))}
            </div>
          </div>
          <div className="md:col-span-2">
            <div
              className="aspect-[3/4] rounded-2xl shadow-xl ring-1 ring-black/5 relative overflow-hidden"
              style={{ background: `linear-gradient(145deg, ${navy} 0%, #183050 50%, ${royal} 100%)` }}
            >
              <div className="absolute bottom-4 left-4 text-white/90 text-sm">
                Discretion guaranteed.
              </div>
              <div
                className="absolute top-4 right-4 h-16 w-16 rounded-full opacity-30"
                style={{ background: gold }}
              />
            </div>
            <div className="mt-4 text-sm text-slate-600">Engagements limited per quarter.</div>
          </div>
        </div>
      </section>

      {/* ===== Contact ===== */}
      <section id="contact" className="relative">
        <div
          className="absolute inset-0 -z-10"
          style={{ background: `linear-gradient(180deg, #f6f9ff 0%, #ffffff 100%)` }}
        />
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid md:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif">Request a Confidential Intro Call</h2>
              <p className="mt-4 text-slate-700">
                Share brief context. We will confirm fit, scope, and timeline. For sensitive matters, a secure channel can be arranged.
              </p>
              <form className="mt-8 grid grid-cols-1 gap-4">
                <input
                  className="w-full rounded-xl border px-4 py-3 focus:outline-none focus:ring-2"
                  style={{ borderColor: "#e7eaf3" }}
                  placeholder="Full name"
                />
                <input
                  type="email"
                  className="w-full rounded-xl border px-4 py-3 focus:outline-none focus:ring-2"
                  style={{ borderColor: "#e7eaf3" }}
                  placeholder="Email"
                />
                <input
                  className="w-full rounded-xl border px-4 py-3 focus:outline-none focus:ring-2"
                  style={{ borderColor: "#e7eaf3" }}
                  placeholder="Organization (optional)"
                />
                <textarea
                  rows={5}
                  className="w-full rounded-xl border px-4 py-3 focus:outline-none focus:ring-2"
                  style={{ borderColor: "#e7eaf3" }}
                  placeholder="What decision are you preparing for?"
                />
                <button
                  type="button"
                  className="mt-2 inline-flex items-center rounded-xl px-5 py-3 text-sm text-white transition shadow-lg"
                  style={{ background: navy }}
                >
                  Submit Inquiry
                </button>
              </form>
            </div>
            <div className="p-6 rounded-2xl border bg-white shadow-sm" style={{ borderColor: "#e7eaf3" }}>
              <h3 className="text-xl font-medium">Engagement Principles</h3>
              <ul className="mt-4 text-slate-700 list-disc pl-5 space-y-2">
                <li>Strict confidentiality & discretion</li>
                <li>Clear scope, timeline, and outcomes</li>
                <li>Limited active engagements per quarter</li>
                <li>Ethical, lawful intelligence methods only</li>
              </ul>
              <div className="mt-6 text-sm text-slate-600">
                For urgent matters, please specify your deadline in the message.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer>
        <div className="pt-10" style={{ background: navy }}>
          <div className="max-w-7xl mx-auto px-6 pb-10 grid md:grid-cols-4 gap-6 text-sm text-slate-200">
            <div className="md:col-span-2">
              <div className="font-serif text-lg text-white">The Integrity Lab</div>
              <p className="mt-2">Clarity for high‑stakes decisions.</p>
              <div className="mt-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium bg-white/10 ring-1 ring-white/20">
                <span className="h-2 w-2 rounded-full" style={{ background: gold }} />
                EU ↔ GCC Expertise
              </div>
            </div>
            <div>
              <div className="font-medium text-white">Navigation</div>
              <ul className="mt-2 space-y-1">
                <li>
                  <a href="#services" className="hover:opacity-80">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#approach" className="hover:opacity-80">
                    Approach
                  </a>
                </li>
                <li>
                  <a href="#cases" className="hover:opacity-80">
                    Case Studies
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:opacity-80">
                    About
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:opacity-80">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <div className="font-medium text-white">Contact</div>
              <p className="mt-2">EU ↔ GCC</p>
              <p>contact@integritylab.studio</p>
              <p className="mt-4">© {new Date().getFullYear()} The Integrity Lab by Laura Matei</p>
            </div>
          </div>
          <div className="h-1 w-full" style={{ background: gold }} />
        </div>
      </footer>
    </div>
  );
}
