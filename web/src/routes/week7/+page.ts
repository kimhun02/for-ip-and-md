import type { PageLoad } from "./$types";
import { isResourceList } from "../../lib/week7/resource";
import type { Resource } from "../../lib/week7/resource";

export type Week7LoadData = {
  state: "ready" | "empty" | "http-error" | "network-error" | "invalid-data";
  resources: Resource[];
  message: string;
};

export const load: PageLoad = async ({ fetch }): Promise<Week7LoadData> => {
  try {
    const response = await fetch("/week7/resources.json");

    if (!response.ok) {
      return {
        state: "http-error",
        resources: [],
        message: "HTTP " + response.status,
      };
    }

    const payload: unknown = await response.json();

    if (!isResourceList(payload)) {
      return {
        state: "invalid-data",
        resources: [],
        message: "ข้อมูลตัวอย่างไม่ตรงรูปแบบ",
      };
    }

    return {
      state: payload.length === 0 ? "empty" : "ready",
      resources: payload,
      message: "",
    };
  } catch {
    return {
      state: "network-error",
      resources: [],
      message: "โหลดข้อมูลตัวอย่างไม่สำเร็จ",
    };
  }
};
