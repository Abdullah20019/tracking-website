export const info = [
  [
    "about-us",
    "About PakTrack",
    "PakTrack is an independent parcel tracker for people sending and receiving shipments in Pakistan. We arrange courier updates into a readable timeline.",
    "We do not transport parcels, collect delivery fees or control the records shown by a courier. The last scan can be older than the parcel’s actual movement.",
  ],
  [
    "contact-us",
    "Contact and parcel support",
    "For delivery changes, claims or refunds, choose your courier below and use its official support channel. Only the courier or sender can change a booking.",
    "For a lookup problem, confirm the selected courier and check the official tracker before retrying. Never share a full receipt, identity number or payment code in a public message.",
  ],
  [
    "disclaimer",
    "Independent service disclaimer",
    "PakTrack is unaffiliated with the couriers listed here. Names and logos identify the available services and belong to their owners.",
    "Estimates and status explanations are general guidance. Confirm delivery commitments, charges, office hours and claims directly with the service provider.",
  ],
  [
    "privacy-policy",
    "Tracking privacy",
    "When you submit a lookup, the selected courier and shipment references are processed through the hosting provider and Cloudflare and sent to the relevant courier. Your IP address may be used for rate limiting.",
    "We keep displayed results in page memory. We do not save a tracking history or include parcel numbers in analytics. Hosting providers may process operational logs. Clear the result on a shared device.",
  ],
  [
    "terms-and-conditions",
    "Terms of use",
    "Only check shipments you are authorized to view. Do not automate bulk searches, collect recipient information or interfere with courier systems.",
    "Tracking depends on external services. Data may be delayed or unavailable. Verify consequential decisions with the sender and courier.",
  ],
  [
    "cookie-policy",
    "Cookies and analytics",
    "Tracking works without analytics cookies. If you choose to share usage statistics, Google Analytics can store identifiers in your browser to measure visits and tracking outcomes.",
    "Use the analytics control in the footer to change your choice. Clear site data in your browser to remove stored cookies. External courier sites have their own policies.",
  ],
  [
    "editorial-policy",
    "How we check our guides",
    "We compare tracking instructions against public courier tools and link readers to the source for changes. Examples are masked. Format hints describe what PakTrack accepts.",
    "We distinguish a service outage from an empty result. A successful connection with a test number does not establish that every shipment type works. We update review dates only when information is checked.",
  ],
  [
    "tracking-widget",
    "Free parcel tracking widget",
    "Add the PakTrack lookup form to a store or order help page. Copy the embed below into an HTML block. It works without a customer account.",
    "Leave the form blank so buyers enter their own numbers. Never put shipment numbers in the page URL. The widget loads in a separate frame and does not send results to the surrounding page.",
  ],
].map(([slug, title, summary, detail]) => ({
  path: "/" + slug,
  title,
  summary,
  detail,
}));
