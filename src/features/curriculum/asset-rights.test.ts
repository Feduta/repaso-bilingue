import { describe, expect, it } from "vitest";
import { getImageSource, parseAssetRights } from "./asset-rights";

describe("asset rights register", () => {
  it("keeps exact file credits, nested source URLs and multiple records", () => {
    const records = parseAssetRights([
      "| `public/images/a.webp` | [Original](<https://example.org/File:Picture_(1).jpg>) by Artist. [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). |",
      "| `public/images/a.webp` | Permission still needs review. |",
      "| `public/images/b.webp` | Owner-provided; rights unknown. |",
    ].join("\n"));
    expect(records["/images/a.webp"]!.records).toHaveLength(2);
    expect(records["/images/a.webp"]!.links[0]!.url).toBe("https://example.org/File:Picture_(1).jpg");
    expect(records["/images/a.webp"]!.hasLicence).toBe(true);
    expect(records["/images/b.webp"]!.hasLicence).toBe(false);
    expect(records["/images/missing.webp"]).toBeUndefined();
  });
  it("does not infer a licence from neighbouring prose or AI provenance", () => {
    expect(parseAssetRights("All drawings below are CC0.\n| `public/images/a.webp` | AI-generated. |")
      ["/images/a.webp"]!.hasLicence).toBe(false);
  });
  it("keeps documented AI origin separate from rights approval and deduplicates evidence", () => {
    const record = parseAssetRights([
      "Most project images used AI tools.",
      "| `public/images/a.webp` | Original AI-generated illustration. |",
      "| `public/images/a.webp` | Origin: AI-generated. Model not recorded. | [Evidence](https://example.org/evidence). |",
      "| `public/images/a.webp` | [Evidence](https://example.org/evidence). |",
      "| `public/images/b.webp` | Owner supplied. |",
    ].join("\n"));
    expect(record["/images/a.webp"]?.origin).toBe("AI-generated");
    expect(record["/images/a.webp"]?.hasLicence).toBe(false);
    expect(record["/images/a.webp"]?.links).toHaveLength(1);
    expect(record["/images/a.webp"]?.records.join(" ")).not.toContain("Model not recorded");
    expect(record["/images/b.webp"]?.origin).toBe("Unknown");
  });
  it("recognises the scoped OpenMoji licence without inferring an AI source", () => {
    const record = parseAssetRights("| `public/images/a.webp` | Origin: External source. OpenMoji; recorded licence: CC BY-SA 4.0. | [Evidence](https://example.org/credits). |")["/images/a.webp"];
    expect(record?.origin).toBe("External source");
    expect(record?.hasLicence).toBe(true);
  });
  it("exports a short AI source and records ChatGPT only when named", () => {
    const records = parseAssetRights([
      "| `public/images/a.webp` | AI-generated source sheet; AI tool: ChatGPT. |",
      "| `public/images/a.webp` | Origin: AI-generated. Owner-confirmed. |",
      "| `public/images/b.webp` | Origin: AI-generated. Tool unrecorded. |",
      "| `public/images/c.webp` | Origin: External source. | [Illustration](https://openclipart.org/detail/123/example). |",
    ].join("\n"));
    expect(getImageSource(records["/images/a.webp"])).toEqual({ source: "AI-generated image", aiTool: "ChatGPT" });
    expect(getImageSource(records["/images/b.webp"])).toEqual({ source: "AI-generated image", aiTool: "Not recorded" });
    expect(getImageSource(records["/images/c.webp"])).toEqual({ source: "OpenClipart", aiTool: "", url: "https://openclipart.org/detail/123/example" });
    expect(getImageSource()).toEqual({ source: "Source not recorded", aiTool: "" });
  });
});
