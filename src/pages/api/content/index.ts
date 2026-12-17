import type { NextApiRequest, NextApiResponse } from "next";
import { methodGuard, proxyToBackend } from "@/lib/bff";

/** Creator submits content for a campaign. */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!methodGuard(req, res, ["POST"])) return;
  await proxyToBackend(req, res, "/content", { method: "POST", forwardBody: true });
}
