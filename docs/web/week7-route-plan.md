# แผนหน้าเว็บ Week 7

## Route plan

| URL | ไฟล์หน้า | เมนูร่วม / layout | แหล่งข้อมูล | สิ่งที่คาดว่าเห็น |
| --- | --- | --- | --- | --- |
| `/week7` | `web/src/routes/week7/+page.svelte` | `web/src/routes/week7/+layout.svelte` | `web/static/week7/resources.json` (โหลดผ่าน `web/src/routes/week7/+page.ts`) | เมนูร่วม (ลิงก์ขีดเส้นใต้สีน้ำเงิน `#0000ee`), ปุ่มทดลองเข้าสู่ระบบ/ออกจากระบบ, และรายการสินค้า (`Notebook` `Notebook-01` `12900` `พร้อมใช้งาน`, `Pen` `Pen-02` `2500` `พร้อมใช้งาน`) หรือข้อความเมื่อว่าง/ผิดพลาด |
| `/week7/account` | `web/src/routes/week7/account/+page.svelte` | `web/src/routes/week7/+layout.svelte` | ไม่มีข้อมูลรายการ | เมนูร่วม, ชื่อหน้า `หน้า account preview`, และข้อความว่าเปิด URL ได้โดยตรงโดยไม่มี authorization check |

## Page outline

- `/week7`: เมนูร่วม (`หน้าทรัพยากร`, `หน้าบัญชีตัวอย่าง`) → หัวข้อ `ทรัพยากรตัวอย่าง` → คำอธิบายขอบเขต mock → ปุ่มและข้อความสถานะ demo login/logout → หัวข้อ `รายการ` → รายการทรัพยากร (`name`, `code`, `priceSatang` ถ้ามี, และสถานะ `พร้อมใช้งาน`/`ปิดใช้งาน`) หรือข้อความว่าง/ข้อผิดพลาด → หมายเหตุข้อจำกัดของ demo login
- `/week7/account`: เมนูร่วม (`หน้าทรัพยากร`, `หน้าบัญชีตัวอย่าง`) → หัวข้อ `หน้า account preview` → ข้อความอธิบายว่าเปิด URL ได้โดยตรงและไม่มีข้อมูลส่วนบุคคลหรือ authorization check

## DOM map

- `+layout.svelte`: `nav.week7-nav[aria-label="เมนูตัวอย่าง Week 7"]` ครอบลิงก์ `a[href="/week7"]` และ `a[href="/week7/account"]` ตามด้วย `{@render children()}` พร้อม scoped `<style>` ใช้ `all: revert` เฉพาะ route ภายใต้ `week7` เพื่อคืนการแสดงผลมาตรฐานของเบราว์เซอร์ (พื้นขาว ตัวอักษรและระยะห่างเริ่มต้นของเบราว์เซอร์ ลิงก์ขีดเส้นใต้สี `#0000ee` ปุ่มและ bullet ของ `ul`) โดยไม่กระทบหน้า `/`
- `/week7`: `main` ครอบ `h1`, `p` (ขอบเขต mock), `button` (`เข้าสู่ระบบตัวอย่าง` / `ออกจากระบบตัวอย่าง`), `p[role="status"]`, `h2`, รายการ `ul > li` (ภายในมี `strong` แสดง `name`, `span` แสดง `code`, `span` แสดง `priceSatang` เมื่อมีค่า และ `span` แสดงสถานะ `พร้อมใช้งาน` / `ปิดใช้งาน`; หรือ `p` เมื่อว่าง; หรือ `p[role="alert"]` เมื่อผิดพลาด), และ `p` (ข้อจำกัด demo login)
- `/week7/account`: `main` ครอบ `h1` และ `p` 2 ย่อหน้า

## คำอธิบายแผน

- หน้าบัญชีอยู่ในโฟลเดอร์ใด: `/week7/account` มาจากโฟลเดอร์ย่อย `account` ภายใต้ `web/src/routes/week7` (ไฟล์ `web/src/routes/week7/account/+page.svelte`)
- เหตุใดเมนูจึงอยู่ใน layout: เมนูอยู่ใน `web/src/routes/week7/+layout.svelte` เพื่อให้ทั้งหน้า `/week7` และหน้าย่อย `/week7/account` ใช้แถบนำทางและการคืนค่า style มาตรฐานของเบราว์เซอร์ชุดเดียวกันโดยไม่ต้องเขียนซ้ำในแต่ละ `+page.svelte`
- ข้อจำกัด: ปุ่มเข้าสู่ระบบ/ออกจากระบบตัวอย่างเปลี่ยนเฉพาะ `$state` ในหน้าจอ ยังไม่ได้สร้าง session หรือตรวจสิทธิ์ฝั่ง server/API และยังไม่ได้เชื่อม Microservice API

