# Web Week 5 mock — web-week5-catalog.mock.v1

- Owner: Web Development
- Source file: `web/static/week5/catalog.json`
- URL ใน dev server: `GET /week5/catalog.json`
- Fields: `id` (string), `name` (string), `unitPriceSatang` (integer)
- Success: JSON array ของรายการสินค้า (`สมุด` 12900 สตางค์, `ปากกา` 2500 สตางค์)
- Empty: JSON array ว่าง `[]` (หน้าเว็บแสดง `ไม่มีรายการใน mock`)
- HTTP error: `response.ok` เป็น `false` เช่น `404` (หน้าเว็บแสดง `HTTP error: 404`)
- Network error: ไม่มี HTTP response (หน้าเว็บเข้า `catch` และแสดง `ไม่มี HTTP response หรืออ่าน JSON ไม่ได้; ตรวจ Network panel`)
- สถานะ: ข้อมูลจำลองสำหรับฝึก ไม่ใช่ Microservice contract ที่ตกลงแล้ว
- ข้อจำกัด: `type assertion` (`as CatalogItem[]`) ไม่ตรวจชนิดและโครงสร้าง JSON จริงขณะทำงาน ให้เทียบ fixture กับ type ด้วยตนเอง
