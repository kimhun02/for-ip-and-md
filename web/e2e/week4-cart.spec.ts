import { expect, test } from "@playwright/test";

test("เพิ่มสองชิ้นแล้วลบออกทีละชิ้น", async ({ page }) => {
  await page.goto("/week2/index.html");

  await page.locator("#quantity-notebook").fill("2");
  await page.locator('button[data-add-product="notebook"]').click();
  await expect(page.locator("#cart-count")).toHaveText("2");

  await page.locator("#quantity-notebook").fill("1");
  await page.locator('button[data-add-product="notebook"]').click();
  await expect(page.locator("#cart-count")).toHaveText("3");

  await page.locator('button[data-remove-product="notebook"]').click();
  await expect(page.locator("#cart-count")).toHaveText("2");

  await page.locator('button[data-remove-product="notebook"]').click();
  await page.locator('button[data-remove-product="notebook"]').click();
  await expect(page.locator("#cart-count")).toHaveText("0");
  await expect(page.locator("#cart-empty")).toBeVisible();
});

test("จำนวนผิดไม่เปลี่ยนตะกร้าและแสดงข้อผิดพลาด", async ({ page }) => {
  await page.goto("/week2/index.html");

  for (const value of ["", "0", "1.5", "100"]) {
    await page.locator("#quantity-notebook").fill(value);
    await page.locator('button[data-add-product="notebook"]').click();
    await expect(page.locator("#cart-count")).toHaveText("0");
    await expect(page.locator("#error-notebook")).toHaveText(
      "ใส่จำนวนเต็ม 1–99 ชิ้น",
    );
  }
});

test("มีสมุด 98 ชิ้น แล้วกดเพิ่มอีก 2 ชิ้นไม่เปลี่ยนตะกร้า", async ({ page }) => {
  await page.goto("/week2/index.html");

  await page.locator("#quantity-notebook").fill("98");
  await page.locator('button[data-add-product="notebook"]').click();
  await expect(page.locator("#cart-count")).toHaveText("98");

  await page.locator("#quantity-notebook").fill("2");
  await page.locator('button[data-add-product="notebook"]').click();
  await expect(page.locator("#cart-count")).toHaveText("98");
  await expect(page.locator("#error-notebook")).toHaveText(
    "จำนวนรวมต่อสินค้าในตะกร้าต้องไม่เกิน 99 ชิ้น",
  );
});

test("reload หน้าแล้ว cart กลับว่าง", async ({ page }) => {
  await page.goto("/week2/index.html");

  await page.locator("#quantity-notebook").fill("2");
  await page.locator('button[data-add-product="notebook"]').click();
  await expect(page.locator("#cart-count")).toHaveText("2");

  await page.reload();
  await expect(page.locator("#cart-count")).toHaveText("0");
  await expect(page.locator("#cart-empty")).toBeVisible();
});
