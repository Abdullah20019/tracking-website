import React, { useState, useRef } from "react";
import {
  Search,
  ChevronDown,
  Copy,
  ArrowUpRight,
  LockKeyhole,
  Layers,
  X,
  CheckCircle2,
} from "lucide-react";
import { carriers, Carrier } from "./data";

type Scan = {
  status: string;
  timestamp?: string;
  location?: string;
  details?: string;
};
type Result = {
  success: boolean;
  status?: string;
  events: Scan[];
  error?: string;
  shipmentDetails?: { origin?: string; destination?: string };
};
const suggest = (n: string) =>
  /^(UMS|PAR|EMS|VPP|VPL|RGL|COD|[A-Z]{2}\d{9}[A-Z]{2}$)/i.test(n)
    ? "pakpost"
    : /^CP\d{12}$/i.test(n)
      ? "blueex"
      : "";
const metric = (name: string, c: Carrier) =>
  window.gtag?.("event", name, { courier: c.id });
export function Tracker({ carrier }: { carrier?: Carrier }) {
  const [selected, choose] = useState(carrier?.id || ""),
    [input, type] = useState(""),
    [code, setCode] = useState(""),
    [bulk, toggle] = useState(false),
    [error, warn] = useState(""),
    [shipment, set] = useState<{
      c: Carrier;
      ids: string[];
      key: number;
      webTrack: string;
    }>();
  const hint = bulk ? "" : suggest(input.trim());
  const c = carriers.find((x) => x.id === (selected || hint));
  const seq = useRef(0);
  function reset() {
    set(undefined);
    warn("");
    setCode("");
  }
  function submit(e: React.FormEvent) {
    e.preventDefault();
    const ids = Array.from(
      new Set<string>(
        input
          .trim()
          .toUpperCase()
          .split(/[\s,]+/),
      ),
    );
    if (ids.some((n) => !/^[A-Z0-9]{5,64}$/.test(n)))
      return warn(
        "Check the number on your receipt. Use letters and digits only.",
      );
    if (!c)
      return warn(
        "Several couriers use similar numbers. Choose the courier on your label.",
      );
    if (c.id === "daewoo" && bulk)
      return warn("Use single tracking with a Web Track ID for Daewoo.");
    if (ids.length > (bulk && c.id !== "daewoo" ? 20 : 1))
      return warn(
        "Use one number here or select bulk tracking for supported couriers.",
      );
    if (c.id === "daewoo" && !/^\d{1,15}$/.test(code))
      return warn("Enter the Web Track ID from your receipt.");
    warn("");
    metric("tracking_started", c);
    set({ c, ids, key: ++seq.current, webTrack: code });
  }
  return (
    <>
      <form onSubmit={submit} id="track">
        <div className="modes">
          {[false, true].map((b, i) => (
            <button
              key={i}
              type="button"
              aria-pressed={bulk === b}
              onClick={() => {
                toggle(b);
                reset();
                type("");
                if (selected === "daewoo") choose("");
              }}
            >
              {b ? <Layers /> : <Search />}
              {b ? "Bulk tracking" : "Single parcel"}
            </button>
          ))}
        </div>
        <div className="fields">
          <label className="select">
            <span>Courier</span>
            <select
              value={selected}
              onChange={(e) => {
                choose(e.target.value);
                reset();
              }}
            >
              <option value="">
                {hint && !selected ? c?.name + " (suggested)" : "Auto-detect"}
              </option>
              {carriers.map((x) => (
                <option
                  key={x.id}
                  disabled={bulk && x.id === "daewoo"}
                  value={x.id}
                >
                  {x.name}
                </option>
              ))}
            </select>
            <ChevronDown />
          </label>
          <label className="entry">
            <span>{bulk ? "Tracking numbers" : "Tracking number"}</span>
            {bulk ? (
              <textarea
                value={input}
                rows={3}
                placeholder="Up to 20 numbers from one courier, one per line"
                onChange={(e) => {
                  type(e.target.value);
                  reset();
                }}
              />
            ) : (
              <input
                autoComplete="off"
                required
                value={input}
                placeholder="Enter tracking number"
                onChange={(e) => {
                  type(e.target.value);
                  reset();
                }}
              />
            )}
          </label>
          {c?.id === "daewoo" && (
            <label className="entry">
              <span>Web Track ID</span>
              <input
                required
                inputMode="numeric"
                maxLength={15}
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  set(undefined);
                }}
                placeholder="ID on receipt"
              />
            </label>
          )}
          <button className="primary">
            <Search />
            Track parcel
          </button>
        </div>
        {error && <div role="alert">{error}</div>}
        <small>
          <LockKeyhole />{" "}
          {bulk
            ? "One courier per batch. Use single tracking for Daewoo."
            : "Your number is used only to check this shipment."}
        </small>
      </form>
      {shipment && (
        <Results
          key={shipment.key}
          {...shipment}
          close={() => {
            type("");
            reset();
          }}
        />
      )}
    </>
  );
}
function Results({
  c,
  ids,
  webTrack,
  close,
}: {
  c: Carrier;
  ids: string[];
  webTrack: string;
  close: () => void;
}) {
  const [rows, update] = useState<Record<string, Result>>({}),
    [slow, show] = useState(false),
    [copied, copy] = useState("");
  React.useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => show(true), 5000);
    const queue = ids.slice();
    async function run() {
      while (queue.length && !controller.signal.aborted) {
        const id = queue.shift()!;
        const timeout = AbortSignal.timeout(19000);
        let result: Result;
        try {
          const r = await fetch("/api/track", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              courier: c.id,
              trackingNumber: id,
              webTrack: c.id === "daewoo" ? webTrack : undefined,
            }),
            signal: AbortSignal.any([controller.signal, timeout]),
          });
          if (r.status === 429)
            result = {
              success: false,
              events: [],
              error: "Too many requests. Wait a minute before retrying.",
            };
          else {
            if (!r.ok) throw Error();
            result = await r.json();
            if (typeof result.success !== "boolean") throw Error();
          }
        } catch {
          if (controller.signal.aborted) return;
          result = {
            success: false,
            events: [],
            error:
              "The tracking service is unavailable. Check the official tracker below.",
          };
        }
        metric(
          result.success
            ? "tracking_success"
            : result.error?.startsWith("No tracking")
              ? "tracking_empty"
              : "tracking_error",
          c,
        );
        update((prev) => ({ ...prev, [id]: result }));
      }
    }
    for (let i = 0; i < Math.min(ids.length, 3); i++) void run();
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, []);
  return (
    <section className="results" aria-live="polite">
      <button className="close" onClick={close} aria-label="Clear results">
        <X />
      </button>
      <h2>{c.name} results</h2>
      {ids.map((id) => {
        const r = rows[id],
          d = r?.shipmentDetails;
        return (
          <article key={id}>
            <strong>{id}</strong>
            {!r ? (
              <p>Checking with {c.name}…</p>
            ) : r.success ? (
              <>
                <h3>
                  <CheckCircle2 /> {r.status || "Shipment found"}
                </h3>
                {d?.origin && d?.destination && (
                  <p>
                    {d.origin} → {d.destination}
                  </p>
                )}
                <ol>
                  {r.events?.map((ev, i) => (
                    <li key={i}>
                      {ev.status}
                      <small>
                        {[ev.timestamp, ev.location, ev.details]
                          .filter(Boolean)
                          .join(" · ")}
                      </small>
                    </li>
                  ))}
                </ol>
              </>
            ) : (
              <p>
                {r.error || "No record found. Check the number and courier."}
              </p>
            )}
            {((!r && slow) || (r && !r.success)) && (
              <div className="actions">
                <button
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(id);
                      copy(id);
                    } catch {
                      copy("!");
                    }
                  }}
                >
                  <Copy />
                  {copied === id
                    ? "Copied"
                    : copied === "!"
                      ? "Select the number above to copy"
                      : "Copy number"}
                </button>
                <a
                  href={c.url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => metric("official_fallback", c)}
                >
                  Official tracker <ArrowUpRight />
                </a>
              </div>
            )}
          </article>
        );
      })}
    </section>
  );
}
