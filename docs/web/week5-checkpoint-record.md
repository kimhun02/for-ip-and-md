# Week 5 — Web Checkpoint Record

## 1. บันทึกผลรายคน (Action 1–3)

| ชื่อ/รหัสผู้เรียน | Act 1: อธิบาย user flow และกรณีผิดพลาด | Act 2: อธิบาย async/fetch/type | Act 3: แยก HTTP/network error | สถานะ/สิ่งที่ต้องแก้ |
| --- | --- | --- | --- | --- |
| คิมหันต์ 21 | เลือกห้องและเวลา → ส่งคำขอ → เห็นผลการจอง; เวลาทับ: หน้าเว็บแจ้งให้เลือกเวลาอื่น และบริการตรวจเวลาทับกับรายการที่ยืนยันแล้วก่อนยืนยัน | ใช้ `async function loadCatalog()` และ `await globalThis.fetch("/week5/catalog.json")` รอ `Response`, ตรวจ `response.ok` แล้วอ่าน body ด้วย `await response.json()`; `as CatalogItem[]` เป็น type assertion ที่ไม่ตรวจชนิดข้อมูลจริงตอน runtime | ตรวจครบ 4 กรณี: HTTP 404 ยังได้ `Response` (`response.ok === false`) จึงตรวจด้วย `!response.ok`; ส่วนเชื่อมต่อไม่ได้ไม่มี HTTP response ทำให้ `fetch` reject เข้า `catch` | ผ่าน Action 1–3 |

## 2. บันทึกผลทดสอบหน้าฝึก `/week5` ทั้ง 4 กรณี (Action 3)

| กรณี | Status ที่พบ | ผลบนหน้าเว็บ | ผลตรวจ/สิ่งที่ต้องแก้ |
| --- | --- | --- | --- |
| โหลดสำเร็จ | `200` | `สมุด: 12900 สตางค์` และ `ปากกา: 2500 สตางค์` | ผ่าน (ตรวจผ่าน `web/e2e/week5-fetch.spec.ts` และ Chromium กับ `/week5/catalog.json` จริง) |
| ข้อมูลว่าง | `200` | `ไม่มีรายการใน mock` | ผ่าน (ตรวจใน Chromium บน `/week5` เมื่อจำลอง response `[]`) |
| ไฟล์ไม่พบ (404) | `404` | `HTTP error: 404` | ผ่าน (ตรวจใน Chromium บน `/week5` เมื่อจำลอง HTTP 404) |
| เชื่อมต่อไม่ได้ | ไม่มี HTTP response | `ไม่มี HTTP response หรืออ่าน JSON ไม่ได้; ตรวจ Network panel` | ผ่าน (ตรวจใน Chromium บน `/week5` เมื่อจำลอง `connectionrefused`) |

## 3. ผลรันคำสั่งตรวจสอบจริงใน `web/`

- **`bun build ./src/week4/cart.ts --target browser --outdir ./static/week2`**: สำเร็จ (`cart.js 4.14 KB`)
- **`bunx --bun @sveltejs/mcp@0.1.26 svelte-autofixer ./src/routes/week5/+page.svelte --svelte-version 5`**: ผ่าน (`issues: []`, `suggestions: []`)
- **Red (ก่อนแก้ `week2/index.html`, `cart.ts`, `week5/+page.svelte`):** `bun run test:e2e -- e2e/week3-layout.spec.ts e2e/week4-cart.spec.ts e2e/week5-fetch.spec.ts` ล้มเหลวตามคาด 6 tests (ผ่าน 2 tests) เพราะยังไม่มี input/cart Week 4 และหน้า `/week5`
- **Green (`bun run check` หลังแก้ครบทั้งหมด):**
  - `eslint .` — ผ่าน (0 errors, 0 warnings)
  - `svelte-kit sync && svelte-check --tsconfig ./tsconfig.json` — ผ่าน (`svelte-check found 0 errors and 0 warnings`)
  - `vite build` — ผ่าน (SSR และ client build สำเร็จ)
  - `playwright test` — **`14 passed (4.9s)`** ครบทั้ง 5 ไฟล์ (`starter.spec.ts` 3, `week2-form.spec.ts` 3, `week3-layout.spec.ts` 3, `week4-cart.spec.ts` 4, `week5-fetch.spec.ts` 1)

## 4. คำอธิบายรายบุคคล (สำหรับตอบคำถามท้ายกิจกรรม)

- **บรรทัดที่รอ response และอ่าน JSON:** `const response = await globalThis.fetch(catalogUrl);` รอ `Response` จากเซิร์ฟเวอร์ แล้วตรวจ `if (!response.ok)` ก่อน จากนั้น `await response.json()` รออ่าน body เป็นข้อมูล JSON
- **ข้อจำกัดของ `as CatalogItem[]`:** เป็นเพียงการบอก TypeScript ตอนตรวจ type ให้มองข้อมูลเป็นชนิด `CatalogItem[]` แต่ไม่ได้ตรวจชื่อ field หรือชนิดข้อมูลจริงขณะรัน (runtime) จึงต้องเทียบ `web/static/week5/catalog.json` กับ type ด้วยตนเอง
- **ความต่างระหว่าง HTTP 404 กับเชื่อมต่อไม่ได้:** กรณี 404 เซิร์ฟเวอร์ตอบกลับแล้วจึงมี `Response` ที่ `response.ok` เป็น `false` (`fetch` ไม่โยน error เข้า `catch` อัตโนมัติ) ส่วนกรณีเชื่อมต่อไม่ได้ไม่มี HTTP response กลับมาเลย `fetch` จึง reject และเข้า `catch`
