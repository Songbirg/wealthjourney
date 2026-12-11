import { describe, expect, it } from "vitest";
import { CONTACT, PRACTICE_AREAS, TEAM, NEWS, NAV } from "@/lib/site";

// The brief is a faithful recreation of delberg.co.za with no invented content,
// so these assert the values taken from the original site.
describe("Delberg content fidelity", () => {
  it("carries the ten practice areas in the original navigation order", () => {
    expect(PRACTICE_AREAS.map((area) => area.title)).toEqual([
      "Property Law and Conveyancing",
      "Corporate Debt Collections",
      "Commercial and General Litigation",
      "Banking and Finance Litigation",
      "Commercial Law",
      "Corporate Law",
      "Competition Law",
      "Estate and Trust Services",
      "Antenuptial Contracts",
      "Mediation Law",
    ]);
  });

  it("gives every practice area real copy and at least one contact", () => {
    for (const area of PRACTICE_AREAS) {
      expect(area.blurb.length).toBeGreaterThan(20);
      expect(area.blocks.length).toBeGreaterThan(0);
      expect(area.people.length).toBeGreaterThan(0);
    }
  });

  it("shows the firm's real contact details", () => {
    expect(CONTACT.address).toBe(
      "Summit Place Office Park, Building 2, 221 Garsfontein Road, Menlyn, Pretoria",
    );
    expect(CONTACT.phone).toBe("(012) 361 5001");
    expect(CONTACT.email).toBe("office@delberg.co.za");
  });

  it("links the bond calculator to the original external tool", () => {
    expect(CONTACT.calculator).toBe("https://www.delberg.bondcalculatoronline.co.za/");
    expect(NAV.find((item) => item.label === "Bond Calculator")).toBeDefined();
  });

  it("groups the team under the four role sections of the original page", () => {
    expect([...new Set(TEAM.map((m) => m.role))].sort()).toEqual([
      "Associates",
      "Directors",
      "Professional Assistants",
      "Senior Associates",
    ]);
    for (const member of TEAM) {
      expect(member.bio.length).toBeGreaterThan(40);
    }
  });

  it("points every news item at a real article with a date", () => {
    expect(NEWS.length).toBeGreaterThan(20);
    for (const item of NEWS) {
      expect(item.url).toMatch(/^https:\/\/delberg\.co\.za\/\d{4}\/\d{2}\/\d{2}\//);
      expect(item.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });
});
