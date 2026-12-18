import { describe, expect, test } from "bun:test";
import { isResourceList } from "./resource";

describe("week7 isResourceList", () => {
  test("accepts the Week 7 mock resources list and an empty array", () => {
    expect(
      isResourceList([
        { id: "res-201", code: "ADP-USB-C-01", name: "USB-C Adapter", isActive: true },
        { id: "res-202", code: "KBD-WL-02", name: "Wireless Keyboard", isActive: true },
      ]),
    ).toBe(true);
    expect(isResourceList([])).toBe(true);
  });

  test("rejects non-arrays, null items, and arrays as items", () => {
    expect(isResourceList(null)).toBe(false);
    expect(isResourceList({})).toBe(false);
    expect(isResourceList([null])).toBe(false);
    expect(isResourceList([[]])).toBe(false);
  });

  test("rejects wrong field types", () => {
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
  });
});
