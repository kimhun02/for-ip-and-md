# Resources API v1 — mini-ecommerce (ร้านขายอุปกรณ์คอมพิวเตอร์)
สถานะ: PROPOSED
ขอบเขต: จัดการรายการสินค้าอุปกรณ์คอมพิวเตอร์ (เมาส์, คีย์บอร์ด, จอยเกม) โดยใช้ resources ตาม CRUD plan

## Resource
```json
{
  "id": "r001",
  "code": "MS-001",
  "name": "Wireless Gaming Mouse",
  "isActive": true,
  "createdAt": "2026-01-01T09:00:00.000Z"
}
```

id เป็น string ที่ server สร้าง; createdAt เป็นวันเวลาแบบ ISO 8601 string
code ต้องไม่ซ้ำ และ code กับ name ต้องไม่ว่างหลัง trim

## Error response
```json
{
  "error": {
    "code": "CODE_ALREADY_EXISTS",
    "message": "Code already exists"
  }
}
```
ตัวอย่าง error code: NOT_FOUND, CODE_ALREADY_EXISTS, VALIDATION_ERROR

## GET /api/v1/resources
Request: ไม่ต้องส่ง body
Response 200:
```json
{
  "data": [
    {
      "id": "r002",
      "code": "GP-001",
      "name": "Wireless Gamepad",
      "isActive": true,
      "createdAt": "2026-01-01T09:05:00.000Z"
    },
    {
      "id": "r003",
      "code": "KB-001",
      "name": "Mechanical Keyboard",
      "isActive": true,
      "createdAt": "2026-01-01T09:10:00.000Z"
    },
    {
      "id": "r001",
      "code": "MS-001",
      "name": "Wireless Gaming Mouse",
      "isActive": true,
      "createdAt": "2026-01-01T09:00:00.000Z"
    }
  ]
}
```
Acceptance criteria:
- เมื่อมีข้อมูล ให้คืนรายการเรียง code จากน้อยไปมาก
- เมื่อไม่มีข้อมูล ให้ตอบ 200 พร้อม {"data": []}

## GET /api/v1/resources/:id
Request ตัวอย่าง: GET /api/v1/resources/r001
Response 200: {"data": {"id": "r001", "code": "MS-001", "name": "Wireless Gaming Mouse", "isActive": true, "createdAt": "2026-01-01T09:00:00.000Z"}}
Acceptance criteria:
- เมื่อพบ id ให้ตอบ 200 พร้อม resource ที่ตรงกัน
- เมื่อไม่พบ id ให้ตอบ 404 พร้อม error.code เป็น NOT_FOUND

## POST /api/v1/resources
Request body:
```json
{
  "code": "MS-001",
  "name": "Wireless Gaming Mouse"
}
```
Response 201: {"data": {"id": "r001", "code": "MS-001", "name": "Wireless Gaming Mouse", "isActive": true, "createdAt": "2026-01-01T09:00:00.000Z"}}
Acceptance criteria:
- เมื่อข้อมูลถูกต้อง ให้สร้าง 1 รายการ ตอบ 201 และ server กำหนด id, createdAt และ isActive เป็น true
- เมื่อ code หรือ name ว่างหลัง trim ให้ตอบ 422 และไม่เพิ่มรายการ
- เมื่อ code ซ้ำ ให้ตอบ 409 พร้อม error.code เป็น CODE_ALREADY_EXISTS และไม่เพิ่มรายการ

## PUT /api/v1/resources/:id
Request ตัวอย่าง: PUT /api/v1/resources/r001
Request body:
```json
{
  "code": "MS-001",
  "name": "Wireless Gaming Mouse Pro",
  "isActive": true
}
```
Response 200: {"data": {"id": "r001", "code": "MS-001", "name": "Wireless Gaming Mouse Pro", "isActive": true, "createdAt": "2026-01-01T09:00:00.000Z"}}
Acceptance criteria:
- เมื่อพบ id และข้อมูลถูกต้อง ให้แทนค่า code, name และ isActive แล้วตอบ 200 พร้อมข้อมูลหลังแก้ไข
- เมื่อไม่พบ id ให้ตอบ 404; เมื่อ code ซ้ำกับรายการอื่นให้ตอบ 409; เมื่อข้อมูลไม่ถูกต้องให้ตอบ 422

## DELETE /api/v1/resources/:id
Request ตัวอย่าง: DELETE /api/v1/resources/r001
Response 200: {"data": {"id": "r001", "deleted": true}}
Acceptance criteria:
- เมื่อพบ id ให้ลบรายการและตอบ 200 พร้อม id และ deleted: true
- เมื่อไม่พบ id ให้ตอบ 404 พร้อม error.code เป็น NOT_FOUND