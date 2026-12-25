type Answer = [string, string];
export const answers: Record<
  string,
  {
    description: string;
    heading: string;
    body: string;
    example: string;
    rates: string;
    links: Answer[];
    faq: Answer[];
  }
> = {
  tcs: {
    description:
      "Track a TCS parcel online by CN number in Pakistan. Read shipment status, check delivery times and find the TCS helpline, WhatsApp and rate calculator.",
    heading: "How to track a TCS parcel by CN number",
    body: "For TCS courier tracking, select Single parcel and type the digits on your consignment note in one line. If the receipt lists several items, check whether each has its own CN. Use bulk tracking only for distinct numbers. The result shows the latest courier update followed by the scan history.",
    example:
      "Suppose a document booked in Karachi is marked “Arrived at TCS Facility” in Lahore. Check whether Lahore is the delivery city. If it is an intermediate station, look for an onward dispatch. If Lahore is the destination, wait for an out-for-delivery scan before expecting a visit.",
    rates:
      "For a TCS charges estimate, compare the same origin, destination and packed weight for each service. Ask the Express Centre when the next dispatch leaves. A receipt issued after the cutoff can have a different delivery date from one issued that morning.",
    links: [
      ["TCS rate calculator", "https://www.tcsexpress.com/ratecalculator"],
      ["TCS WhatsApp support", "https://wa.me/9221111123456"],
    ],
    faq: [
      [
        "Can I track a TCS shipment on WhatsApp?",
        "Use the WhatsApp link published by TCS and have your consignment number ready. Ask for shipment tracking and follow the current menu. Never share a banking OTP.",
      ],
      [
        "What if my TCS tracking ID has fewer than 12 digits?",
        "PakTrack currently accepts 12 or 13 digits for TCS. Do not add zeros to make another reference fit. Check the original number on the official TCS site or call 111-123-456.",
      ],
      [
        "TCS says delivered but I have no parcel. What should I do?",
        "Check the delivery time with reception and anyone authorized to sign. If nobody received it, ask the sender to request proof of delivery against the CN. Keep a screenshot of the disputed event.",
      ],
    ],
  },
  leopards: {
    description:
      "Use Leopards Courier tracking to check your order by consignment number. Find the nearest branch, compare delivery services and resolve failed attempts.",
    heading: "Leopards Courier tracking for online orders",
    body: "A shop may send an order confirmation and a separate Leopards dispatch message. Look for the courier name alongside the consignment number. If you searched for “Leopard tracking”, check that the label shows Leopards Courier Services before entering the code.",
    example:
      "A seller splits a clothing order into two bags and sends two CNs. The first shows delivered and the second shows a destination scan. Compare the CN on the bag in hand with the results before reporting a missing item. The second parcel can still be on its way.",
    rates:
      "Leopards offers several services, including Overnight Express and Economy. Ask the shipper which one was booked before comparing delivery times. Use the rate calculator to price the route, then confirm any COD or return charges separately.",
    links: [
      [
        "Leopards rate calculator",
        "https://pk.leopardscourier.com/rate-calculator",
      ],
      [
        "Locate a Leopards branch",
        "https://pk.leopardscourier.com/contact/locate-us",
      ],
    ],
    faq: [
      [
        "Can I track a Leopards order using my shop order number?",
        "Only if the seller confirms that the same value is the courier CN. Otherwise request the shipping label reference. Keep any letter prefix when copying it.",
      ],
      [
        "Can I collect a parcel from a Leopards office?",
        "Call first and ask which station holds the CN. Confirm that the parcel is available for counter collection and whether the shipper must authorize it. The nearest booking branch may be a different office.",
      ],
      [
        "What if a delivery attempt appears while I was home?",
        "Note the timestamp, check your missed calls and confirm the label address with the seller. Give these details to the helpline and ask whether a repeat attempt has been scheduled.",
      ],
    ],
  },
  pakpost: {
    description:
      "Check Pakistan Post tracking by article ID for UMS, registered post and VPL parcels. Understand EMTTS, GPO dispatch scans and how to report delayed mail.",
    heading: "Pakistan Post tracking by article number",
    body: "Enter the article number exactly as it appears on the postal receipt. UMS describes the urgent mail service, GPO names a General Post Office, and EMTTS is the tracking system. You can use this form for all three searches. The number you enter stays the same as the article moves between offices.",
    example:
      "A VPL article can show “Booked at Rawalpindi GPO”, followed by dispatch from the district mail office to Quetta. If a later entry shows Quetta to Rawalpindi, read the direction on that newer scan. Ask the delivery office whether it was redirected or returned. The route alone cannot establish the reason.",
    rates:
      "For urgent letters, check the current UMS rate schedule for the packed weight and local or city-to-city service. For foreign mail, confirm the destination country and product before comparing postage. An international dispatch scan does not include a customs clearance estimate.",
    links: [
      [
        "Pakistan Post urgent mail service",
        "https://www.pakpost.gov.pk/Urgent_mail_service.php",
      ],
      ["UMS rates", "https://www.pakpost.gov.pk/ums_rates.php"],
    ],
    faq: [
      [
        "What is a BagID in Pakistan Post tracking?",
        "The mail office groups articles in a dispatch bag. Its BagID can help staff identify a transfer. Use your own article number for tracking and quote the bag reference only if the office requests it.",
      ],
      [
        "Can I track registered post after it leaves Pakistan?",
        "Try the same full international reference with the destination postal operator. Updates depend on the service purchased and whether the receiving operator has scanned the article.",
      ],
      [
        "How can I check GPO delivery without the receipt?",
        "Ask the person who posted the item for the article number or a cropped photo of it. A postcode or the name of the GPO cannot identify a single letter.",
      ],
    ],
  },
  mp: {
    description:
      "Track M&P courier shipments in Pakistan using a waybill number. Check M and P delivery status, service options, charges and help for missing scans.",
    heading: "M&P courier tracking with a waybill number",
    body: "On a Müller & Phipps label, look for the consignment number near the barcode. A merchant reference can identify a sale, while the waybill identifies the shipment. If a shop rebooks an order, ask whether a new M&P tracking number was issued before using the old one again.",
    example:
      "A receipt lists three pieces but only one waybill. If the status changes to delivered and you receive two boxes, compare the piece labels and note which piece is absent. Give the sender the waybill, quantity received and delivery time so they can request a piece check.",
    rates:
      "M&P lists Same Day, Overnight and Second Day options. Confirm availability for your exact pickup area and destination. Compare costs with the final parcel weight and ask whether packing or special handling is included in the quoted total.",
    links: [
      ["M&P cost calculator", "https://www.mulphilog.com/cost-calculator"],
      ["Contact M&P", "https://www.mulphilog.com/contact-us"],
    ],
    faq: [
      [
        "Are M and P tracking and M&P tracking the same service?",
        "Yes. Both names are commonly used for Müller & Phipps. Select M&P on PakTrack and enter the waybill digits together.",
      ],
      [
        "Why does the M&P result show a different city?",
        "A hub may consolidate shipments for several nearby areas. Check the destination on the actual booking slip. If the printed destination is wrong, contact the sender immediately.",
      ],
      [
        "What does received by mean on a delivery record?",
        "It identifies the person recorded at handover when that information is available. If the recipient is unfamiliar, ask the courier for confirmation before accepting the delivery as resolved.",
      ],
    ],
  },
  trax: {
    description:
      "Check Trax tracking online with your shipment number. Learn how SLG Trax and Sonic relate, interpret delivery holds and contact the Trax helpline.",
    heading: "Trax courier tracking through Sonic",
    body: "Sonic provides a public tracking page for Trax shipments. A buyer may see SLG Trax on a support message and Sonic on the link. Use the tracking number sent after dispatch. A store account login, seller password or invoice total is unnecessary for a public lookup.",
    example:
      "An online store replaces an item and gives you a return reference. Check whether it traces the return to the merchant or the replacement coming to you. Compare the direction of the scans. Ask for the second reference if the merchant has created both bookings.",
    rates:
      "For e-commerce orders, ask the store how long it needs to pack the item and which service it booked. Separate this handling time from transit. Sellers comparing rates should also ask how a failed delivery and return are billed.",
    links: [
      ["Open Sonic shipment tracking", "https://sonic.pk/tracking"],
      ["Trax merchant and support information", "https://sonic.pk/"],
    ],
    faq: [
      [
        "Can a buyer use Sonic without a merchant account?",
        "Yes. Open the public tracking form and enter the shipment number. Merchant tools for editing orders and viewing account reports are separate.",
      ],
      [
        "How do I get a Trax parcel released from hold?",
        "Read the most recent reason first. Confirm your contact details with the store and ask whether the merchant needs to supply instructions. Save the time the hold appeared.",
      ],
      [
        "What should I send to the Trax helpline?",
        "Provide the CN, last recorded location and date, and the action you need. For example, ask whether an address correction was received before requesting redelivery.",
      ],
    ],
  },
  daewoo: {
    description:
      "Track Daewoo FastEx cargo with your consignment number and Web Track ID. Check terminal pickup, home delivery and current freight estimates.",
    heading: "Daewoo cargo tracking with a Web Track ID",
    body: "Read both fields from the same FastEx receipt. Enter the CN in the tracking number field and the Web Track value in the second box. Check one receipt at a time. A bus ticket reference, passenger seat or vehicle registration cannot identify a cargo booking.",
    example:
      "A shipment arrives in a city with several Daewoo terminals. Compare the destination terminal printed on the cargo slip with the location on the latest scan. Call that cargo counter before arranging pickup. For home delivery, ask whether the shipment has been transferred to the local delivery team.",
    rates:
      "The FastEx tariff tool separates Smart Cargo terminal-to-terminal service from home delivery. Select the correct origin, destination, weight in kilograms and booking date. When comparing quotes, include the cost of travelling to the collection terminal.",
    links: [
      ["Daewoo tariff calculator", "https://fastex.pk/tariff/"],
      ["FastEx tracking details", "https://fastex.pk/trackingDetail"],
    ],
    faq: [
      [
        "Where do I get my Web Track ID?",
        "Ask the sender for the Web Track field on the FastEx receipt. If the printed value is unreadable, the booking terminal can explain how the sender can recover it.",
      ],
      [
        "Does arrival at a terminal mean I can collect the parcel?",
        "Confirm that unloading and release are complete. Ask the cargo desk about collection hours, identification and any storage charges before travelling.",
      ],
      [
        "Can I check Daewoo courier tracking with a CNIC?",
        "PakTrack uses the shipment identifiers only. The terminal may separately require identification at collection. Never enter identity document numbers into the tracking fields.",
      ],
    ],
  },
  postex: {
    description:
      "Track PostEx parcels and eligible Call Courier orders. Check the difference between an order ID and tracking number, COD payments and review status.",
    heading: "PostEx and Call Courier tracking in Pakistan",
    body: "If your receipt says Call Courier, ask the store which network handles the current shipment. Use PostEx tracking for a booking the seller confirms is on PostEx. Keep the original reference for support if the seller provides a different shipping number after handover.",
    example:
      "A seller marks an order fulfilled but PostEx shows no scan. Ask the seller to check whether a rider has collected the package or only a label has been generated. For a replacement order, check the latest dispatch message before concluding that tracking has stopped.",
    rates:
      "The PostEx delivery calculator uses origin, destination and shipment weight. The estimate can vary by account and service. Check the store invoice for shipping paid at checkout before comparing it with the amount requested on delivery.",
    links: [
      ["PostEx tracking", "https://postex.pk/tracking"],
      [
        "Calculate PostEx delivery charges",
        "https://postex.pk/calculate-delivery-charges",
      ],
    ],
    faq: [
      [
        "Why does my PostEx tracking number differ from the order ID?",
        "The shop assigns an order ID at checkout. The delivery network identifies the parcel separately. Use the reference in the shipping notification for a courier lookup.",
      ],
      [
        "Does delivery under review mean the parcel has been returned?",
        "A review alone does not confirm a return. Check for a later decision or return scan. Ask the merchant to review the attempt details if the status remains unchanged.",
      ],
      [
        "Can I confirm a COD payment from parcel tracking?",
        "A delivery event records the handover. For payment confirmation keep a receipt or transaction reference and compare it with the store invoice. Contact the seller before paying a second time.",
      ],
    ],
  },
  blueex: {
    description:
      "Use BlueEx tracking for a Blue Ex courier parcel. Check the CN format, follow a delayed delivery, and find official support for COD and repeat attempts.",
    heading: "Blue Ex tracking with a parcel reference",
    body: "Choose BlueEx and copy the shipment reference from the dispatch notification. A ten-digit code and a CP-prefixed reference are entered differently. Keep the prefix on a CP shipment and leave out spaces used to group digits on the printed label.",
    example:
      "You request another visit after a missed delivery. Save the time of the request and look for a later dispatch event. An older attempt can remain visible while the merchant checks the new instructions. Avoid submitting several requests before the first has been reviewed.",
    rates:
      "Ask which delivery service the store selected and whether its shipping charge includes COD collection. When a parcel is being returned, ask the merchant to separate any return fee from the cost of shipping a replacement.",
    links: [
      ["BlueEx customer care", "https://www.blue-ex.com/contact"],
      ["BlueEx COD services", "https://www.blue-ex.com/cod"],
    ],
    faq: [
      [
        "Is BlueEx the same as Blue Ex courier?",
        "Both spellings refer to the same carrier here. Look for the BlueEx logo and matching shipment number on your dispatch message.",
      ],
      [
        "What if I cannot see Nudge or Push?",
        "Check the official page for actions offered on that shipment. If there is no follow-up option, contact customer care with the last attempt time and ask the sender to request another visit.",
      ],
      [
        "Can the delivery address change after dispatch?",
        "Ask the merchant to verify the address on the booking. The courier can confirm whether it accepts a correction at the current stage or requires a new shipment.",
      ],
    ],
  },
};
export const scenarios: Record<string, Answer> = {
  "ums-tracking": [
    "Sending original documents by UMS",
    "Before posting an application, photograph the addressed envelope and retain the counter receipt. If the deadline passes while the item is in transit, ask the receiving institution whether it accepts proof of posting. A booking date and a delivery date document two different events.",
  ],
  "gpo-tracking": [
    "How to check GPO timings for a particular service",
    "When calling the office, name the counter you need. Ask for the final acceptance time for urgent mail or the closing time for collecting a held item. On a shortened working day the building may be open after a specific counter has stopped accepting bookings.",
  ],
  "emtts-tracking": [
    "Reading a district mail office entry",
    "For a line reading “Dispatch from DMO A to DMO B”, A is the last confirmed departure. B is the intended receiving office. Record the time beside the entry and look for a later receipt at B before assuming the item has arrived there.",
  ],
  "pakistan-post-rates": [
    "Compare two quotes for the same envelope",
    "Take a sealed envelope weighing 230 grams as an example. Ask the counter for the weight band that includes 230 grams, then request a registered and a UMS quote for the same address. Add any required acknowledgment fee before comparing the totals.",
  ],
  "pakistan-post-complaints": [
    "A sample enquiry to the delivery office",
    "“I posted a registered article from [office] on [date]. The last event shows dispatch to [district] on [date]. Please confirm whether the delivery office received the article and issue a complaint number.” Add your article ID privately and attach the receipt if requested.",
  ],
  "tcs-helpline": [
    "Calling about a missed TCS delivery",
    "Ask the agent to check the attempt reason against the CN. Request the name of the station currently responsible and the next action expected from you or the sender. Write down the case number before ending the call so you can refer to it if another attempt fails.",
  ],
  "tcs-charges": [
    "An example of comparing TCS shipping costs",
    "Imagine sending a 1 kg item in a large gift box. Measure the sealed package including padding. Ask for the billed weight on that box and on a smaller safe alternative. Compare the same speed and destination in both quotes before changing the packaging.",
  ],
  "tcs-tracking-number": [
    "What to do with two barcodes",
    "One label can show a merchant stock code beside a courier label. Look for the printed CN label rather than choosing the longer number. If the parcel was rewrapped, ask the seller for the number on the latest dispatch receipt, as an old label can still be attached.",
  ],
  "tcs-delivery-time": [
    "A Friday booking example",
    "For a parcel accepted late on Friday, ask whether the item made that day’s dispatch and whether the delivery area receives weekend service. If the answer to either question is no, use the next confirmed dispatch day to calculate the likely arrival.",
  ],
  "leopards-helpline": [
    "When the address is marked incomplete",
    "Tell the agent which part is missing, for example the block or house number. Ask whether the seller must update the booking before the rider can attempt delivery again. Share the corrected address through a verified support channel and ask for confirmation of the change.",
  ],
  "leopards-delivery-time": [
    "Planning a delivery to an office",
    "If reception closes early, ask security who can accept a parcel and whether COD deliveries are allowed. When the tracking status changes to out for delivery, keep that person informed. Confirm any alternative handover with the courier before leaving the office.",
  ],
  "leopards-cod": [
    "Reconcile a split COD order",
    "For a purchase worth Rs 3,000 sent in two parcels, ask the store how much is due against each CN. One parcel might carry the full balance. Compare the combined amount with the invoice and record each payment so that a second rider does not collect the same balance.",
  ],
  "m-and-p-helpline": [
    "Reporting a damaged M&P shipment",
    "Record the waybill number and photograph the outer box, label and damaged area before disposing of the packing. Ask the sender who is entitled to file the claim and which documents are required. Confirm the claim deadline directly with M&P as soon as damage is discovered.",
  ],
  "m-and-p-services": [
    "Choosing between Same Day and Overnight",
    "For an urgent document, give the counter the recipient’s closing time. Ask if same-day coverage extends to the exact delivery area and whether the pickup cutoff has passed. If only next-day delivery is available, confirm the destination office will be open when the courier arrives.",
  ],
  "trax-helpline": [
    "How to describe a delayed order",
    "A useful message reads “My shipment reached [city] on [date]. The latest remark says [reason]. The seller confirmed [action] on [date]. Please confirm whether another attempt has been assigned.” Include only the shipment reference needed to find the booking.",
  ],
  "slg-trax-sonic": [
    "A buyer’s view of a replacement order",
    "Sonic may show the original delivery as complete even after a store accepts an exchange. Ask the store which reference covers the return pickup and which covers the new delivery. Check each separately and keep the pickup receipt until the exchange is complete.",
  ],
  "daewoo-helpline": [
    "How to check a mismatched pair",
    "If two cargo receipts arrived in one photo, crop the image locally to show just one booking. Read both identifiers from that receipt. Preserve the CN as printed and check that you have copied the Web Track ID, rather than the line showing the freight amount.",
  ],
  "daewoo-cargo-rates": [
    "Calculate a door-to-door comparison",
    "For a terminal quote, add travel at both ends, packing and any confirmed handling costs. Compare that total with the home delivery quote for the same date and weight. Ask whether insurance is included and how a change of receiving terminal would affect the price.",
  ],
  "daewoo-terminal-pickup": [
    "Collecting multiple pieces",
    "Count the packages before leaving the counter and match their markings against the receipt. If only two of three pieces are available, request a written record of the missing piece and ask whether it travelled separately. Keep the collection record with your original CN.",
  ],
  "postex-cod": [
    "What to do if a payment remains pending",
    "Keep the bank reference, payment time and amount. Check the payment status inside your bank app without following a link in a text message. Ask the seller to verify receipt against the order and contact the bank before attempting another transfer.",
  ],
  "blueex-delivery": [
    "A follow-up request that support can act on",
    "State the attempted delivery date and the reason shown. For a closed office, provide the next opening window and ask whether the courier can deliver then. For an incorrect address, contact the merchant first and request confirmation that the correction reached BlueEx.",
  ],
  "tracking-status": [
    "How to read two scans on the same day",
    "An arrival at 8 a.m. and a departure from the same facility at 11 a.m. describe a transfer through that hub. Use the later timestamp to determine the last known event. If both entries share a timestamp, check the office names before assuming a second parcel exists.",
  ],
  "parcel-scams": [
    "A typical fake redelivery text",
    "A message may say “Your address is incomplete. Pay a small fee today to prevent return.” Even if you are expecting a parcel, open the store order history separately. Call the courier using a number from its own website and check whether the shipment actually has an address issue.",
  ],
  "compare-couriers": [
    "Compare the cost of failed deliveries",
    "A seller sending 20 orders with two returns should compare the outgoing charges on all 20, the return charges on two, plus any COD collection fees on the successful deliveries. Divide the total by 18 to compare shipping cost per completed order.",
  ],
  "delayed-parcel": [
    "When the store and the courier disagree",
    "If the store says dispatched and the courier sees no parcel, request a pickup acknowledgment showing the CN. If the courier confirms possession, ask which office last handled the package and when a trace can begin. Keep the seller informed before any marketplace dispute window closes.",
  ],
};
