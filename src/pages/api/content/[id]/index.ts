import type { NextApiRequest, NextApiResponse } from "next";
import { methodGuard, proxyToBackend } from "@/lib/bff";

/** Creator resubmits a new version ({ assets, title?, note? }). */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!methodGuard(req, res, ["PATCH"])) return;
  await proxyToBackend(req, res, `/content/${req.query.id}`, {
    method: "PATCH",
    forwardBody: true,
  });
}
