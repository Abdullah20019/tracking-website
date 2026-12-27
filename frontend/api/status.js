import { proxyJson } from "./_shared.js";
export default function handler(req, res) {
  const carrier =
    typeof req.query.carrier === "string" ? req.query.carrier : "";
  return proxyJson(
    req,
    res,
    "/status?carrier=" + encodeURIComponent(carrier),
    "GET",
  );
}
