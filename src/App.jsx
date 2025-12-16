import { useEffect, useMemo, useState } from "react";

export default function App() {
  // быстрые настройки под себя
  const CONFIG = useMemo(() => ({
    brand: "Mammo",
    contactEmail: "hello@mammo.app", // поменяй на свой реальный
    demoEmbedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // поменяй на демо
    partnershipLine:
      "In collaboration with specialists from the Hospital of the Medical Center of the Office of the President of the Republic of Kazakhstan.",
  }), []);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setDemoOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const closeDemo = () => setDemoOpen(false);

  const onJoinSubmit = (e) => {
    e.preventDefault();

    const fd = new FormData(e.currentTarget);
    const name = (fd.get("name") || "").toString().trim();
    const email = (fd.get("email") || "").toString().trim();
    const role = (fd.get("role") || "").toString().trim();
    const message = (fd.get("message") || "").toString().trim();

    const subject = encodeURIComponent(`[Mammo Test Team] Access request — ${role || "Tester"}`);
    const body = encodeURIComponent(
      `Name: ${name || "-"}\nEmail: ${email}\nRole: ${role || "-"}\n\nMessage:\n${message || "-"}`
    );

    // без бэка: открывает mailto и заявка улетает на почту
    window.location.href = `mailto:${CONFIG.contactEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <header className="nav">
        <div className="container nav__inner">
          <a className="brand" href="#top" onClick={() => setMobileOpen(false)}>
            <span className="brand__mark" aria-hidden="true" />
            <span>{CONFIG.brand}</span>
          </a>

          <nav className="nav__links" aria-label="Primary">
            <a href="#what">What it is</a>
            <a href="#how">How it works</a>
            <a href="#status">Status</a>
            <a href="#faq">FAQ</a>
            <a className="btn btn--ghost" href="#join">Join test</a>
          </nav>

          <button
            className="nav__menu"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(v => !v)}
          >
            <span></span><span></span><span></span>
          </button>
        </div>

        <div className={`nav__mobile ${mobileOpen ? "isOpen" : ""}`} aria-hidden={!mobileOpen}>
          <div className="container">
            <a href="#what" onClick={() => setMobileOpen(false)}>What it is</a>
            <a href="#how" onClick={() => setMobileOpen(false)}>How it works</a>
            <a href="#status" onClick={() => setMobileOpen(false)}>Status</a>
            <a href="#faq" onClick={() => setMobileOpen(false)}>FAQ</a>
            <a className="btn btn--primary wfull" href="#join" onClick={() => setMobileOpen(false)}>
              Join the Test Team
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <div className="container hero__grid">
            <div>
              <div className="pill">
                <span className="pill__dot" />
                Currently in testing · App Store / Google Play release upcoming
              </div>

              <h1 className="h1">Mammo helps women learn breast self-exams, step by step.</h1>
              <p className="lead">
                A guided palpation app designed to support early detection awareness.
                Learn a clear routine, stay consistent, and know when it’s time to see a doctor.
              </p>

              <div className="ctaRow">
                <a className="btn btn--primary" href="#join">Join the Test Team</a>
                <button className="btn btn--secondary" type="button" onClick={() => setDemoOpen(true)}>
                  Watch demo
                </button>
              </div>

              <div className="note">
                <b>Important:</b> Mammo is educational and not a diagnostic tool.
                If you notice changes or feel worried, contact a healthcare professional.
              </div>

              <div className="statsRow">
                <div className="statMini">
                  <b>7</b>
                  <span>clear guided steps</span>
                </div>
                <div className="statMini">
                  <b>Monthly</b>
                  <span>routine reminders</span>
                </div>
                <div className="statMini">
                  <b>Private</b>
                  <span>by-design approach</span>
                </div>
              </div>
            </div>

            {/* справа “макет телефона” */}
            <div className="deviceWrap" aria-hidden="true">
              <div className="device">
                <div className="device__top"></div>
                <div className="device__screen">
                  <div className="mock">
                    <div className="mock__title">Guided Self-Exam</div>

                    <div className="mockCard">
                      <div className="mockRow">
                        <span className="badge">Step 3</span>
                        <span className="muted">Check outer area in small circles</span>
                      </div>

                      <div className="progress"><span /></div>

                      <div className="chips">
                        <div className="chip">Monthly reminder</div>
                        <div className="chip">Checklist</div>
                        <div className="chip">Learn &amp; prevent</div>
                      </div>
                    </div>

                    <div className="mockImage">
                      add screenshots later (optional)
                    </div>
                  </div>
                </div>
              </div>

              <div className="glow glow--a"></div>
              <div className="glow glow--b"></div>
            </div>
          </div>
        </section>

        {/* WHAT */}
        <section className="section" id="what">
          <div className="container">
            <h2 className="h2">What Mammo is</h2>
            <p className="muted maxw">
              Mammo is a guided breast self-exam app that teaches palpation with clear, step-by-step instructions.
              It’s built for education and prevention awareness — not for diagnosis — and encourages professional checkups.
            </p>

            <div className="cards">
              <article className="card">
                <h3 className="h3">Guided learning</h3>
                <p className="muted">A simple routine with visual support and progress tracking so users can learn confidently.</p>
              </article>

              <article className="card">
                <h3 className="h3">Prevention mindset</h3>
                <p className="muted">Focus on awareness and habits — build consistency over time, without panic.</p>
              </article>

              <article className="card">
                <h3 className="h3">Not a medical device</h3>
                <p className="muted">Mammo does not diagnose. It supports understanding and encourages visiting a clinician when needed.</p>
              </article>
            </div>
          </div>
        </section>

        {/* HOW */}
        <section className="section section--alt" id="how">
          <div className="container">
            <h2 className="h2">How it works</h2>

            <div className="steps">
              <div className="step">
                <div className="stepNum">1</div>
                <div className="stepBody">
                  <h3 className="h3">Guided self-exam flow</h3>
                  <p className="muted">Clear steps that teach what to do, where to check, and how to follow a consistent pattern.</p>
                </div>
              </div>

              <div className="step">
                <div className="stepNum">2</div>
                <div className="stepBody">
                  <h3 className="h3">Reminders & monthly routine support</h3>
                  <p className="muted">Schedule monthly nudges and keep the habit simple — the app helps you stay consistent.</p>
                </div>
              </div>

              <div className="step">
                <div className="stepNum">3</div>
                <div className="stepBody">
                  <h3 className="h3">Symptoms checklist + “when to see a doctor”</h3>
                  <p className="muted">Educational checklist and guidance for responsible next steps.</p>
                </div>
              </div>

              <div className="step">
                <div className="stepNum">4</div>
                <div className="stepBody">
                  <h3 className="h3">Simple explanations</h3>
                  <p className="muted">Short, human explanations — clarity first, no heavy jargon.</p>
                </div>
              </div>

              <div className="step">
                <div className="stepNum">5</div>
                <div className="stepBody">
                  <h3 className="h3">Private-by-design approach</h3>
                  <p className="muted">Built to keep the routine personal and lightweight.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STATUS */}
        <section className="section" id="status">
          <div className="container">
            <div className="banner">
              <div>
                <h2 className="h2">Currently in testing</h2>
                <p className="muted maxw">
                  Join our test team to try early versions and give feedback.
                  App Store / Google Play release is upcoming.
                </p>
                <p className="muted maxw">{CONFIG.partnershipLine}</p>

                <div className="bannerCta">
                  <a className="btn btn--primary" href="#join">Join the Test Team</a>
                  <a className="btn btn--ghost" href="#faq">Read FAQs</a>
                </div>
              </div>

              <div className="bannerRight" aria-hidden="true">
                <div className="kpi">
                  <div className="kpiItem">
                    <b>Pilot</b><span>testing phase</span>
                  </div>
                  <div className="kpiItem">
                    <b>Education</b><span>first approach</span>
                  </div>
                  <div className="kpiItem">
                    <b>Routine</b><span>monthly reminders</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section section--alt" id="faq">
          <div className="container">
            <h2 className="h2">FAQ</h2>

            <div className="faq">
              <details>
                <summary>Is Mammo a diagnostic app?</summary>
                <p>Mammo is educational and helps users learn a self-exam routine. It does not diagnose conditions.</p>
              </details>

              <details>
                <summary>What should I do if I notice a change?</summary>
                <p>Contact a healthcare professional for proper evaluation. Mammo encourages professional checkups when needed.</p>
              </details>

              <details>
                <summary>When will it be in the App Store / Google Play?</summary>
                <p>We’re currently in testing. Public release is upcoming — join the test team to get early access.</p>
              </details>
            </div>
          </div>
        </section>

        {/* JOIN */}
        <section className="section" id="join">
          <div className="container joinGrid">
            <div>
              <h2 className="h2">Join the Test Team</h2>
              <p className="muted maxw">
                Get early access, try new builds, and help us improve the guided routine.
                We only need lightweight feedback — what’s clear, what’s confusing, and what you’d change.
              </p>

              <ul className="bullets">
                <li>Early access to builds</li>
                <li>Direct feedback channel</li>
                <li>Help shape a prevention-focused product</li>
              </ul>

              <p className="small" style={{marginTop: 12}}>
                Prefer email{" "}
                <a href={`mailto:${CONFIG.contactEmail}`} style={{textDecoration:"underline"}}>
                  {CONFIG.contactEmail}
                </a>
              </p>
            </div>

            <form className="form" onSubmit={onJoinSubmit}>
              <label className="field">
                <span>Name</span>
                <input name="name" placeholder="Your name" autoComplete="name" />
              </label>

              <label className="field">
                <span>Email</span>
                <input name="email" type="email" required placeholder="you@example.com" autoComplete="email" />
              </label>

              <label className="field">
                <span>I’m joining as</span>
                <select name="role" defaultValue="Tester">
                  <option>Tester</option>
                  <option>Clinician / Specialist</option>
                  <option>Research / Partner</option>
                  <option>Other</option>
                </select>
              </label>

              <label className="field">
                <span>Message (optional)</span>
                <textarea name="message" rows="4" placeholder="Anything we should know?"></textarea>
              </label>

              <button className="btn btn--primary wfull" type="submit">
                Request access
              </button>

              <div className="formHint small">
                this opens your email client no backend needed
              </div>
            </form>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="footer">
          <div className="container footerGrid">
            <div>
              <div className="brand" style={{marginBottom:10}}>
                <span className="brand__mark" aria-hidden="true" />
                <span>{CONFIG.brand}</span>
              </div>
              <p className="muted maxw">
                Educational guidance for breast self-exam routines. Not a diagnostic tool.
              </p>
            </div>

            <div className="footerLinks">
              <a href="#what">What it is</a>
              <a href="#how">How it works</a>
              <a href="#join">Join</a>
              <a href="#top">Back to top</a>
            </div>
          </div>

          <div className="container footerBottom">
            <span>© {new Date().getFullYear()} {CONFIG.brand}</span>
            <span>·</span>
            <span>Privacy &amp; terms add links</span>
          </div>
        </footer>
      </main>

      {/* DEMO MODAL */}
      <div className={`modal ${demoOpen ? "isOpen" : ""}`} aria-hidden={!demoOpen} role="dialog">
        <div className="backdrop" onClick={closeDemo} />
        <div className="modalPanel" role="document" aria-label="Demo video">
          <div className="modalTop">
            <b>Mammo demo</b>
            <button className="closeBtn" onClick={closeDemo} aria-label="Close">✕</button>
          </div>

          <div className="videoWrap">
            {demoOpen && (
              <iframe
                title="Mammo demo video"
                src={`${CONFIG.demoEmbedUrl}?autoplay=1`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            )}
          </div>

          <div className="modalBody">
            <div className="small">
              change <code>demoEmbedUrl</code> in <code>App.jsx</code> to your real video
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
