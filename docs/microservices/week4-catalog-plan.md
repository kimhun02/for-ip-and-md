# Week 4 — แผน API รายการสินค้า (Catalog)

> Act 1: วางแผนก่อนสร้าง API (ยังไม่แก้ source code)

## 1. วิธีเรียก API

| หัวข้อ | รายละเอียด |
|---|---|
| Method | `GET` |
| Path | `/api/v1/catalog/products` |
| Query | `available` (เลือกส่งหรือไม่ส่งก็ได้) รับค่า `true` หรือ `false` |
| Request body | ไม่ส่ง |

ตัวอย่างการเรียก:

```http
GET /api/v1/catalog/products
GET /api/v1/catalog/products?available=true
GET /api/v1/catalog/products?available=false
GET /api/v1/catalog/products?available=yes
GET /api/v1/catalog/products?available=
```

### Request flow

```text
Client
  │  GET /api/v1/catalog/products?available=...
  ▼
Catalog API
  │
  ├─ 1. อ่านค่า query `available`
  │
  ├─ 2. ตรวจสอบค่า
  │     ├─ ไม่ส่งมา ──────────────► ใช้สินค้าทั้งหมด
  │     ├─ "true" หรือ "false" ───► กรองสินค้าตามค่า available
  │     └─ ค่าอื่น / ค่าว่าง ─────► หยุด ตอบ 422 VALIDATION_ERROR
  │
  ├─ 3. ดึงข้อมูลสินค้า (และกรองถ้ามี)
  │
  └─ 4. ส่ง response กลับ
  ▼
Client ได้รับ 200 + data หรือ 422 + error
```

## 2. รูปแบบ Response

### เมื่อสำเร็จ (HTTP 200)

ส่ง `data` เป็น array ของสินค้า แต่ละรายการมี `id`, `name`, `priceSatang`, `available`

```json
{
  "data": [
    { "id": "pencil", "name": "ดินสอ", "priceSatang": 1200, "available": true },
    { "id": "eraser", "name": "ยางลบ", "priceSatang": 800, "available": true }
  ]
}
```

### เมื่อส่งค่าที่ไม่ถูกต้อง (HTTP 422)

ไม่ส่ง `data` กลับ แต่ส่ง error ที่มี code `VALIDATION_ERROR`

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "available ต้องเป็น true หรือ false เท่านั้น"
  }
}
```

## 3. ตารางผลที่คาดหวัง

ข้อมูลสินค้าตั้งต้น:

| id | ชื่อสินค้า | priceSatang | available |
|---|---|---:|---|
| pencil | ดินสอ | 1200 | true |
| ruler | ไม้บรรทัด | 2000 | false |
| eraser | ยางลบ | 800 | true |
| sharpener | กบเหลาดินสอ | 1500 | false |

ผลที่คาดหวังทั้ง 5 กรณี:

| # | ค่าที่ส่งใน query | HTTP status ที่คาด | ผลตอบกลับที่คาด | เหตุผล |
|---:|---|:---:|---|---|
| 1 | ไม่ส่ง `available` | 200 | `data` มีสินค้าทั้ง 4 รายการ | ไม่ได้ระบุตัวกรอง จึงแสดงทุกรายการ |
| 2 | `available=true` | 200 | `data` มี `pencil`, `eraser` (2 รายการ) | แสดงเฉพาะสินค้าที่ `available = true` |
| 3 | `available=false` | 200 | `data` มี `ruler`, `sharpener` (2 รายการ) | แสดงเฉพาะสินค้าที่ `available = false` |
| 4 | `available=yes` | 422 | error code `VALIDATION_ERROR` | 	ค่าไม่ตรงกับที่กำหนด (รับเฉพาะ true หรือ false) |
| 5 | `available=` (ค่าว่าง) | 422 | error code `VALIDATION_ERROR` | ค่าว่างไม่ใช่ `true` หรือ `false` |

## Checklist ตรวจไฟล์แผน

- [/] วิธีเรียก API: ระบุ method, path, query และวาด request flow
- [/] รูปแบบ response: อธิบายข้อมูลเมื่อสำเร็จและเมื่อส่งค่าผิด
- [/] ตารางผลที่คาดหวัง: เขียนครบ 5 กรณี
- [/] บันทึกไฟล์แผนเพื่อใช้ต่อใน Act 2
