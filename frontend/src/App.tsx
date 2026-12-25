import React from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Menu,
  PackageCheck,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";
import { carriers, Carrier, statuses, official, site } from "./data";
import { info } from "./static";
import { guides } from "./guides";
import { Tracker } from "./Tracker";
import { Analytics } from "./Analytics";
import { Page } from "./pages";
function Logo() {
  return (
    <a className="logo" href="/">
      <img src="/mark.svg" alt="" width="38" height="38" />
      Pak<b>Track</b>
    </a>
  );
}
function Directory() {
  return (
    <section id="couriers">
      <div className="row">
        <h2>Track by courier</h2>
        <a href="/compare-couriers">
          Compare couriers <ArrowRight />
        </a>
      </div>
      <div className="grid">
        {carriers.map((c) => (
          <a className="courier" key={c.id} href={c.path}>
            <img alt="" src={"/" + c.id + ".webp"} width="54" height="54" />
            {c.name}
            <ChevronRight />
          </a>
        ))}
      </div>
    </section>
  );
}
function Status() {
  return (
    <section>
      <h2>What does your tracking status mean?</h2>
      <div className="scroll">
        <table>
          <thead>
            <tr>
              <th>Status</th>
              <th>What to do</th>
              <th lang="ur" dir="rtl">
                مطلب
              </th>
            </tr>
          </thead>
          <tbody>
            {statuses.map(([s, a, u]) => (
              <tr key={s}>
                <th>{s}</th>
                <td>{a}</td>
                <td dir="rtl" lang="ur">
                  {u}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
function Compare() {
  return (
    <div className="scroll">
      <table>
        <thead>
          <tr>
            <th>Courier</th>
            <th>Service</th>
            <th>Where to start</th>
          </tr>
        </thead>
        <tbody>
          {carriers.map((c) => (
            <tr key={c.id}>
              <th>
                <a href={c.path}>{c.name}</a>
              </th>
              <td>{c.service}</td>
              <td>{c.format}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
function Guides({ id = "", all = false }) {
  const list = guides.filter((g) => all || g.id === id || (!g.id && id));
  return (
    <section>
      <div className="row">
        <h2>{all ? "All topics" : "Parcel guides"}</h2>
        {!all && (
          <a href="/blog">
            All guides <ArrowRight />
          </a>
        )}
      </div>
      <div className="links">
        {list.map((g) => (
          <a key={g.path} href={g.path}>
            {g.title} <ArrowUpRight />
          </a>
        ))}
      </div>
    </section>
  );
}
function Support({ c }: { c: Carrier }) {
  return (
    <aside>
      <h2>{c.name} helpline and support</h2>
      <p>{c.tip}</p>
      <div className="actions">
        <a href={official(c)}>
          {c.phone} <ArrowUpRight />
        </a>
        <a href={c.url}>
          Official site <ArrowUpRight />
        </a>
      </div>
      <small>
        {c.id === "tcs"
          ? "See the official TCS site for current contact options."
          : "Contact details checked 25 December 2026. Confirm current hours with the courier."}
      </small>
    </aside>
  );
}
function FAQ({ c }: { c?: Carrier }) {
  const q = [
    [
      "Where is my " + (c ? c.name + " " : "") + "tracking number?",
      c?.intro ||
        "Check your dispatch message or the barcode on your receipt. If the store sent only an order ID, request the courier name and consignment number.",
    ],
    [
      "Can I track with my phone number or CNIC?",
      "No. PakTrack needs a shipment reference. Never post your CNIC, address or banking codes in a tracking request.",
    ],
    [
      "Why is there no update?",
      c?.tip ||
        "Check the courier and number first. A newly booked parcel may be awaiting its first physical scan. If the promised date has passed, ask the sender to open a trace.",
    ],
    [
      "Can I check multiple parcels?",
      c?.id === "daewoo"
        ? "FastEx requires a separate Web Track ID for each shipment. Check one receipt at a time."
        : "Choose bulk tracking and enter up to 20 numbers from one courier. Use the single form for Daewoo FastEx.",
    ],
  ];
  return (
    <section id="faq">
      <h2>Frequently asked questions</h2>
      {q.map(([a, b]) => (
        <details key={a}>
          <summary>{a}</summary>
          <p>{b}</p>
        </details>
      ))}
    </section>
  );
}
function Safety() {
  return (
    <aside>
      <h2>
        <ShieldCheck /> Protect your parcel
      </h2>
      <p>
        Unexpected SMS asking for a redelivery fee? Check the shipment through
        the courier before paying. PakTrack never collects delivery fees.
      </p>
      <a href="/parcel-scams">
        Spot a fake parcel message <ArrowRight />
      </a>
    </aside>
  );
}
function Home() {
  return (
    <>
      <div className="hero">
        <div className="wrap">
          <div className="sky">
            <div>
              <div className="eyebrow">
                <i /> PARCEL TRACKING PAKISTAN
              </div>
              <h1>
                Track your parcel<span>.</span>
              </h1>
              <p>
                One place to check deliveries across Pakistan’s
                <br className="desktop" /> leading courier services.
              </p>
            </div>
            <img src="/journey.svg" width="600" height="410" alt="" />
          </div>
          <Tracker />
        </div>
      </div>
      <div className="wrap">
        <Directory />
        <div className="reading">
          <Guides />
          <h2>Which courier is handling my order?</h2>
          <p>
            Look for a courier name on the dispatch message. We suggest a
            service for recognizable prefixes. Numeric codes often overlap, so
            confirm the carrier before searching.
          </p>
          <Compare />
          <Safety />
          <FAQ />
        </div>
      </div>
    </>
  );
}
function Courier({ c }: { c: Carrier }) {
  return (
    <>
      <div className="intro">
        <img alt="" src={"/" + c.id + ".webp"} />
        <h1>
          {c.id === "daewoo"
            ? "Daewoo Tracking – FastEx"
            : c.name + " Tracking"}
        </h1>
      </div>
      <p>{c.intro}</p>
      <Tracker carrier={c} />
      <small>
        Independent service · <a href="/privacy-policy">Tracking privacy</a> ·{" "}
        <a href={c.url}>Check directly with {c.name}</a>
      </small>
      <div className="reading">
        <h2>Find your {c.name} number</h2>
        <p>
          Accepted format on PakTrack: {c.format}. Masked example{" "}
          <code>{c.example}</code>.
        </p>
        <p lang="ur-Latn">{c.urdu}</p>
        <Support c={c} />
        <Status />
        <h2>Delivery times and charges</h2>
        <p>
          Confirm the quoted service on the receipt. Measure transit time from
          acceptance and ask <a href={official(c)}>{c.name}</a> for the current
          route price using packed weight and destination.
        </p>
        <table>
          <tbody>
            <tr>
              <th>Before pickup</th>
              <td>Ask the sender when the parcel will be handed over.</td>
            </tr>
            <tr>
              <th>After acceptance</th>
              <td>Compare the first scan with the booked delivery window.</td>
            </tr>
            <tr>
              <th>Past the expected date</th>
              <td>
                <a href="/delayed-parcel">Request a trace</a> with the last scan
                and receipt.
              </td>
            </tr>
          </tbody>
        </table>
        <Guides id={c.id} />
        <Safety />
        <FAQ c={c} />
      </div>
      <Directory />
    </>
  );
}
function Content({ page }: { page: Page }) {
  const path = page.path;
  const c = carriers.find((x) => x.path === path);
  const g = guides.find((x) => x.path === path);
  const related = carriers.find((x) => x.id === g?.id);
  const detail = info.find((x) => x.path === path)?.detail;
  return (
    <div className="wrap content">
      <nav className="crumb">
        <a href="/">Home</a> /{" "}
        {g && (
          <>
            <a href="/blog">Guides</a> /{" "}
          </>
        )}
        {c?.name || page.title}
      </nav>
      {c ? (
        <Courier c={c} />
      ) : (
        <>
          <div className="reading">
            <h1>{page.title}</h1>
            <p>{page.summary}</p>
            {detail && <p>{detail}</p>}
            {path === "/404" && <a href="/">Open parcel tracker →</a>}
            {path === "/tracking-widget" && (
              <>
                <pre>
                  {'<iframe src="' +
                    site +
                    '/widget" title="Track a parcel" width="100%" height="560" loading="lazy"></iframe>'}
                </pre>
                <Tracker />
              </>
            )}
            {path === "/tracking-status" && <Status />}
            {path === "/compare-couriers" && <Compare />}
            {g && (
              <>
                <small>
                  PakTrack · 25 December 2026 ·{" "}
                  <a href="/editorial-policy">Editorial policy</a>
                </small>
                {related && (
                  <>
                    <h2>Check a {related.name} shipment</h2>
                    <Tracker carrier={related} />
                  </>
                )}
                <h2>{g.q1}</h2>
                <p>{g.a1}</p>
                <h2>{g.q2}</h2>
                <p>{g.a2}</p>
                {related && (
                  <>
                    <Support c={related} />
                    <a href={related.path}>
                      Full {related.name} tracking guide →
                    </a>
                  </>
                )}
                <div className="links">
                  {guides
                    .filter((x) => x.id === g.id && x !== g)
                    .map((x) => (
                      <a href={x.path} key={x.path}>
                        {x.title} →
                      </a>
                    ))}
                </div>
              </>
            )}
            {path === "/blog" && <Guides all />}
            {path === "/contact-us" &&
              carriers.map((x) => (
                <p key={x.id}>
                  {x.name} · <a href={official(x)}>{x.phone}</a>
                </p>
              ))}
          </div>
          <Directory />
        </>
      )}
    </div>
  );
}
export default function App({ page }: { page: Page }) {
  const [open, set] = React.useState(false);
  if (page.path === "/widget")
    return (
      <div className="wrap content">
        <Logo />
        <Tracker />
      </div>
    );
  return (
    <>
      <header>
        <div className="wrap">
          <Logo />
          <nav className={open ? "open" : ""}>
            <a href="/" aria-current={page.path === "/" ? "page" : undefined}>
              Home
            </a>
            <a href="/#couriers">Couriers</a>
            <a href="/blog">Guides</a>
            <a href="/about-us">About</a>
          </nav>
          <a className="support" href="/contact-us">
            <PackageCheck /> Get help
          </a>
          <button
            className="mobile"
            aria-expanded={open}
            aria-label="Menu"
            onClick={() => set(!open)}
          >
            <Menu />
          </button>
        </div>
      </header>
      <main>{page.path === "/" ? <Home /> : <Content page={page} />}</main>
      <footer>
        <div className="wrap">
          <Logo />
          <p>
            Independent parcel tracking for Pakistan. PakTrack is unaffiliated
            with the listed couriers.
          </p>
          <div>
            {info.map((x) => (
              <a key={x.path} href={x.path}>
                {x.title}
              </a>
            ))}
            <Analytics />
          </div>
        </div>
      </footer>
    </>
  );
}
