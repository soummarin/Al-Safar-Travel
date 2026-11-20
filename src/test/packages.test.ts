import { describe, it, expect } from "vitest";
import { packages } from "@/data/packages";

describe("Umrah Packages Data", () => {
  it("should contain at least 4 curated packages", () => {
    expect(packages.length).toBeGreaterThanOrEqual(4);
  });

  it("should have valid ids, positive prices and non-empty services for each package", () => {
    packages.forEach((pkg) => {
      expect(pkg.id).toBeTruthy();
      expect(pkg.name).toBeTruthy();
      expect(pkg.price).toBeGreaterThan(0);
      expect(pkg.duration).toBeTruthy();
      expect(pkg.hotel).toBeTruthy();
      expect(pkg.transport).toBeTruthy();
      expect(pkg.services.length).toBeGreaterThan(0);
    });
  });

  it("should have at least one featured package", () => {
    const featured = packages.filter((p) => p.featured);
    expect(featured.length).toBeGreaterThanOrEqual(1);
  });
});
