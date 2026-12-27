export const additions = [
  [
    "call-courier-tracking",
    "Call Courier Tracking in Pakistan",
    "postex",
    "For Call Courier parcel tracking, confirm the active shipment number with the seller. Use the PostEx form here only for a PostEx booking.",
    "Which number goes in the tracker?",
    "Use the reference attached to the physical pickup. For a rebooked order, ask for the replacement CN and compare its destination with your shipping address.",
    "How do I trace an older receipt?",
    "Keep the date, origin and merchant reference on the original slip. Ask the sender to check the original booking channel if PostEx has no matching history.",
    "PostEx public tracking",
    "https://postex.pk/tracking",
  ],
  [
    "leopards-charges",
    "Leopards Charges and Courier Rate Calculator",
    "leopards",
    "Estimate Leopards charges with the official rate calculator. Check the packed weight, origin, destination and delivery service before comparing prices.",
    "What weight should I enter?",
    "Weigh the sealed box, including packing material. For a bulky parcel ask whether its size changes the billable weight before quoting a customer.",
    "What can change a COD quote?",
    "Confirm the collection amount, return terms and applicable account charges. A freight quote alone may omit costs incurred after a failed delivery.",
    "Leopards rate calculator",
    "https://pk.leopardscourier.com/rate-calculator",
  ],
  [
    "postex-helpline",
    "PostEx Helpline and Customer Support",
    "postex",
    "Call the PostEx helpline on 042-111-786-227 with the shipment number and latest scan. For a payment dispute keep the transaction reference handy.",
    "Who handles a wrong COD amount?",
    "Ask the store to compare its invoice with the amount on the active label. Contact the courier for the amount recorded against that shipment.",
    "Can I request another delivery?",
    "Ask whether the parcel remains with the destination team. Confirm which instructions the merchant must provide before another attempt.",
    "Contact PostEx",
    "https://postex.pk/contact-us",
  ],
  [
    "blueex-helpline",
    "BlueEx Helpline and Complaint Contacts",
    "blueex",
    "Reach the BlueEx helpline on 021-111-258339 or email ask@blue-ex.com. Include your consignment number and the date of the disputed event.",
    "Which information helps with a missed visit?",
    "State the attempted delivery time, whether the recipient was available and which entrance the rider should use. Ask for the recorded reason.",
    "Where should I send evidence?",
    "Confirm the support address on the official contact page. Send a cropped image privately and remove any unrelated shipment or banking details.",
    "BlueEx contact directory",
    "https://www.blue-ex.com/contact",
  ],
  [
    "pakistan-post-helpline",
    "Pakistan Post Helpline and Postal Enquiries",
    "pakpost",
    "Pakistan Post lists 111-111-117 and customercare@pakpost.gov.pk. Have the article ID, booking office and latest mail office ready when requesting help.",
    "Which office should I contact first?",
    "Start at the booking office for a missing first scan. For a collection notice, ask the delivery office printed on the notice about release and counter hours.",
    "Can a BagID replace the article number?",
    "A bag can contain mail for several recipients. Quote the bag reference as additional evidence alongside the individual article ID.",
    "Pakistan Post official contacts",
    "https://www.pakpost.gov.pk/",
  ],
  [
    "tcs-cod",
    "TCS COD and Cash on Delivery for Sellers",
    "tcs",
    "TCS COD lets sellers arrange payment collection at delivery. Ask TCS about account eligibility, collection charges and settlement terms before shipping.",
    "How do I start a COD booking?",
    "Ask an Express Centre which setup suits your dispatch volume. Confirm which business, address and settlement documents the current product requires.",
    "Does delivered mean the seller has been paid?",
    "A delivery event records handover. Use the settlement statement to check the amount credited and any charges applied to the booking.",
    "TCS services and support",
    "https://www.tcsexpress.com/",
  ],
  [
    "leopards-cod-login",
    "Leopards COD Login for E-commerce Merchants",
    "leopards",
    "Use the official Leopards COD login at ecom.leopardscourier.com for your merchant account. Buyers can track a parcel without a password.",
    "Where can I sign in safely?",
    "Follow the e-commerce login link from the official Leopards website. Check the hostname before using your saved credentials. PakTrack has no merchant sign-in form.",
    "What if I cannot access my account?",
    "Use the recovery option offered by the official portal or contact the registered account administrator. Never send a password or one-time code to support.",
    "Open Leopards merchant login",
    "https://ecom.leopardscourier.com/",
  ],
  [
    "daraz-tracking",
    "Daraz Tracking and Order Delivery in Pakistan",
    "",
    "For Daraz tracking, open your order in Daraz and select the package. Use a courier tracker only when the order identifies a supported courier and CN.",
    "Can I enter a Daraz order ID here?",
    "Use that ID with Daraz. A separate tracking reference may appear for each package after dispatch. For a Daraz-only reference stay in the official app.",
    "Why do items show different delivery dates?",
    "A single checkout can contain several sellers or warehouses. Open the package containing the item you need and check its own estimate.",
    "Daraz buyer help center",
    "https://buyer-helpcenter.daraz.pk/s/page",
  ],
  [
    "trax-cod",
    "Trax COD and Sonic Merchant Accounts",
    "trax",
    "Use Sonic for Trax COD registration and merchant shipment records. Keep payment settlement reports separate from the public parcel tracking history.",
    "Can a buyer use the seller portal?",
    "The buyer needs only the active tracking number for a public lookup. The seller manages booking changes and payment reports inside the merchant account.",
    "How can I match a payment to an order?",
    "Compare the active CN, amount collected and statement period. Separate replacement bookings and returns before totalling the expected credit.",
    "Sonic COD registration",
    "https://sonic.pk/cod/register",
  ],
  [
    "m-and-p-charges",
    "M&P Charges and Shipping Cost Calculator",
    "mp",
    "Estimate M&P charges for the packed shipment using the official cost calculator. Compare weight, number of pieces and the booked service on the quote.",
    "How should I price several cartons?",
    "Measure each sealed carton and record its weight. Ask for one multi-piece quote and a separate quote per carton with identical route and delivery terms.",
    "Does the rate include special packing?",
    "Ask the counter to itemize packaging and handling. Confirm eligibility and any declaration requirement for fragile contents before paying.",
    "M&P cost calculator",
    "https://www.mulphilog.com/cost-calculator",
  ],
  [
    "tcs-branches",
    "TCS Courier Near Me – Express Centre Guide",
    "tcs",
    "Find a nearby TCS Express Centre through the official TCS website or call 111-123-456. Confirm the branch service and dispatch cutoff before travelling.",
    "Which branch can release my parcel?",
    "Ask support to identify the station holding the CN. A nearby booking counter may accept new items without holding inbound shipments.",
    "Can I book just before closing?",
    "The counter may accept an item after the final vehicle leaves. Confirm the dispatch date and expected arrival before selecting express delivery.",
    "Find a centre with TCS",
    "https://www.tcsexpress.com/",
  ],
].map(([slug, title, id, summary, q1, a1, q2, a2, label, url]) => ({
  path: "/" + slug,
  title,
  id,
  summary,
  q1,
  a1,
  q2,
  a2,
  label,
  url,
}));
export const groups: Record<string, string[]> = {
  "Tracking and delivery":
    "ums-tracking gpo-tracking emtts-tracking tcs-tracking-number tracking-status delayed-parcel call-courier-tracking daraz-tracking slg-trax-sonic daewoo-terminal-pickup blueex-delivery parcel-scams".split(
      " ",
    ),
  "Helplines and complaints":
    "pakistan-post-complaints pakistan-post-helpline tcs-helpline leopards-helpline m-and-p-helpline trax-helpline daewoo-helpline postex-helpline blueex-helpline tcs-branches delayed-parcel".split(
      " ",
    ),
  "Prices and delivery times":
    "pakistan-post-rates tcs-charges leopards-charges m-and-p-charges daewoo-cargo-rates compare-couriers tcs-delivery-time leopards-delivery-time m-and-p-services daewoo-terminal-pickup tcs-branches".split(
      " ",
    ),
  "Online orders and COD":
    "tcs-cod leopards-cod leopards-cod-login postex-cod trax-cod blueex-delivery daraz-tracking call-courier-tracking slg-trax-sonic parcel-scams compare-couriers".split(
      " ",
    ),
};
export const labels: Record<string, string> = {
  "pakistan-post-complaints": "Pakistan Post Complaints and Missing Mail",
  "leopards-cod": "Leopards COD for Buyers and Sellers",
  "m-and-p-services": "M&P Courier Services and Delivery Options",
  "daewoo-helpline": "FastEx Helpline – Daewoo Cargo Support",
  "daewoo-terminal-pickup": "Daewoo Terminal Pickup and Cargo Collection",
  "blueex-delivery": "BlueEx Delivery and Redelivery Requests",
  "parcel-scams": "Parcel Scams and Fake Delivery SMS in Pakistan",
  "delayed-parcel": "Delayed Parcel – How to Request a Shipment Trace",
  "slg-trax-sonic": "Sonic Trax Tracking and SLG Trax Explained",
  "compare-couriers": "Best Courier Tracking in Pakistan for Your Shipment",
};
export const focuses: Record<string, string> = {
  "pakistan-post-complaints":
    "Pakistan Post complaints are easier to trace with your article ID, booking office, posting date and the latest dispatch or delivery scan.",
  "leopards-cod":
    "For Leopards COD, match the amount on the shipping label to your final invoice. Sellers should reconcile each collected CN with the payment statement.",
  "m-and-p-services":
    "Compare M&P courier services by pickup cutoff, origin, destination and receiving hours before you choose Same Day, Overnight or Second Day.",
  "daewoo-helpline":
    "For the Daewoo FastEx helpline call 042-111-007-009. Ask the booking desk about a missing Web Track ID or the terminal holding your cargo.",
  "daewoo-terminal-pickup":
    "For Daewoo terminal pickup, confirm the receiving counter, release time, identification requirements and piece count before travelling.",
  "blueex-delivery":
    "For BlueEx delivery problems, check the last attempt reason before requesting redelivery. Confirm address corrections through the merchant.",
  "parcel-scams":
    "Parcel scams often start with a fake SMS asking for a small redelivery fee. Verify the order independently before opening links or making payments.",
  "delayed-parcel":
    "For a delayed parcel, check the last physical scan against the promised date. Ask the seller for proof of pickup or the courier for a trace.",
  "m-and-p-helpline":
    "Call the M&P helpline on 021-111-202-202 with the waybill, destination and last scan to request a trace or identify the delivery station.",
  "postex-cod":
    "Check the PostEx COD amount against the order total and advance payment before handing over cash or confirming a QR transfer at the door.",
  "tcs-charges":
    "Check TCS courier rates with the official TCS charges calculator. Compare the packed weight, route, delivery commitment and extra handling fees.",
  "tcs-delivery-time":
    "Estimate TCS delivery time from courier acceptance. Check the service, pickup cutoff, local working days and the latest station scan.",
  "trax-helpline":
    "Contact the Trax helpline on 021-111-118-729 with your tracking number, last attempt time and the remark shown in the Sonic delivery record.",
};
