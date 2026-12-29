export const assetOrigins = ["AI-generated", "AI-edited", "External source", "Project drawing", "Generated, tool unrecorded", "Owner-supplied", "Unknown"] as const;
export type AssetOrigin = (typeof assetOrigins)[number];
export type AssetRights = {
  records: string[];
  links: { label: string; url: string }[];
  hasLicence: boolean;
  origin: AssetOrigin;
  aiTool?: string;
};

/** Read exact file records only; directory proximity is not evidence of permission. */
export function parseAssetRights(register: string): Record<string, AssetRights> {
  const result: Record<string, AssetRights> = {};
  for (const line of register.split(/\r?\n/)) {
    const paths = [...line.matchAll(/`public(\/images\/[^`]+)`/g)];
    if (!paths.length) continue;
    const description = line.replace(/`public\/[^`]+`/g, "").replace(/^\s*\|\s*\|?/, "").replace(/\|\s*$/, "").trim();
    const origin = assetOrigins.find((value) => description.includes(`Origin: ${value}.`));
    const links = [...description.matchAll(/\[([^\]]+)\]\((?:<(https?:\/\/[^>]+)>|(https?:\/\/[^\s]+?))\)(?=\s|[.,;|]|$)/g)]
      .map((match) => ({ label: match[1]!, url: (match[2] ?? match[3])! }));
    for (const path of paths) {
      const record = result[path[1]!] ??= { records: [], links: [], hasLicence: false, origin: "Unknown" };
      // Audit rows supply classification and source links; keep technical blob IDs out of the review cards.
      if (origin) record.origin = origin;
      else record.records.push(description.replace(/\s*\|\s*/g, " · "));
      if (/\bChatGPT\b/i.test(description)) record.aiTool = "ChatGPT";
      else if (!record.aiTool && /\bImageGen\b/i.test(description)) record.aiTool = "OpenAI ImageGen";
      for (const link of links) {
        if (!record.links.some((entry) => entry.url === link.url)) record.links.push(link);
      }
      record.hasLicence ||= /\bCC0\b|\bCC BY(?:-SA)?\b|public domain/i.test(description);
    }
  }
  return result;
}

/** Short source labels for the workbook and image review. Detailed credits stay in the register. */
export function getImageSource(record?: AssetRights): { source: string; aiTool: string; url?: string } {
  if (!record) return { source: "Source not recorded", aiTool: "" };
  if (record.origin === "AI-generated" || record.origin === "AI-edited") {
    return { source: record.origin === "AI-generated" ? "AI-generated image" : "AI-edited image", aiTool: record.aiTool ?? "Not recorded" };
  }
  if (record.origin === "External source") {
    const source = record.links.find((link) => /openclipart\.org|commons\.wikimedia\.org|openmoji\.org|github\.com\/hfg-gmuend\/openmoji/.test(link.url));
    const label = source?.url.includes("openclipart") ? "OpenClipart" : source?.url.includes("wikimedia") ? "Wikimedia Commons" : source?.url.includes("openmoji") ? "OpenMoji" : "External source";
    return { source: label, aiTool: "", ...(source ? { url: source.url } : {}) };
  }
  const labels = {
    "Owner-supplied": "Owner-supplied image (origin unconfirmed)",
    "Project drawing": "Original project drawing",
    "Generated, tool unrecorded": "Generated image (tool not recorded)",
    "Unknown": "Source not recorded",
  };
  return { source: labels[record.origin], aiTool: "" };
}
