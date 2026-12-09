# Week 7 Authentication Demo Contract


## Endpoint: `GET /api/v1/week7/demo/products`

| Cookie / session (`demo_session`) | ผู้ใช้ / role | Status ที่คาด | Response body ที่คาด | ข้อมูลที่ห้ามคืน |
| --- | --- | --- | --- | --- |
| ไม่มี cookie | ไม่มี | `401` | `{"error":{"code":"UNAUTHENTICATED"}}` | รายการสินค้า (`products`) และข้อมูลผู้ใช้/admin audit |
| `unknown` | ไม่มี | `401` | `{"error":{"code":"UNAUTHENTICATED"}}` | รายการสินค้า (`products`) และข้อมูลผู้ใช้/admin audit |
| `week7-test-buyer` | `buyer-01 / buyer` | `200` | `{"data":[{"id":"p001","code":"GP-001","name":"Wireless Gamepad","isActive":true},{"id":"p002","code":"KB-001","name":"Mechanical Keyboard","isActive":true},{"id":"p003","code":"MS-001","name":"Wireless Gaming Mouse","isActive":true}]}` | ข้อมูล admin audit และข้อมูล session ภายใน |
| `week7-test-admin` | `admin-01 / admin` | `200` | `{"data":[{"id":"p001","code":"GP-001","name":"Wireless Gamepad","isActive":true},{"id":"p002","code":"KB-001","name":"Mechanical Keyboard","isActive":true},{"id":"p003","code":"MS-001","name":"Wireless Gaming Mouse","isActive":true}]}` | ข้อมูล admin audit จาก endpoint นี้ และข้อมูล session ภายใน |



## Endpoint: `GET /api/v1/week7/demo/admin/audit`


| Cookie / session (`demo_session`) | ผู้ใช้ / role | Status ที่คาด | Response body ที่คาด | ข้อมูลที่ห้ามคืน |
| --- | --- | --- | --- | --- |
| ไม่มี cookie | ไม่มี | `401` | `{"error":{"code":"UNAUTHENTICATED"}}` | ข้อมูล admin audit (`allowed` หรือรายละเอียด audit) |
| `unknown` | ไม่มี | `401` | `{"error":{"code":"UNAUTHENTICATED"}}` | ข้อมูล admin audit (`allowed` หรือรายละเอียด audit) |
| `week7-test-buyer` | `buyer-01 / buyer` | `403` | `{"error":{"code":"FORBIDDEN"}}` | ข้อมูล admin audit และผลอนุญาตของ admin |
| `week7-test-admin` | `admin-01 / admin` | `200` | `{"data":{"allowed":true}}` | ข้อมูลอื่นนอกขอบเขต (เช่น session token หรือข้อมูลลับนอก scope) |

ข้อจำกัด: เป็นข้อเสนอ demo เท่านั้น ยังไม่ได้รับรอง ไม่ใช่ระบบ login จริง และไม่มีการส่ง contract นี้ให้ Web ใช้ (ข้อมูลและผลลัพธ์ทั้งหมดในเอกสารสถานะ PROPOSED เป็นค่าที่คาดหวังจากการออกแบบ ยังไม่ใช่หลักฐานว่าระบบทำงานจริง)