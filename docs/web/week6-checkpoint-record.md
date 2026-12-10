# Week 6 — Checkpoint record

## 1. สรุปผลการตรวจ Actions

| Action / กรณีที่ตรวจ | ผลที่คาด | ผลตรวจจริง | สถานะ |
| --- | --- | --- | --- |
| Action 1: component plan | แยก Page outline กับ DOM map และอธิบายหน้าที่ Parent/Child ได้ | บันทึกครบใน `docs/web/week6-component-plan.md` | ผ่าน |
| Action 2: mock, validator และ `ResourceList` | มีไฟล์ครบ 4 รายการ แสดง 3 รายการ/รายการว่าง และ validator ปฏิเสธข้อมูลผิดหรือ `id` ซ้ำ | `bun test src/lib/week6/resource.test.ts` ผ่าน 5/5 (11 expect() calls) และ `ResourceList.svelte` ผ่าน `svelte-autofixer` | ผ่าน |
| Action 3: `/week6` success & loading | แสดงสถานะโหลด แล้วแสดงสินค้า 3 รายการ (`USB-C Adapter`, `HDMI Cable`, `Legacy Charger`) | ผ่านใน `week6-resource-list.spec.ts` (แสดง `กำลังโหลด...`, ปิดปุ่มระหว่างรอ และแสดงครบ 3 รายการ) | ผ่าน |
| Action 3: `/week6` empty | แสดง `ไม่พบรายการ` | ผ่านใน `week6-resource-list.spec.ts` (แสดง `ไม่พบรายการ`) | ผ่าน |
| Action 3: `/week6` HTTP 404 | แสดงข้อความ HTTP 404 (`data-error-kind="http"`) | ผ่านใน `week6-resource-list.spec.ts` (`role="alert"` มี `404` และ `data-error-kind="http"`) | ผ่าน |
| Action 3: `/week6` network failure | แจ้ง `เชื่อมต่อไม่ได้` (`data-error-kind="network"`) | ผ่านใน `week6-resource-list.spec.ts` (`role="alert"` มี `เชื่อมต่อไม่ได้` และ `data-error-kind="network"`) | ผ่าน |
| Action 3: `/week6` invalid data | แจ้งข้อมูลผิด (`data-error-kind="invalid-data"`) และไม่แสดงรายการที่ผิด | ผ่านใน `week6-resource-list.spec.ts` (`data-error-kind="invalid-data"` และ `Bad row` count = 0) | ผ่าน |
| `bun run check` | `eslint`, `svelte-check`, `vite build` และ `playwright test` ผ่าน | ผ่านทั้งหมด (`eslint .` 0 errors, `svelte-check` 0 errors/warnings, Playwright `21 passed (4.7s)`) | ผ่าน |

## 2. บันทึกผลรายสมาชิก

| สมาชิกจริง | สิ่งที่อธิบายหรือทดลอง | ผลตรวจจริง | สถานะ |
| --- | --- | --- | --- |
| คิมหันต์ 21 | อธิบายหน้าที่ Parent/Child, props (`items`, `emptyText`), key (`item.id`), และความต่างของ HTTP error / network failure / invalid data | รัน `bun test src/lib/week6/resource.test.ts` (5 pass), `svelte-autofixer` (0 issues), และ `bun run check` (21 passed, exit code 0) | ผ่าน |

## 3. ผลรันคำสั่งตรวจสอบจริงใน `web/`

- **Red (ก่อนจัดตำแหน่งและแก้โค้ด):**
  - `bun test src/lib/week6/resource.test.ts` ล้มเหลว (`Cannot find module './resource'`) เพราะไฟล์เดิมอยู่ผิดโฟลเดอร์ที่ `web/src/lib/resource.ts`
  - `bun run lint` ล้มเหลว 3 errors (`ResourceList.svelte` มีโค้ดตัวอย่างซ้อนกัน 2 `<script>`, `week6/+page.svelte` เรียก `Response`/`fetch` ตรง ๆ)
  - `bun run typecheck` ล้มเหลว 12 errors
- **Svelte Autofixer:**
  - `bunx --bun @sveltejs/mcp@0.1.26 svelte-autofixer ./src/lib/week6/ResourceList.svelte --svelte-version 5` → `issues: []`, `suggestions: []`
  - `bunx --bun @sveltejs/mcp@0.1.26 svelte-autofixer ./src/routes/week6/+page.svelte --svelte-version 5` → `issues: []`, `suggestions: []`
- **Green (หลังแก้ไขครบทั้งหมด):**
  - `bun test src/lib/week6/resource.test.ts` → `5 pass, 0 fail` (11 expect() calls)
  - `bun run check` (`eslint . && svelte-kit sync && svelte-check && vite build && playwright test`) → `0 errors, 0 warnings`, **`21 passed (4.7s)`** (รวม `week6-resource-list.spec.ts` 7 tests)

## 4. คำอธิบายรายบุคคล (ตอบคำถามประจำ Actions)

- **Page outline ต่างจาก DOM map อย่างไร:** Page outline บอกลำดับสิ่งที่ผู้ใช้เห็นและทำบนหน้าเว็บ (หัวข้อ → ปุ่มโหลด → สถานะ → รายการ) ส่วน DOM map ระบุโครงสร้างและลำดับชั้นของ HTML element (`main` ครอบ `h1`, `button`, `p`, `ul`; `ul` ครอบ `li`)
- **เหตุใด Parent จึงโหลดข้อมูลและจัดการ state ส่วน Child รับผ่าน props:** เพื่อให้ `ResourceList` ทำหน้าที่แสดงผลอย่างเดียวและนำไปใช้ซ้ำได้ง่าย ไม่ต้องผูกติดกับ URL หรือการจัดการ loading/error; เมื่อข้อมูลว่าง Parent ตั้ง state เป็น `empty` แล้วส่ง `items={[]}` กับ `emptyText="ไม่พบรายการ"` ให้ Child แสดงข้อความแทน
- **เหตุใดจึงใช้ `item.id` เป็น key ใน `{#each}`:** เมื่อรายการมีการเพิ่ม ลบ หรือเปลี่ยนลำดับ `item.id` ที่คงที่และไม่ซ้ำช่วยให้ Svelte จับคู่ข้อมูลเดิมกับ DOM เดิมได้ถูกต้อง ต่างจาก index ที่เปลี่ยนตามตำแหน่ง
- **HTTP error, network failure และ invalid data ต่างกันอย่างไร:** HTTP error (เช่น 404) ได้รับ `Response` จาก server โดย `response.ok` เป็น `false`; network failure ไม่มี HTTP response กลับมาจึงเข้า `catch` ของ `fetch`; ส่วน invalid data คือได้ JSON มาแล้วแต่ไม่ผ่านการตรวจรูปแบบและชนิดข้อมูลของ `isResourceList`
- **ข้อจำกัด:** ชุดฝึกนี้ใช้ข้อมูลจำลองฝั่ง Web (`/week6/resources.json`) ยังไม่ได้ยืนยันการเชื่อมต่อกับ Microservice API จริง
