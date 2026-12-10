import { describe, expect, test } from "bun:test";
import { isResourceList } from "./resource";

describe("isResourceList", () => {
  test("accepts a valid list of resources", () => {
    const sample = [
      { id: "r-001", code: "E-USB-C", name: "USB-C Adapter", isActive: true },
      { id: "r-002", code: "E-HDMI", name: "HDMI Cable", isActive: true },
      { id: "r-003", code: "E-OLD", name: "Legacy Charger", isActive: false },
    ];

    expect(isResourceList(sample)).toBe(true);
  });

  test("accepts an empty array", () => {
    expect(isResourceList([])).toBe(true);
  });

  test("rejects non-arrays and null items", () => {
    expect(isResourceList(null)).toBe(false);
    expect(isResourceList({})).toBe(false);
    expect(isResourceList([null])).toBe(false);
  });

  test("rejects invalid field types and blank required strings", () => {
    expect(
      isResourceList([
        { id: "A", code: "P01", name: "สมุด", isActive: "yes" },
      ]),
    ).toBe(false);

    expect(
      isResourceList([
        { id: "bad", code: 7, name: "Bad row", isActive: true },
      ]),
    ).toBe(false);

    expect(
      isResourceList([
        { id: "  ", code: "P01", name: "สมุด", isActive: true },
      ]),
    ).toBe(false);

    expect(
      isResourceList([
        { id: "A", code: "", name: "สมุด", isActive: true },
      ]),
    ).toBe(false);

    expect(
      isResourceList([
        { id: "A", code: "P01", name: "   ", isActive: true },
      ]),
    ).toBe(false);
  });

  test("rejects duplicate ids", () => {
    expect(
      isResourceList([
        { id: "r-001", code: "E-USB-C", name: "USB-C Adapter", isActive: true },
        { id: "r-001", code: "E-HDMI", name: "HDMI Cable", isActive: true },
      ]),
    ).toBe(false);
  });
});
