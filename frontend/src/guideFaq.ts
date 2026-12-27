// Short answers are rendered once for readers and extracted into JSON-LD at build time.
export const guideFaq: Record<string, string[][]> = {
  "ums-tracking": [
    [
      "Can I leave out UMS?",
      "Keep the letters printed on the receipt. They help identify the service.",
    ],
    [
      "Does dispatch mean the letter reached the board?",
      "Dispatch records departure. Look for delivery and check the board’s inward register.",
    ],
    [
      "Who can trace a missing UMS entry?",
      "Ask the posting counter to check the article against your dated receipt.",
    ],
  ],
  "gpo-tracking": [
    [
      "Can I search by postcode?",
      "A postcode covers many addresses. You need the individual article ID.",
    ],
    [
      "Is the GPO always the collection office?",
      "A local delivery office may hold the item. Confirm the location before visiting.",
    ],
    [
      "Do all counters close together?",
      "Ask about the specific collection or registration desk and its last acceptance time.",
    ],
  ],
  "emtts-tracking": [
    [
      "What is EMTTS track and trace?",
      "It is the Pakistan Post system for looking up recorded movements of trackable mail.",
    ],
    [
      "Why are two offices in one line?",
      "A dispatch can identify both the sending office and the next intended destination.",
    ],
    [
      "Can I use EMTTS for a foreign delivery?",
      "Try the complete reference on both postal operators’ sites. Coverage varies by service.",
    ],
  ],
  "pakistan-post-rates": [
    [
      "Should I weigh the envelope?",
      "Yes. Include protective packaging and anything enclosed.",
    ],
    [
      "Do domestic rates apply overseas?",
      "Check the destination country and the applicable international product tariff.",
    ],
    [
      "How can I compare two postage options?",
      "Use the same packed weight and include registration and any required proof of delivery.",
    ],
  ],
  "pakistan-post-complaints": [
    [
      "Can the recipient make an enquiry?",
      "A recipient can ask the delivery office for a status check. A formal claim may require the sender.",
    ],
    [
      "What should I keep?",
      "Keep the posting slip, last scan and complaint acknowledgment.",
    ],
    [
      "Can I complain about a delivered item?",
      "Yes. Report disputed handover or damage promptly and retain the packaging.",
    ],
  ],
  "tcs-helpline": [
    [
      "Is there a TCS helpline for Lahore?",
      "Use the national helpline and ask for the Lahore station responsible for your CN.",
    ],
    [
      "Which TCS helpline handles Karachi?",
      "Start with 111-123-456 and give the exact Karachi neighbourhood and shipment reference.",
    ],
    [
      "Can I ask for a case number?",
      "Request a reference and the next follow-up time before ending the call.",
    ],
  ],
  "tcs-charges": [
    [
      "Are TCS charges per kg fixed?",
      "The service, route and weight band can change the price. Compare the final quote for your shipment.",
    ],
    [
      "Does size affect the price?",
      "Ask whether the packaged dimensions change the billable weight.",
    ],
    [
      "Can I get an estimate online?",
      "Use the official rate calculator and confirm extra handling fees with the centre.",
    ],
  ],
  "tcs-tracking-number": [
    [
      "Is a TCS tracking ID the CN?",
      "The consignment number on a TCS receipt is the shipment reference to try first.",
    ],
    [
      "Should I add zeros?",
      "Keep the original value. Ask the sender to check any unclear digits.",
    ],
    [
      "Can one order have two CNs?",
      "Yes. A shop can send separate items under different bookings.",
    ],
  ],
  "tcs-delivery-time": [
    [
      "Does the clock start at checkout?",
      "Ask when TCS accepted the shipment. Packing can take place after payment.",
    ],
    [
      "Does overnight guarantee a morning visit?",
      "Confirm the delivery commitment on the receipt. A precise appointment requires confirmation.",
    ],
    [
      "How do I check holiday delivery?",
      "Call the destination station with your CN and the date in question.",
    ],
  ],
  "leopards-helpline": [
    [
      "Which Leopard Courier helpline should I use?",
      "Leopards lists 021-111-300-786. Check the official contact directory for updates.",
    ],
    [
      "Can I correct a phone number?",
      "Ask whether the sender needs to submit the correction against the active CN.",
    ],
    [
      "Can a branch hold my parcel?",
      "Ask the delivery station whether collection is permitted and when the hold expires.",
    ],
  ],
  "leopards-delivery-time": [
    [
      "Is a hub arrival a delivery attempt?",
      "No. Look for an attempt remark or a rider assignment.",
    ],
    [
      "What if the office closes early?",
      "Tell the seller which hours reception accepts parcels and confirm the next attempt.",
    ],
    [
      "When should I report a delay?",
      "Request a trace once the agreed delivery window has passed.",
    ],
  ],
  "leopards-cod": [
    [
      "Who confirms the amount due?",
      "The merchant can match the active CN to the invoice and any advance payment.",
    ],
    [
      "Can I use the merchant login as a buyer?",
      "Use public tracking for a purchase. The merchant account is for sellers.",
    ],
    [
      "What proves settlement?",
      "Compare the credited amount with the merchant statement and any agreed deductions.",
    ],
  ],
  "m-and-p-helpline": [
    [
      "Can any M&P outlet release a parcel?",
      "Confirm the holding station and collection permission before travelling.",
    ],
    [
      "What if one piece is missing?",
      "Give the waybill and the markings on the pieces you received.",
    ],
    [
      "Who should report damage?",
      "Notify both the booking party and M&P promptly and ask who must submit the claim.",
    ],
  ],
  "m-and-p-services": [
    [
      "What does Same Day depend on?",
      "Check both service areas and the local acceptance cutoff.",
    ],
    [
      "Is next day the same as next working day?",
      "Ask the counter for a calendar date, especially around weekends.",
    ],
    [
      "How do I compare cargo and courier?",
      "Compare packed dimensions, service restrictions, final handover and total cost.",
    ],
  ],
  "trax-helpline": [
    [
      "Where can I find the reason for a hold?",
      "Look at the last Sonic remark and ask the seller to check the merchant record.",
    ],
    [
      "Can the recipient request another visit?",
      "Contact support to see whether merchant approval is needed.",
    ],
    [
      "What should I quote on follow-up?",
      "Give the original case reference and the date of any correction.",
    ],
  ],
  "slg-trax-sonic": [
    [
      "Is Sonic tracking available to buyers?",
      "Use the public Sonic form with the Trax shipment number.",
    ],
    [
      "Do I need a new number after an exchange?",
      "Ask for separate return and replacement references if the store made two bookings.",
    ],
    [
      "Where can a seller change a booking?",
      "Use the authorized merchant account or contact Trax support.",
    ],
  ],
  "daewoo-helpline": [
    [
      "Can support retrieve a missing Web Track ID?",
      "The sender should ask the booking terminal about the available recovery process.",
    ],
    [
      "Is a ticket number enough?",
      "A passenger ticket cannot identify the cargo receipt.",
    ],
    [
      "Which terminal should I call?",
      "Ask the helpline to identify the receiving counter for the exact consignment.",
    ],
  ],
  "daewoo-cargo-rates": [
    [
      "Should I include packing in the weight?",
      "Enter the weight of the sealed shipment.",
    ],
    [
      "Is terminal delivery always cheaper?",
      "Include travel at both ends and loading costs before comparing.",
    ],
    [
      "When does storage start?",
      "Confirm the free collection period and the charging rule with the receiving desk.",
    ],
  ],
  "daewoo-terminal-pickup": [
    [
      "Can someone collect on my behalf?",
      "Check authorization and identification requirements with the cargo desk first.",
    ],
    [
      "Can I collect as soon as the coach arrives?",
      "Wait for confirmation that staff have released the cargo.",
    ],
    [
      "What if a box is missing?",
      "Ask for a written count showing what was handed over and what is outstanding.",
    ],
  ],
  "postex-cod": [
    [
      "Does a delivery scan prove payment?",
      "Use the payment receipt or bank record to establish payment.",
    ],
    [
      "What if the QR beneficiary is unfamiliar?",
      "Pause and verify the payment method through the original store.",
    ],
    [
      "Should I pay again after a pending transfer?",
      "Check with your bank and seller before making a second payment.",
    ],
  ],
  "blueex-delivery": [
    [
      "Can I request another visit?",
      "Check available official actions and ask the merchant whether the parcel remains at the destination.",
    ],
    [
      "Does a request guarantee dispatch?",
      "Look for a newer assignment or confirmation from support.",
    ],
    [
      "Who changes a wrong address?",
      "Have the seller verify and submit the corrected booking details.",
    ],
  ],
  "tracking-status": [
    [
      "Is the location live?",
      "It is the place recorded for the event. It does not show a moving vehicle.",
    ],
    [
      "Can scans appear late?",
      "Yes. Compare the event timestamps before inferring the route.",
    ],
    [
      "What does return mean?",
      "Check whether the shipment is moving back or has already reached the seller.",
    ],
  ],
  "parcel-scams": [
    [
      "Can a scammer know my name?",
      "Yes. Verify the order and courier independently even if a message includes your details.",
    ],
    [
      "Should I share a banking OTP?",
      "Never share banking codes with a caller or rider.",
    ],
    [
      "What if I paid a suspicious fee?",
      "Contact your bank immediately through its official number and preserve the payment evidence.",
    ],
  ],
  "compare-couriers": [
    [
      "Which courier is best for documents?",
      "Choose one that can meet the receiving deadline and supply the proof you need.",
    ],
    [
      "How should sellers compare COD?",
      "Include return fees, settlement timing and coverage alongside freight.",
    ],
    [
      "What matters for rural routes?",
      "Confirm the final delivery office, collection conditions and service days for the exact locality.",
    ],
  ],
  "delayed-parcel": [
    [
      "Who should I ask before pickup?",
      "Ask the store whether the CN appears on a completed pickup record.",
    ],
    [
      "What if the parcel is at a hub?",
      "Contact the courier with the last scan if the delivery commitment has passed.",
    ],
    [
      "Can I wait until a trace finishes to file a claim?",
      "Check the deadline now. A pending trace may not extend the reporting period.",
    ],
  ],
};
Object.assign(guideFaq, {
  "call-courier-tracking": [
    [
      "Is every Call Courier number valid on PostEx?",
      "Only use the PostEx form when the sender confirms an active PostEx reference. Older records may need a merchant enquiry.",
    ],
    [
      "Can I track by order number?",
      "Use the store order ID to request the carrier CN. A shop reference alone cannot identify the delivery network.",
    ],
    [
      "Why does the old receipt show a different city?",
      "Check whether the seller cancelled the label or corrected the destination. Confirm which reference actually travelled.",
    ],
  ],
  "leopards-charges": [
    [
      "Is there a universal one kilogram price?",
      "Service, route and account terms can affect the amount. Get a quote for the specific booking.",
    ],
    [
      "Who pays for a return?",
      "Check the merchant agreement and the return policy accepted at checkout.",
    ],
    [
      "Is COD the same as postage?",
      "COD is the amount to collect. Freight is what the carrier charges to move the goods.",
    ],
  ],
  "postex-helpline": [
    [
      "What if a call disconnects?",
      "Keep the case reference and contact PostEx through its official contact page.",
    ],
    [
      "Can I change an invoice?",
      "Request corrections from the shop that issued it.",
    ],
    [
      "Should I email my banking PIN?",
      "No. A payment reference and date should be enough to start an enquiry.",
    ],
  ],
  "blueex-helpline": [
    [
      "Does a follow-up guarantee another visit?",
      "Wait for a new assignment or confirmation from customer care.",
    ],
    [
      "Who should report missing items?",
      "Tell the seller what arrived and ask BlueEx to check any damaged or missing package.",
    ],
    [
      "What if the sender name is unfamiliar?",
      "Verify the dispatch name with the store before accepting a COD shipment.",
    ],
  ],
  "pakistan-post-helpline": [
    [
      "Does the helpline locate unregistered letters?",
      "Public tracking requires a traceable article. Ask the posting office what evidence is available.",
    ],
    [
      "What should I quote for an overseas letter?",
      "Use the full international reference including its letters and suffix.",
    ],
    [
      "Can a friend collect my mail?",
      "Ask the holding office what authority and identification the service requires.",
    ],
  ],
  "tcs-cod": [
    [
      "Does a buyer need a COD account?",
      "The sender arranges collection. A buyer can use a CN to check delivery.",
    ],
    [
      "How soon will I receive the proceeds?",
      "Use the settlement terms on your account rather than assuming a transfer date from the delivery scan.",
    ],
    [
      "Can I charge an advance?",
      "Record any advance separately and confirm the remaining amount on the waybill.",
    ],
  ],
  "leopards-cod-login": [
    [
      "Can PakTrack reset my password?",
      "No. Account recovery belongs to Leopards or your account administrator.",
    ],
    [
      "How can I check an order without login?",
      "Use the public Leopards tracking page with the consignment number.",
    ],
    [
      "Can I share a login with a rider?",
      "Keep account credentials private. Provide only the booking detail needed for the visit.",
    ],
  ],
  "daraz-tracking": [
    [
      "Where is the delivery estimate?",
      "Open the specific package in your Daraz order details and check the displayed window.",
    ],
    [
      "Can PakTrack open a Daraz account?",
      "No. Use the official Daraz app or website to access purchases.",
    ],
    [
      "What about an overdue refund?",
      "Check the refund record in Daraz and ask its support team about the payment method and expected date.",
    ],
  ],
  "trax-cod": [
    [
      "Where do I register?",
      "Use the COD registration form linked from Sonic.",
    ],
    [
      "Can the recipient change the amount?",
      "Ask the store to check the booking and confirm whether a correction is possible.",
    ],
    [
      "What if two bookings share an order ID?",
      "Reconcile each active CN separately, including returns and replacements.",
    ],
  ],
  "m-and-p-charges": [
    [
      "What should I weigh?",
      "Weigh the sealed carton including inserts and cushioning.",
    ],
    [
      "How do I compare express quotes?",
      "Use the same service area, packed dimensions, payment terms and handover date.",
    ],
    [
      "Can a return cost extra?",
      "Ask for the return terms before booking and record the answer with the freight quote.",
    ],
  ],
  "tcs-branches": [
    [
      "Is the closest branch always my delivery station?",
      "A nearby counter may handle bookings while a different facility holds inbound items.",
    ],
    [
      "Can I collect for a relative?",
      "Confirm the specific authorization and identification rules before travelling.",
    ],
    [
      "Are Sunday hours the same everywhere?",
      "Call the intended location to confirm service availability and last acceptance time.",
    ],
  ],
});
