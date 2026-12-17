import { bffFetch } from "./client";
import type { Campaign } from "./admin";

export type DeliverableStatus = "submitted" | "approved" | "revision_requested";

export interface DeliverableAsset {
  name: string;
  url: string;
  mimetype?: string | null;
}

export interface DeliverableCreator {
  id: string;
  displayName?: string | null;
  handle?: string | null;
  avatarUrl?: string | null;
}

export interface Deliverable {
  id: string;
  campaignId: string;
  creatorId: string;
  title: string;
  note?: string | null;
  assets: DeliverableAsset[];
  status: DeliverableStatus;
  revisionNote?: string | null;
  version: number;
  campaign?: Campaign;
  creator?: DeliverableCreator;
  createdAt?: string;
  updatedAt?: string;
}

/** Content deliverables — the submit → review → approve/revision loop. */
export const contentApi = {
  mine: () => bffFetch<Deliverable[]>("/content/mine"),
  received: () => bffFetch<Deliverable[]>("/content/received"),
  submit: (body: {
    campaignId: string;
    title: string;
    note?: string;
    assets: DeliverableAsset[];
  }) => bffFetch<Deliverable>("/content", { method: "POST", body }),
  resubmit: (
    id: string,
    body: { title?: string; note?: string; assets: DeliverableAsset[] },
  ) => bffFetch<Deliverable>(`/content/${id}`, { method: "PATCH", body }),
  approve: (id: string) =>
    bffFetch<Deliverable>(`/content/${id}/approve`, { method: "POST" }),
  requestRevision: (id: string, note: string) =>
    bffFetch<Deliverable>(`/content/${id}/request-revision`, {
      method: "POST",
      body: { note },
    }),
};
