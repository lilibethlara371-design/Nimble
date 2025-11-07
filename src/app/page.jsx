import Link from "next/link";

function Icon({ name, className = "w-6 h-6" }) {
  const common = "stroke-current";
  switch (name) {
    case "lightning":
      return (
        <svg className={`${className} ${common}`} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" strokeWidth="1.5"/>
        </svg>
      );
    case "blocks":
      return (
        <svg className={`${className} ${common}`} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <rect x="3" y="3" width="8" height="8" rx="2" strokeWidth="1.5"/>
          <rect x="13" y="3" width="8" height="8" rx="2" strokeWidth="1.5"/>
          <rect x="8" y="13" width="8" height="8" rx="2" strokeWidth="1.5"/>
        </svg>
      );
    case "shield":
      return (
        <svg className={`${className} ${common}`} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <path d="M12 3l8 3v6c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V6l8-3z" strokeWidth="1.5"/>
          <path d="M9 12l2 2 4-4" strokeWidth="1.5"/>
        </svg>
      );
    case "sparkles":
      return (
        <svg className={`${className} ${common}`} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <path d="M12 3l2 4 4 2-4 2-2 4-2-4-4-2 4-2 2-4zM18 15l1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2z" strokeWidth="1.5"/>
        </svg>
      );
    default:
      return null;
  }
}

export default function Home() {
  return (
    <main className="min-h-dvh">

      <header className="sticky top-0 z-10 backdrop-blur supports-[backdrop-filter]:bg-background/70">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          <Link href="#" className="flex items-center gap-2 font-semibold">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-foreground text-background">N</span>
            <span>Nimble</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm">
            <a href="#features" className="opacity-80 hover:opacity-100 transition">Features</a>
            <a href="#how" className="opacity-80 hover:opacity-100 transition">How it works</a>
            <a href="#contact" className="opacity-80 hover:opacity-100 transition">Contact</a>
          </nav>
          <div className="flex items-center gap-3">
            <a href="#contact" className="hidden sm:inline-block px-4 py-2 rounded-md border border-foreground/20 hover:border-foreground/40 transition">Talk to us</a>
            <a href="#cta" className="inline-block px-4 py-2 rounded-md bg-foreground text-background hover:opacity-90 transition">Get started</a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent to-foreground/5 dark:to-foreground/10" />
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="max-w-3xl">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-foreground/20 px-3 py-1 text-xs/5 opacity-80">
              <Icon name="sparkles" className="w-4 h-4" />
              Ship faster with Nimble
            </p>
            <h1 className="text-4xl/tight md:text-6xl/tight font-semibold tracking-tight">
              Build faster. Launch sooner. Impress users.
            </h1>
            <p className="mt-4 md:mt-6 text-base md:text-lg opacity-80 max-w-2xl">
              Nimble gives you the tools and patterns to deliver delightful web apps in record time — without sacrificing quality or flexibility.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a href="#cta" className="inline-flex items-center justify-center rounded-md bg-foreground text-background px-5 py-3 font-medium hover:opacity-90 transition">Start free</a>
              <a href="#features" className="inline-flex items-center justify-center rounded-md border border-foreground/20 px-5 py-3 font-medium hover:border-foreground/40 transition">See features</a>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="max-w-2xl">
          <h2 className="text-2xl md:text-4xl font-semibold tracking-tight">Everything you need to move fast</h2>
          <p className="mt-3 opacity-80">Opinionated defaults and modern tooling so you can focus on your product.</p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: "lightning",
              title: "Blazing speed",
              body: "Optimized for performance so your users never wait.",
            },
            {
              icon: "blocks",
              title: "Composable pieces",
              body: "Reusable building blocks that fit your workflow.",
            },
            {
              icon: "shield",
              title: "Built-in best practices",
              body: "Accessibility, SEO, and security without extra work.",
            },
          ].map((f) => (
            <div key={f.title} className="rounded-xl border border-foreground/15 p-6 transition hover:border-foreground/30">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-foreground/10">
                <Icon name={f.icon} className="w-5 h-5" />
              </div>
              <h3 className="mt-4 font-medium text-lg">{f.title}</h3>
              <p className="mt-1 opacity-80 text-sm">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-2xl md:text-4xl font-semibold tracking-tight">From idea to launch in days</h2>
            <p className="mt-3 opacity-80">Nimble streamlines your stack so you can prototype, validate, and ship with confidence.</p>
            <ul className="mt-6 space-y-4">
              {[
                { title: "Scaffold", body: "Start with sensible defaults and a clean structure." },
                { title: "Customize", body: "Tweak styles and components to match your brand." },
                { title: "Ship", body: "Deploy with performance and accessibility baked in." },
              ].map((s, i) => (
                <li key={s.title} className="flex gap-3">
                  <span className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-foreground text-background text-xs font-semibold">{i + 1}</span>
                  <div>
                    <p className="font-medium">{s.title}</p>
                    <p className="opacity-80 text-sm">{s.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-foreground/15 p-6">
            <pre className="overflow-auto rounded-lg bg-foreground/10 p-4 text-sm">
{`// Example: a simple CTA button
export function Button({ children }) {
  return (
    <button className="px-4 py-2 rounded-md bg-foreground text-background hover:opacity-90">{children}</button>
  );
}`}
            </pre>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="max-w-2xl">
          <h2 className="text-2xl md:text-4xl font-semibold tracking-tight">Loved by builders</h2>
          <p className="mt-3 opacity-80">Hear from teams shipping faster with Nimble.</p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {[
            {
              quote:
                "Nimble cut our time-to-market in half while improving quality.",
              name: "Alex M.",
              role: "Product Engineer",
            },
            {
              quote: "We shipped a polished MVP in days, not weeks.",
              name: "Rina K.",
              role: "Founder",
            },
          ].map((t) => (
            <figure key={t.name} className="rounded-xl border border-foreground/15 p-6">
              <blockquote className="text-base md:text-lg">“{t.quote}”</blockquote>
              <figcaption className="mt-3 text-sm opacity-80">— {t.name}, {t.role}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="rounded-2xl border border-foreground/15 p-8 md:p-12 text-center">
          <h2 className="text-2xl md:text-4xl font-semibold tracking-tight">Ready to move faster?</h2>
          <p className="mt-3 opacity-80">Start free, no credit card required.</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <a href="#contact" className="inline-flex items-center justify-center rounded-md border border-foreground/20 px-5 py-3 font-medium hover:border-foreground/40 transition">Contact sales</a>
            <a href="#" className="inline-flex items-center justify-center rounded-md bg-foreground text-background px-5 py-3 font-medium hover:opacity-90 transition">Create account</a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="border-t border-foreground/10">
        <div className="mx-auto max-w-7xl px-6 py-10 flex flex-col sm:flex-row gap-4 items-center justify-between text-sm">
          <p className="opacity-70">© {new Date().getFullYear()} Nimble. All rights reserved.</p>
          <div className="flex items-center gap-5 opacity-80">
            <a href="#" className="hover:opacity-100">Privacy</a>
            <a href="#" className="hover:opacity-100">Terms</a>
            <a href="mailto:hello@example.com" className="hover:opacity-100">hello@example.com</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
