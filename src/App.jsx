import { useEffect, useMemo, useRef, useState } from "react";

export default function App() {
  const CONFIG = useMemo(() => ({
    brand: "Mammo",
    contactEmail: "aytuganturg@gmail.com", // поменяй
    demoEmbedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // поменяй или убери кнопку
    collaborationLine:
      "In collaboration with specialists from the Hospital of the Medical Center of the Office of the President of the Republic of Kazakhstan.",
  }), []);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);
  const [joinDraft, setJoinDraft] = useState(null);

  const closeBtnRef = useRef(null);
  const menuBtnRef = useRef(null);

  const closeMobile = () => setMobileOpen(false);
  const openDemo = () => setDemoOpen(true);
  const closeDemo = () => setDemoOpen(false);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setDemoOpen(false);
        setMobileOpen(false);
        menuBtnRef.current?.focus?.();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const shouldLock = demoOpen || mobileOpen;
    const prev = document.body.style.overflow;
    if (shouldLock) document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [demoOpen, mobileOpen]);

  useEffect(() => {
    if (demoOpen) setTimeout(() => closeBtnRef.current?.focus(), 0);
  }, [demoOpen]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 881px)");
    const onChange = () => { if (mq.matches) setMobileOpen(false); };
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  const onJoinSubmit = async (e) => {
    e.preventDefault();

    if (!e.currentTarget.checkValidity()) {
      e.currentTarget.reportValidity();
      return;
    }

    const fd = new FormData(e.currentTarget);
    const name = (fd.get("name") || "").toString().trim();
    const email = (fd.get("email") || "").toString().trim();
    const role = (fd.get("role") || "").toString().trim();
    const message = (fd.get("message") || "").toString().trim();

    const subjectText = `[Mammo Test Team] Access request — ${role || "Tester"}`;
    const bodyText =
      `Name: ${name || "-"}\n` +
      `Email: ${email}\n` +
      `Role: ${role || "-"}\n\n` +
      `Message:\n${message || "-"}`;

    const subject = encodeURIComponent(subjectText);
    const body = encodeURIComponent(bodyText);

    const mailtoUrl = `mailto:${CONFIG.contactEmail}?subject=${subject}&body=${body}`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      CONFIG.contactEmail
    )}&su=${subject}&body=${body}`;

    setJoinDraft({ mailtoUrl, gmailUrl, bodyText });

    // пробуем открыть автоматически (если заблокируется — юзер нажмёт кнопки ниже)
    const opened = window.open(mailtoUrl, "_blank", "noopener,noreferrer");
    if (!opened) {
      // popup blocker, ничего страшного — ниже есть кнопки
    }
  };


  const NavLink = ({ href, children }) => (
    <a href={href} onClick={() => setMobileOpen(false)}>{children}</a>
  );

  return (
    <>
      <header className="nav">
        <div className="container nav__inner">
          <a className="brand" href="#top" onClick={closeMobile}>
            <span className="brand__mark" aria-hidden="true" />
            <span>{CONFIG.brand}</span>
          </a>

          <nav className="nav__links" aria-label="Primary">
            <a href="#what">What it is</a>
            <a href="#status">Testing</a>
            <a href="#how">How it works</a>
            <a href="#collab">Collaboration</a>
            <a href="#faq">FAQ</a>
            <a className="btn btn--ghost" href="#join">Join test</a>
          </nav>

          <button
            ref={menuBtnRef}
            className="nav__menu"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(v => !v)}
          >
            <span></span><span></span><span></span>
          </button>
        </div>

        {mobileOpen && (
          <div className="navBackdrop" onClick={() => setMobileOpen(false)} aria-hidden="true" />
        )}

        <div className={`nav__mobile ${mobileOpen ? "isOpen" : ""}`} aria-hidden={!mobileOpen}>
          <div className="container">
            <NavLink href="#what">What it is</NavLink>
            <NavLink href="#status">Testing</NavLink>
            <NavLink href="#how">How it works</NavLink>
            <NavLink href="#collab">Collaboration</NavLink>
            <NavLink href="#faq">FAQ</NavLink>
            <a className="btn btn--primary wfull" href="#join" onClick={closeMobile}>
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

              <h1 className="h1">Mammo helps women learn a breast self-exam routine and stay consistent.</h1>

              <p className="lead">
                A prevention-focused app with step-by-step educational guidance and monthly reminders.
                Mammo is educational and not a diagnostic tool.
              </p>

              <div className="ctaRow">
                <a className="btn btn--primary" href="#join">Join the Test Team</a>
                <button className="btn btn--secondary" type="button" onClick={openDemo}>
                  Watch demo
                </button>
                <a className="btn btn--ghost" href="#status">Current status</a>
              </div>

              <div className="note">
                <b>Important:</b> Mammo does not diagnose.
                If you notice changes or feel worried, contact a healthcare professional.
              </div>

              <div className="statsRow">
                <div className="statMini"><b>Testing</b><span>early access + feedback</span></div>
                <div className="statMini"><b>Upcoming</b><span>store release in progress</span></div>
                <div className="statMini"><b>Clinical input</b><span>responsible content</span></div>
              </div>
            </div>

            {/* right card */}
            <div className="deviceWrap" aria-hidden="true">
              <div className="device">
                <div className="device__top"></div>
                <div className="device__screen">
                  <div className="mock">
                    <div className="mock__title">Current status</div>

                    <div className="mockCard">
                      <div className="mockRow">
                        <span className="badge">Testing</span>
                        <span className="muted">Join our test team to try early versions</span>
                      </div>

                      <div className="factsList">
                        <div className="factItem">
                          <span className="factDot" aria-hidden="true" />
                          <div>
                            <b>Currently in testing</b>
                            <div className="small">Collecting feedback to improve clarity and UX</div>
                          </div>
                        </div>

                        <div className="factItem">
                          <span className="factDot" aria-hidden="true" />
                          <div>
                            <b>App Store / Google Play release is upcoming</b>
                            <div className="small">Publication process is in progress</div>
                          </div>
                        </div>

                        <div className="factItem factItem--trust">
                          <span className="factDot factDot--trust" aria-hidden="true" />
                          <div>
                            <b>Clinical collaboration</b>
                            <div className="small">{CONFIG.collaborationLine}</div>
                          </div>
                        </div>
                      </div>

                      <div className="chips" style={{ marginTop: 12 }}>
                        <div className="chip">Education-first</div>
                        <div className="chip">Not diagnostic</div>
                        <div className="chip">Privacy-aware</div>
                      </div>
                    </div>

                    <div className="mockImage">add screenshots here later (optional)</div>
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
              Mammo is a prevention-focused mobile app that teaches a clear self-exam routine and supports monthly consistency with reminders.
              It’s educational only and encourages professional checkups when needed.
            </p>

            <div className="cards">
              <article className="card">
                <h3 className="h3">Who it’s for</h3>
                <p className="muted">Women who want a simple routine and clear guidance to build a habit over time.</p>
              </article>

              <article className="card">
                <h3 className="h3">Why it’s useful</h3>
                <p className="muted">A repeatable routine improves awareness and helps people take responsible next steps.</p>
              </article>

              <article className="card">
                <h3 className="h3">Responsible positioning</h3>
                <p className="muted">Mammo does not diagnose. It supports education and encourages clinical consultation when needed.</p>
              </article>
            </div>
          </div>
        </section>

        {/* STATUS */}
        <section className="section section--alt" id="status">
          <div className="container">
            <div className="banner">
              <div>
                <h2 className="h2">Currently in testing</h2>
                <p className="muted maxw">
                  Join our test team to try early versions and give feedback.
                  App Store / Google Play release is upcoming.
                </p>

                <div className="softFacts">
                  <div className="softFact">
                    <b>What we’re doing now</b>
                    <div className="small">Testing, polishing content, improving UX, and preparing for store release.</div>
                  </div>
                  <div className="softFact">
                    <b>What testers get</b>
                    <div className="small">Early builds + a simple feedback channel.</div>
                  </div>
                </div>

                <div className="bannerCta">
                  <a className="btn btn--primary" href="#join">Join the Test Team</a>
                  <a className="btn btn--ghost" href="#faq">Read FAQs</a>
                </div>
              </div>

              <div className="bannerRight" aria-hidden="true">
                <div className="kpi">
                  <div className="kpiItem"><b>Testing</b><span>feedback loop</span></div>
                  <div className="kpiItem"><b>Content</b><span>clear routine</span></div>
                  <div className="kpiItem"><b>Next</b><span>store release</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* HOW */}
        <section className="section" id="how">
          <div className="container">
            <h2 className="h2">How it works</h2>

            <div className="steps">
              <div className="step">
                <div className="stepNum">1</div>
                <div className="stepBody">
                  <h3 className="h3">Step-by-step education</h3>
                  <p className="muted">Simple guidance that helps users learn the routine without overwhelming detail.</p>
                </div>
              </div>

              <div className="step">
                <div className="stepNum">2</div>
                <div className="stepBody">
                  <h3 className="h3">Monthly reminders</h3>
                  <p className="muted">Support consistency with a repeatable schedule and a calendar.</p>
                </div>
              </div>

              <div className="step">
                <div className="stepNum">3</div>
                <div className="stepBody">
                  <h3 className="h3">When to see a doctor</h3>
                  <p className="muted">Educational hints and responsible next steps if something feels unusual.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* COLLAB */}
        <section className="section section--alt" id="collab">
          <div className="container">
            <h2 className="h2">Collaboration</h2>
            <p className="muted maxw">
              Mammo is being shaped with clinical input to keep educational guidance responsible and prevention-focused.
            </p>

            <div className="trustBlock">
              <div className="trustBadge">Clinical input</div>
              <div className="trustText">
                <b>{CONFIG.collaborationLine}</b>
                <div className="small" style={{ marginTop: 8 }}>
                  Collaboration supports content quality and responsible wording.
                  Mammo is educational and does not replace medical consultation.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section" id="faq">
          <div className="container">
            <h2 className="h2">FAQ</h2>

            <div className="faq">
              <details>
                <summary>Is Mammo a diagnostic app?</summary>
                <p>Mammo is educational and helps users learn a routine. It does not diagnose conditions.</p>
              </details>

              <details>
                <summary>When will it be in the App Store / Google Play?</summary>
                <p>We’re currently in testing. Public release is upcoming — join the test team for early access.</p>
              </details>

              <details>
                <summary>How can I help?</summary>
                <p>Join the test team, try early builds, and share quick feedback about clarity and usability.</p>
              </details>
            </div>
          </div>
        </section>

        {/* JOIN */}
        <section className="section section--alt" id="join">
          <div className="container joinGrid">
            <div>
              <h2 className="h2">Join the Test Team</h2>
              <p className="muted maxw">
                Get early access, try new builds, and help us improve Mammo before store release.
                Short feedback is enough.
              </p>

              <ul className="bullets">
                <li>Early access to builds</li>
                <li>Direct feedback channel</li>
                <li>Help shape a prevention-focused product</li>
              </ul>

              <p className="small" style={{ marginTop: 12 }}>
                Prefer email{" "}
                <a href={`mailto:${CONFIG.contactEmail}`} style={{ textDecoration: "underline" }}>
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

              <div className="formHint small">opens your email client (no backend)</div>
              {joinDraft && (
                <div className="joinResult" role="status" aria-live="polite">
                  <div className="small">
                    If your email app didn’t open, use one of these:
                  </div>

                  <div className="joinActions">
                    <a className="btn btn--secondary" href={joinDraft.mailtoUrl} target="_blank" rel="noreferrer">
                      Open email
                    </a>

                    <a className="btn btn--secondary" href={joinDraft.gmailUrl} target="_blank" rel="noreferrer">
                      Open Gmail
                    </a>

                    <button
                      className="btn btn--ghost"
                      type="button"
                      onClick={async () => {
                        try {
                          await navigator.clipboard.writeText(joinDraft.bodyText);
                        } catch {
                          // fallback если clipboard запрещен
                          const ta = document.createElement("textarea");
                          ta.value = joinDraft.bodyText;
                          document.body.appendChild(ta);
                          ta.select();
                          document.execCommand("copy");
                          document.body.removeChild(ta);
                        }
                      }}
                    >
                      Copy message
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="footer">
          <div className="container footerGrid">
            <div>
              <div className="brand" style={{ marginBottom: 10 }}>
                <span className="brand__mark" aria-hidden="true" />
                <span>{CONFIG.brand}</span>
              </div>
              <p className="muted maxw">
                Educational prevention-awareness product in testing. Not a diagnostic tool.
              </p>
            </div>

            <div className="footerLinks">
              <a href="#status">Testing</a>
              <a href="#collab">Collaboration</a>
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
      <div className={`modal ${demoOpen ? "isOpen" : ""}`} aria-hidden={!demoOpen} role="dialog" aria-modal="true">
        <div className="backdrop" onClick={closeDemo} aria-hidden="true" />
        <div className="modalPanel" role="document" aria-label="Demo video">
          <div className="modalTop">
            <b>Mammo demo</b>
            <button ref={closeBtnRef} className="closeBtn" onClick={closeDemo} aria-label="Close">✕</button>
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
              change <code>demoEmbedUrl</code> in <code>App.jsx</code> (or remove demo button if you don’t have a video)
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
