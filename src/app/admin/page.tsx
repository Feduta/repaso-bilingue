import type { Metadata } from "next";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { parseAssetRights } from "@/features/curriculum/asset-rights";
import AdminReview from "./AdminReview";

export const metadata: Metadata = {
  title: "Revisión de vocabulario · Chispitas",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  const rights = parseAssetRights(readFileSync(join(process.cwd(), "docs/assets.md"), "utf8"));
  return <AdminReview rights={rights} verifier={process.env.ADMIN_REVIEW_PIN_SHA256 ?? ""} />;
}
