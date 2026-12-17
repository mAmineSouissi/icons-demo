import type { NextApiRequest, NextApiResponse } from "next";
import { methodGuard, proxyToBackend } from "@/lib/bff";

/** Brand approves a deliverable. */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!methodGuard(req, res, ["POST"])) return;
  await proxyToBackend(req, res, `/content/${req.query.id}/approve`, { method: "POST" });
}
