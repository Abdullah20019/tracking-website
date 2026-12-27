import React from "react";
import { groups, additions } from "./topics";
import { guides } from "./guides";
import { carriers, Carrier, official } from "./data";
import { guideFaq } from "./guideFaq";

type Guide = (typeof guides)[number];
const byPath = new Map(guides.map((g) => [g.path.slice(1), g]));
export function Topics({ guide }: { guide?: Guide }) {
  const [term, setTerm] = React.useState("");
  const slug = guide?.path.slice(1);
  const sections = Object.entries(groups)
    .filter(([, keys]) => !slug || keys.includes(slug))
    .map(([category, keys]) => ({
      category,
      items: keys
        .filter((k) => k !== slug)
        .map((k) => byPath.get(k)!)
        .filter((g) =>
          [g.title, g.summary, g.id, g.path]
            .join(" ")
            .toLowerCase()
            .includes(term.trim().toLowerCase()),
        ),
    }))
    .filter((g) => g.items.length);
  return (
    <section>
      <h2>{guide ? "Related help" : "Find a courier guide"}</h2>
      {!guide && (
        <>
          <p>
            Start with the task you need to finish. Choose a delivery guide for
            a missing scan, a helpline for a disputed attempt or a rate guide to
            price a new shipment. If you have a shipment number,{" "}
            <a href="/">check your parcel first</a>.
          </p>
          <label className="finder">
            Search by courier, service or problem
            <input
              type="search"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              placeholder="Try UMS, COD or terminal pickup"
            />
          </label>
          {!sections.length && (
            <p role="status">
              No guide matched. Try a shorter name or{" "}
              <a href="/contact-us">find a courier contact</a>.
            </p>
          )}
        </>
      )}
      {sections.map(({ category, items }) => (
        <details open={!guide || undefined} key={category}>
          <summary>
            {category} ({items.length})
          </summary>
          <div className="links">
            {items.map((g) => (
              <a key={g.path} href={g.path}>
                {guide ? g.title.split(" – ")[0] : g.title} →
              </a>
            ))}
          </div>
        </details>
      ))}
      {!guide && (
        <>
          <h2>What to check before contacting support</h2>
          <p>
            Keep the receipt, the last scan and the seller’s promised date
            together. For an order with multiple packages, match the reference
            to the missing item. If you need a return or refund, check the
            merchant’s deadline while the courier investigates.
          </p>
          <p>
            Our <a href="/editorial-policy">editorial policy</a> explains how we
            check sources. Confirm current fees and collection hours with the
            provider before paying or travelling.
          </p>
        </>
      )}
    </section>
  );
}
export function Questions({ guide: g }: { guide: Guide }) {
  const faq = guideFaq[g.path.slice(1)];
  if (!faq) throw Error(g.path);
  return (
    <section>
      <h2>Frequently asked questions</h2>
      {faq.map(([q, a]) => (
        <details data-faq="true" key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </section>
  );
}
export function Facts({ c }: { c: Carrier }) {
  return (
    <div className="scroll">
      <table className="facts">
        <caption>{c.name} reference and support</caption>
        <tbody>
          <tr>
            <th>Number accepted here</th>
            <td>{c.format}</td>
          </tr>
          <tr>
            <th>Example only</th>
            <td>{c.example}</td>
          </tr>
          <tr>
            <th>Support</th>
            <td>
              <a href={official(c)}>{c.phone}</a>
            </td>
          </tr>
          <tr>
            <th>Check with the carrier</th>
            <td>
              <a href={c.url}>{c.name} official site</a>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
export function Availability() {
  const [results, set] = React.useState<
    Record<string, { state: string; time?: string }>
  >({});
  async function check(id: string) {
    set((r) => ({ ...r, [id]: { state: "Checking…" } }));
    try {
      const resp = await fetch("/api/status?carrier=" + id, {
        cache: "no-store",
        signal: AbortSignal.timeout(10000),
      });
      if (!resp.ok) throw Error();
      const data = await resp.json();
      set((r) => ({
        ...r,
        [id]: {
          state: data.reachable ? "Site responded" : "Unknown",
          time:
            new Date(data.checkedAt).toLocaleString("en-PK", {
              timeZone: "Asia/Karachi",
            }) + " PKT",
        },
      }));
    } catch {
      set((r) => ({ ...r, [id]: { state: "Unknown" } }));
    }
  }
  return (
    <details>
      <summary>Check courier website availability</summary>
      <p>
        Check whether a public carrier page responds from Cloudflare. A response
        does not confirm parcel lookup or delivery. Checks can be cached for
        five minutes.
      </p>
      {carriers.map((c) => (
        <div className="probe" key={c.id}>
          <button
            disabled={results[c.id]?.state === "Checking…"}
            onClick={() => check(c.id)}
          >
            Check {c.name}
          </button>
          <span aria-live="polite">
            {results[c.id]?.state || "Unchecked"} {results[c.id]?.time}
          </span>
        </div>
      ))}
    </details>
  );
}
export const variants: Record<string, string> = {
  pakpost: "Pak Post tracking by article ID",
  leopards: "Leopard tracking and delivery branches",
  mp: "M and P tracking with a Mulphilog waybill",
  trax: "SLG Trax tracking through Sonic",
  blueex: "Blue Ex tracking by shipment number",
};
export function LocalHelp({ c }: { c: Carrier }) {
  if (c.id === "leopards")
    return (
      <div id="branches">
        <h3>Where is a Leopard Courier near me?</h3>
        <p>
          Use the{" "}
          <a href="https://pk.leopardscourier.com/contact/locate-us">
            Leopards branch locator
          </a>{" "}
          with your city and area. For a parcel on hold, call the station first
          to confirm the collection address.
        </p>
      </div>
    );
  if (c.id === "tcs")
    return (
      <p>
        For a counter nearby,{" "}
        <a href="/tcs-branches">find a TCS Express Centre</a> and confirm
        today’s dispatch cutoff.
      </p>
    );
  if (c.id === "postex")
    return (
      <p>
        Have an older receipt? See{" "}
        <a href="/call-courier-tracking">Call Courier tracking instructions</a>{" "}
        before using a replacement number.
      </p>
    );
  return null;
}

export function ReferenceTable({ path }: { path: string }) {
  const cities = path === "/tcs-branches" || path === "/tcs-helpline";
  if (
    !cities &&
    !["/tcs-charges", "/leopards-charges", "/m-and-p-charges"].includes(path)
  )
    return null;
  const rows = cities
    ? [
        [
          "Karachi",
          "Block, area and nearest crossing",
          "Which station has my parcel and when can I collect it?",
        ],
        [
          "Lahore",
          "Town, phase and main road",
          "Which Express Centre can dispatch to my destination today?",
        ],
        [
          "Islamabad",
          "Sector and sub-sector",
          "Which counter accepts this service near my sector?",
        ],
        [
          "Rawalpindi",
          "Locality and nearby landmark",
          "Is the collection point in Rawalpindi or Islamabad?",
        ],
      ]
    : [
        [
          "Document",
          "Sealed envelope, 200 g",
          "Is there a minimum charge for the first weight band?",
        ],
        [
          "Clothing",
          "Packed bag, 1.2 kg",
          "Which weight increment applies above one kilogram?",
        ],
        [
          "Light box",
          "800 g, 40 × 30 × 25 cm",
          "What billable weight applies after measuring the carton?",
        ],
        [
          "COD order",
          "Same parcel, Rs 3,000 to collect",
          "What is the total if delivered, and what would a return cost?",
        ],
      ];
  return (
    <div className="scroll">
      <table>
        <caption>
          {cities
            ? "Calling TCS on 111-123-456 about a local branch"
            : "Example parcels for a courier rate enquiry"}
        </caption>
        <thead>
          <tr>
            <th>{cities ? "City" : "Shipment"}</th>
            <th>{cities ? "Location details" : "Example details"}</th>
            <th>Question to ask</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, details, question]) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              <td>{details}</td>
              <td>{question}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