## Action 2 — ผลการตรวจ

| กรณีที่ตรวจ | ผลที่คาด | ผลที่ตรวจจริง | สถานะ |
| --- | --- | --- | --- |
| หน้า `/week7` | แสดงเมนูร่วมและรายการ (`Notebook Notebook-01 12900 พร้อมใช้งาน`, `Pen Pen-02 2500 พร้อมใช้งาน`) ในรูปแบบ HTML มาตรฐาน | เห็นเมนูร่วม `หน้าทรัพยากร` / `หน้าบัญชีตัวอย่าง` (ลิงก์ขีดเส้นใต้สีน้ำเงิน `#0000ee`), ปุ่มทดลอง, และรายการ `Notebook Notebook-01 12900 พร้อมใช้งาน` กับ `Pen Pen-02 2500 พร้อมใช้งาน` แบบมี bullet | ผ่าน |
| ข้อมูลว่าง | แสดงข้อความ `ไม่พบ resources ใน mock` | แสดงข้อความ `ไม่พบ resources ใน mock` (ตรวจเมื่อ mock เป็น `[]` และไม่มี `listitem` หรือ `alert`) | ผ่าน |
| ข้อมูลผิดรูปแบบ | แสดงข้อความ `ข้อมูลตัวอย่างไม่ตรงรูปแบบ` | แสดงข้อความ `ข้อมูลตัวอย่างไม่ตรงรูปแบบ` ใน `role="alert"` และไม่แสดง `Broken` | ผ่าน |
| เปิดหน้าบัญชีโดยตรง | แสดงหน้าบัญชีตัวอย่าง (`หน้า account preview`) | เปิด `/week7/account` ได้โดยตรง แสดงหัวข้อ `หน้า account preview` และข้อความ `ไม่มี authorization check` | ผ่าน |

- อธิบาย load, การตรวจข้อมูล และข้อจำกัด demo: `web/src/routes/week7/+page.ts` ใช้ universal `load` (`fetch('/week7/resources.json')`) ซึ่งทำงานได้ทั้งบน server เมื่อเปิดหน้าครั้งแรกและใน browser เมื่อเปลี่ยนหน้าจากเมนู, ตรวจชนิดและโครงสร้าง JSON ด้วย `isResourceList` จาก `web/src/lib/week7/resource.ts` (ตรวจ `id`, `code`, `name` ไม่ว่างหลัง trim, `isActive` เป็น boolean, `priceSatang` เป็นจำนวนเต็มที่ไม่ติดลบเมื่อมีค่า, และห้าม `id` ซ้ำ; รัน `bun test src/lib/week7/resource.test.ts` ผ่าน 3/3 และรวม `week6` + `week7` 8/8), และปุ่มเข้าสู่ระบบ/ออกจากระบบตัวอย่างเปลี่ยนเพียง `$state(false/true)` บนหน้าจอเท่านั้น ยังไม่มี session หรือการตรวจสิทธิ์จริงบน server/API

## Action 3 — ผลการทดสอบ

- วันที่ตรวจ: `2026-12-21`
- คำสั่ง:
  - Red (ก่อนอัปเดต validator, mock และหน้าเว็บ): `bun test src/lib/week7/resource.test.ts` (`1 pass, 2 fail`: กรณี `id` ซ้ำและ `id` ว่างล้มเหลว) และ `bun run test:e2e -- e2e/week7-routing-load.spec.ts` (`loads layout and resources from the Web mock` ล้มเหลวเพราะยังแสดงข้อมูลเดิม)
  - Svelte Autofixer: `bunx --bun @sveltejs/mcp@0.1.26 svelte-autofixer` บน `+layout.svelte`, `+page.svelte` และ `account/+page.svelte` (`issues: []`, `suggestions: []`)
  - Green (ใน `web/`): `bun test src/lib/week6/resource.test.ts src/lib/week7/resource.test.ts` และ `bun run check` (`eslint .`, `svelte-kit sync && svelte-check`, `vite build`, `playwright test`)
