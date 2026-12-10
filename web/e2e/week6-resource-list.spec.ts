import { expect, test } from "@playwright/test";

const mockUrl = "**/week6/resources.json";
const sample = [
  { id: "r-001", code: "E-USB-C", name: "USB-C Adapter", isActive: true },
  { id: "r-002", code: "E-HDMI", name: "HDMI Cable", isActive: true },
  { id: "r-003", code: "E-OLD", name: "Legacy Charger", isActive: false },
];

test("แสดงสินค้าหลังโหลดสำเร็จ", async ({ page }) => {
  await page.route(mockUrl, (route) => route.fulfill({ json: sample }));
  await page.goto("/week6");
  await expect(page.getByText("กดปุ่มเพื่อโหลดรายการ")).toBeVisible();
  await page.getByRole("button", { name: "โหลดรายการ" }).click();
  for (const item of sample) {
    await expect(page.getByText(item.name)).toBeVisible();
  }
  await expect(page.getByText("E-USB-C — USB-C Adapter — พร้อมใช้งาน")).toBeVisible();
  await expect(page.getByText("E-OLD — Legacy Charger — ไม่พร้อมใช้งาน")).toBeVisible();
});

test("แสดงสถานะกำลังโหลดและปิดปุ่มชั่วคราวระหว่างรอข้อมูล", async ({ page }) => {
  let releaseRoute!: () => void;
  const gate = new Promise<void>((resolve) => {
    releaseRoute = resolve;
  });

  await page.route(mockUrl, async (route) => {
    await gate;
    await route.fulfill({ json: sample });
  });

  await page.goto("/week6");
  const loadButton = page.getByRole("button", { name: "โหลดรายการ" });
  await loadButton.click();

  await expect(page.getByRole("status")).toHaveText("กำลังโหลด...");
  await expect(loadButton).toBeDisabled();

  releaseRoute();
  await expect(page.getByText("USB-C Adapter")).toBeVisible();
  await expect(loadButton).toBeEnabled();
});

test("แสดงข้อความเมื่อรายการว่าง", async ({ page }) => {
  await page.route(mockUrl, (route) => route.fulfill({ json: [] }));
  await page.goto("/week6");
  await page.getByRole("button", { name: "โหลดรายการ" }).click();
  await expect(page.getByText("ไม่พบรายการ")).toBeVisible();
});

test("แสดง HTTP 404", async ({ page }) => {
  await page.route(mockUrl, (route) =>
    route.fulfill({ status: 404, body: "not found" }),
  );
  await page.goto("/week6");
  await page.getByRole("button", { name: "โหลดรายการ" }).click();
  await expect(page.getByRole("alert")).toContainText("404");
  await expect(page.getByRole("alert")).toHaveAttribute(
    "data-error-kind",
    "http",
  );
});

test("แยก network failure จาก HTTP error", async ({ page }) => {
  await page.route(mockUrl, (route) => route.abort());
  await page.goto("/week6");
  await page.getByRole("button", { name: "โหลดรายการ" }).click();
  await expect(page.getByRole("alert")).toContainText("เชื่อมต่อไม่ได้");
  await expect(page.getByRole("alert")).toHaveAttribute(
    "data-error-kind",
    "network",
  );
});

test("ปฏิเสธข้อมูลผิดรูปแบบ", async ({ page }) => {
  await page.route(mockUrl, (route) =>
    route.fulfill({
      json: [{ id: "bad", code: 7, name: "Bad row", isActive: true }],
    }),
  );
  await page.goto("/week6");
  await page.getByRole("button", { name: "โหลดรายการ" }).click();
  await expect(page.getByRole("alert")).toHaveAttribute(
    "data-error-kind",
    "invalid-data",
  );
  await expect(page.getByText("Bad row")).toHaveCount(0);
});

test("กดลองอีกครั้งหลังเกิดข้อผิดพลาดแล้วโหลดสำเร็จ", async ({ page }) => {
  let attempt = 0;
  await page.route(mockUrl, (route) => {
    attempt += 1;
    if (attempt === 1) {
      return route.fulfill({ status: 500, body: "server error" });
    }
    return route.fulfill({ json: sample });
  });

  await page.goto("/week6");
  await page.getByRole("button", { name: "โหลดรายการ" }).click();
  await expect(page.getByRole("alert")).toContainText("500");

  await page.getByRole("button", { name: "ลองอีกครั้ง" }).click();
  await expect(page.getByText("USB-C Adapter")).toBeVisible();
});
