export default function Page() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold uppercase tracking-widest">
          Startup Tools
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Stress Test Your{" "}
          <span className="text-[#58a6ff]">Startup Runway</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Run Monte Carlo simulations across burn rate scenarios, hiring plans, and revenue projections. Know your runway before it&apos;s too late.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Stress Testing — $49/mo
        </a>
        <p className="mt-4 text-xs text-[#484f58]">Cancel anytime. No credit card surprises.</p>
      </section>

      {/* Feature highlights */}
      <section className="max-w-3xl mx-auto px-6 pb-16 grid sm:grid-cols-3 gap-6 text-center">
        {[
          { icon: "📊", title: "Monte Carlo Engine", desc: "10,000+ simulations per scenario in seconds" },
          { icon: "👥", title: "Hiring Plans", desc: "Model headcount growth and salary impact" },
          { icon: "📈", title: "Revenue Projections", desc: "Optimistic, base, and pessimistic curves" }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-3xl mb-3">{f.icon}</div>
            <h3 className="font-semibold text-white mb-1">{f.title}</h3>
            <p className="text-sm text-[#8b949e]">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#58a6ff] mb-2">Pro Plan</p>
          <p className="text-5xl font-extrabold text-white mb-1">$49</p>
          <p className="text-[#8b949e] text-sm mb-6">/month · billed monthly</p>
          <ul className="text-left space-y-2 mb-8 text-sm text-[#c9d1d9]">
            {[
              "Unlimited runway scenarios",
              "Monte Carlo simulation engine",
              "Hiring plan modeling",
              "Revenue projection curves",
              "PDF & CSV export",
              "Priority support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-center"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          {[
            {
              q: "What is a Monte Carlo simulation for runway?",
              a: "It runs thousands of randomized scenarios using your inputs — burn rate variance, hiring timelines, revenue growth — to show a probability distribution of when you run out of money."
            },
            {
              q: "Who is this built for?",
              a: "Startup founders, CFOs, and investors who need rigorous, data-driven runway analysis beyond a simple spreadsheet."
            },
            {
              q: "Can I cancel anytime?",
              a: "Yes. Cancel with one click from your billing portal. No lock-ins, no cancellation fees."
            }
          ].map((item) => (
            <div key={item.q} className="border-b border-[#21262d] pb-6">
              <p className="font-semibold text-white mb-2">{item.q}</p>
              <p className="text-sm text-[#8b949e]">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center pb-10 text-xs text-[#484f58]">
        &copy; {new Date().getFullYear()} Startup Runway Stress Tester. All rights reserved.
      </footer>
    </main>
  );
}