- ผลที่คาด: unit tests ผ่านทั้งหมด, `eslint` และ `svelte-check` ไม่มี error/warning, และ E2E `week7-routing-load.spec.ts` ผ่านครบ 8 กรณี
- ผลจริง:
  - `bun test src/lib/week6/resource.test.ts src/lib/week7/resource.test.ts` → `8 pass, 0 fail (28 expect() calls)`
  - `bun run check` → `eslint .` ผ่าน (0 errors), `svelte-check` ผ่าน (`0 errors and 0 warnings`), `vite build` สำเร็จ, Playwright `29 passed (6.8s)` (รวม `week7-routing-load.spec.ts` ครบทั้ง 8 กรณี), exit code `0`
- คำตอบเรื่องการเปิด account โดยตรง: `/week7/account` เป็นหน้าตัวอย่างที่ตั้งใจให้เปิดตรงได้โดยไม่มีข้อมูลส่วนบุคคล การเปิดหน้าได้หรือการซ่อนปุ่มบนหน้าจอไม่ใช่การตรวจสิทธิ์จริง ระบบจริงต้องให้ server/API ตรวจ session และบทบาทก่อนส่งข้อมูลหรืออนุญาตให้เข้าถึงทรัพยากรที่ต้องป้องกัน

## คำตอบตรวจความเข้าใจรายบุคคล

1. **URL `/week7/account` ตรงกับไฟล์ใด และ `+layout.svelte` ใช้ทำอะไร?**
   ตรงกับ `web/src/routes/week7/account/+page.svelte` ส่วน `web/src/routes/week7/+layout.svelte` ใช้กำหนดโครงสร้าง เมนูร่วม และการคืนค่า style มาตรฐานของเบราว์เซอร์ให้ `/week7` และ route ย่อยทั้งหมดภายใต้โฟลเดอร์ `week7` แล้วแสดงเนื้อหาแต่ละหน้าผ่าน `{@render children()}`
2. **`+page.ts` โหลดข้อมูลที่ใด เมื่อเปิดหน้าครั้งแรกและเมื่อเปลี่ยนหน้าภายในเว็บ?**
   `+page.ts` เป็น universal load จึงทำงานได้ทั้งบน server ระหว่าง SSR เมื่อเปิด `/week7` โดยตรงครั้งแรก และทำงานใน browser เมื่อเปลี่ยนหน้าจาก `/week7/account` มาที่ `/week7` ผ่านลิงก์ (ดังนั้นการทดสอบด้วย `page.route` จึงต้องเปิด `/week7/account` แล้วคลิกลิงก์เพื่อดักคำขอฝั่ง browser)
3. **ทำไมต้องตรวจรูปแบบข้อมูล JSON ก่อนนำมาแสดง?**
   เพราะ TypeScript type (`Resource`) ช่วยตรวจตอนพัฒนาเท่านั้น ไม่ได้ตรวจข้อมูล JSON จริงขณะรัน จึงต้องตรวจด้วย `isResourceList` (รวมถึงตรวจช่องว่างหลัง trim, `priceSatang` เมื่อมีค่า และ `id` ซ้ำ) เพื่อป้องกันข้อมูลผิดชนิดหลุดไป render บนหน้าเว็บ
4. **ทำไมปุ่มเข้าสู่ระบบตัวอย่างและการซ่อนปุ่มจึงยังไม่ใช่การตรวจสิทธิ์จริง?**
   เพราะค่า `$state(false/true)` อยู่ในหน่วยความจำฝั่ง browser เท่านั้น รีโหลดแล้วหาย และไม่ป้องกันการเข้า URL `/week7/account` หรือการเรียก API โดยตรง ต้องให้ server/API ตรวจ session และสิทธิ์เสมอ

## ประยุกต์กับโครงงาน

- Route ที่เลือก: `/products` (ชุดฝึก/โครงงาน `mini-ecommerce` กลุ่ม 8 Heilodor)
- ผู้ใช้: ผู้ซื้อ (`buyer`)
- หน้าจอและข้อมูล: แสดงรายการสินค้าอุปกรณ์เครื่องเขียน/คอมพิวเตอร์ตัวอย่างจาก Web-owned mock (`Notebook`, `Pen`, รหัส, ราคาเป็นสตางค์ และสถานะความพร้อม) พร้อมสถานะ UI ระหว่างรอ/ว่าง/ผิดพลาด
- ข้อจำกัด: ยังไม่มีการตรวจสิทธิ์หรือ session ฝั่ง server/API และ UI ที่ซ่อนปุ่มหรือเปิด route ได้ไม่ใช่การป้องกันข้อมูลจริง
