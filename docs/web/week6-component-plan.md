# Week 6 — Component plan

- Group: กลุ่ม 8 Heilodor (คิมหันต์ 21)
- Practice: mini-ecommerce
- Page outline: หัวข้อ → ปุ่มโหลด → ข้อความสถานะ → รายการสินค้า
- DOM map: `main` ครอบ `h1`, `button`, `p` (สถานะ/แจ้งเตือน) และ `ul`; `ul` ครอบ `li` (รายการสินค้าแต่ละรายการ)
- Parent responsibility: โหลด `/week6/resources.json`, ตรวจข้อมูลด้วย `isResourceList`, จัดการ state (`idle`, `loading`, `ready`, `empty`, `error`), และส่ง props (`items`, `emptyText`) ให้ Child
- Child responsibility: รับ props (`items`, `emptyText`) และแสดงรายการสินค้าด้วย `{#each items as item (item.id)}` หรือข้อความเมื่อรายการว่าง โดยไม่เรียก `fetch` เอง
- Props: `items` (`Resource[]`), `emptyText` (`string`, ค่าเริ่มต้น `'ไม่พบรายการ'`)
- States users can see: `idle`, `loading`, `ready`, `empty`, `error` (`http`, `network`, `invalid-data`)
- Accessibility notes: ปุ่มมีข้อความชัดเจน (`โหลดรายการ`, `ลองอีกครั้ง`), ปิดปุ่มระหว่าง `loading`, ข้อความกำลังโหลดใช้ `role="status"`, และข้อความผิดพลาดใช้ `role="alert"`
- Out of scope: เชื่อมต่อ Microservice API จริง, การเพิ่ม/แก้ไข/ลบสินค้าบน server, และระบบ authentication
- Questions for instructor: ไม่มี
