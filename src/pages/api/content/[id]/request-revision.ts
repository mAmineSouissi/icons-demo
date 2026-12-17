import type { NextApiRequest, NextApiResponse } from "next";
import { methodGuard, proxyToBackend } from "@/lib/bff";

/** Brand requests a revision with feedback ({ note }). */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!methodGuard(req, res, ["POST"])) return;
  await proxyToBackend(req, res, `/content/${req.query.id}/request-revision`, {
    method: "POST",
    forwardBody: true,
  });
}
