import { describe, expect, test } from "bun:test";
import { isResourceList } from "./resource";

describe("week7 isResourceList", () => {
  test("accepts the Week 7 mock resources list with priceSatang, without priceSatang, and an empty array", () => {
    expect(
      isResourceList([
        {
          id: "res-201",
          code: "Notebook-01",
          name: "Notebook",
          priceSatang: 12900,
          isActive: true,
        },
        {
          id: "res-202",
          code: "Pen-02",
          name: "Pen",
          priceSatang: 2500,
          isActive: true,
        },
      ]),
    ).toBe(true);
    expect(
      isResourceList([
        { id: "res-201", code: "Notebook-01", name: "Notebook", isActive: true },
      ]),
    ).toBe(true);
    expect(isResourceList([])).toBe(true);
  });

  test("rejects non-arrays, null items, arrays as items, and duplicate ids", () => {
    expect(isResourceList(null)).toBe(false);
    expect(isResourceList({})).toBe(false);
    expect(isResourceList([null])).toBe(false);
    expect(isResourceList([[]])).toBe(false);
    expect(
      isResourceList([
        { id: "res-201", code: "Notebook-01", name: "Notebook", isActive: true },
        { id: "res-201", code: "Pen-02", name: "Pen", isActive: true },
      ]),
    ).toBe(false);
  });

  test("rejects wrong field types, blank required strings, and invalid priceSatang", () => {
    expect(
      isResourceList([
        { id: "bad", code: "BAD", name: "Broken", isActive: "yes" },
      ]),
    ).toBe(false);
    expect(
      isResourceList([
        { id: 123, code: "BAD", name: "Broken", isActive: true },
      ]),
    ).toBe(false);
    expect(
      isResourceList([
        { id: "bad", code: "BAD", isActive: true },
      ]),
    ).toBe(false);
    expect(
      isResourceList([
        { id: "  ", code: "Notebook-01", name: "Notebook", isActive: true },
      ]),
    ).toBe(false);
    expect(
      isResourceList([
        { id: "res-201", code: " ", name: "Notebook", isActive: true },
      ]),
    ).toBe(false);
    expect(
      isResourceList([
        { id: "res-201", code: "Notebook-01", name: "", isActive: true },
      ]),
    ).toBe(false);
    expect(
      isResourceList([
        {
          id: "res-201",
          code: "Notebook-01",
          name: "Notebook",
          priceSatang: "12900",
          isActive: true,
        },
      ]),
    ).toBe(false);
    expect(
      isResourceList([
        {
          id: "res-201",
          code: "Notebook-01",
          name: "Notebook",
          priceSatang: -1,
          isActive: true,
        },
      ]),
    ).toBe(false);
    expect(
      isResourceList([
        {
          id: "res-201",
          code: "Notebook-01",
          name: "Notebook",
          priceSatang: 12.5,
          isActive: true,
        },
      ]),
    ).toBe(false);
  });
});
