import { answers } from "./answers";
import { carriers } from "./data";
import { guides } from "./guides";
import { info } from "./static";
export type Page = { path: string; title: string; summary: string };
export const pages: Page[] = [
  {
    path: "/",
    title: "Parcel Tracking Pakistan – Track All Major Couriers",
    summary:
      "Track parcels across Pakistan with TCS, Leopards, Pakistan Post, M&P, Trax, Daewoo FastEx, PostEx and BlueEx. Check one delivery or up to 20 at once.",
  },
  {
    path: "/blog",
    title: "Pakistan courier guides and parcel help",
    summary:
      "Search Pakistan courier guides by service, delivery issue or shipping cost. Compare COD options, find helplines and check what to do after a missed attempt.",
  },
  ...carriers.map((c) => ({
    path: c.path,
    title:
      (
        {
          tcs: "TCS Tracking Pakistan – Track by CN Number",
          leopards: "Leopards Tracking – Check Courier Status",
          mp: "M&P Tracking – Track a Courier by Waybill",
          trax: "Trax Tracking – SLG Trax & Sonic Parcel Status",
          postex: "PostEx Tracking – Check Your COD Order",
          daewoo: "Daewoo Tracking – FastEx Cargo and Courier",
          pakpost: "Pakistan Post Tracking – UMS, GPO and EMTTS",
          blueex: "Blue Ex Tracking – Check a BlueEx Shipment",
        } as Record<string, string>
      )[c.id] || c.name + " Tracking – Check Your Parcel in Pakistan",
    summary: answers[c.id].description,
  })),
  ...info,
  ...guides,
];
export const missing = {
  path: "/404",
  title: "Page not found",
  summary: "This address is unavailable. Return to the parcel tracker.",
};
export const widget = {
  path: "/widget",
  title: "Parcel tracking widget",
  summary: "Track a shipment in Pakistan.",
};
