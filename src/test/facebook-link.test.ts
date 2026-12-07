import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { BUSINESS } from "@/lib/site";

const FACEBOOK_URL = "https://www.facebook.com/share/1FPsRNGjAA/";
const OUTDATED = "https://www.facebook.com/p/Cleaning-Angels-61589612488675/";

const source = (file: string) =>
  readFileSync(path.resolve(process.cwd(), "src", file), "utf8");

const facebookAnchors = (file: string) =>
  source(file)
    .split("\n")
    .filter((line) => line.includes("BUSINESS.facebook"));

describe("Facebook destination", () => {
  it("points the shared social link at the client's current Facebook page", () => {
    expect(BUSINESS.facebook).toBe(FACEBOOK_URL);
  });

  it("keeps the outdated Facebook URL out of the site source", () => {
    for (const file of ["lib/site.ts", "components/site/SiteFooter.tsx", "routes/contact.tsx"]) {
      expect(source(file), `${file} must not link the old Facebook page`).not.toContain(OUTDATED);
    }
  });

  it("opens every Facebook button in a new tab from the shared constant", () => {
    for (const file of ["components/site/SiteFooter.tsx", "routes/contact.tsx"]) {
      const anchors = facebookAnchors(file);
      expect(anchors.length, `${file} must render a Facebook button`).toBeGreaterThan(0);
      for (const anchor of anchors) {
        expect(anchor).toContain('href={BUSINESS.facebook}');
        expect(anchor).toContain('target="_blank"');
        expect(anchor).toContain('rel="noopener noreferrer"');
      }
    }
  });
});
