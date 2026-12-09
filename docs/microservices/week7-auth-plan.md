# Week 7 Authentication Plan


| Endpoint | Cookie / session | ผู้ใช้ / role | Status ที่คาด | Response body ที่คาด | ข้อมูลที่ห้ามคืน | เหตุผล |
| --- | --- | --- | --- | --- | --- | --- |
| `GET /api/v1/week7/demo/products` | ไม่มี cookie | ไม่มี | `401` | `{"error":{"code":"UNAUTHENTICATED"}}` | รายการสินค้า (`products`) และข้อมูลผู้ใช้/admin audit | ยังไม่ส่ง cookie จึงยืนยันตัวตนไม่ได้ |
| `GET /api/v1/week7/demo/products` | `unknown` | ไม่มี | `401` | `{"error":{"code":"UNAUTHENTICATED"}}` | รายการสินค้า (`products`) และข้อมูลผู้ใช้/admin audit | ไม่พบ session ในระบบ จึงยืนยันตัวตนไม่ได้ |
| `GET /api/v1/week7/demo/products` | `week7-test-buyer` | `buyer-01 / buyer` | `200` | `{"data":[{"id":"p001","code":"GP-001","name":"Wireless Gamepad","isActive":true},{"id":"p002","code":"KB-001","name":"Mechanical Keyboard","isActive":true},{"id":"p003","code":"MS-001","name":"Wireless Gaming Mouse","isActive":true}]}` | ข้อมูล admin audit และข้อมูล session ภายใน | ยืนยันตัวตนสำเร็จและ role `buyer` มีสิทธิ์ดูรายการสินค้า |
| `GET /api/v1/week7/demo/products` | `week7-test-admin` | `admin-01 / admin` | `200` | `{"data":[{"id":"p001","code":"GP-001","name":"Wireless Gamepad","isActive":true},{"id":"p002","code":"KB-001","name":"Mechanical Keyboard","isActive":true},{"id":"p003","code":"MS-001","name":"Wireless Gaming Mouse","isActive":true}]}` | ข้อมูล admin audit จาก endpoint นี้ และข้อมูล session ภายใน | ยืนยันตัวตนสำเร็จและ role `admin` มีสิทธิ์ดูรายการสินค้า |
| `GET /api/v1/week7/demo/admin/audit` | ไม่มี cookie | ไม่มี | `401` | `{"error":{"code":"UNAUTHENTICATED"}}` | ข้อมูล admin audit (`allowed` หรือรายละเอียด audit) | ยังไม่ส่ง cookie จึงยืนยันตัวตนไม่ได้ |
| `GET /api/v1/week7/demo/admin/audit` | `unknown` | ไม่มี | `401` | `{"error":{"code":"UNAUTHENTICATED"}}` | ข้อมูล admin audit (`allowed` หรือรายละเอียด audit) | ไม่พบ session ในระบบ จึงยืนยันตัวตนไม่ได้ |
| `GET /api/v1/week7/demo/admin/audit` | `week7-test-buyer` | `buyer-01 / buyer` | `403` | `{"error":{"code":"FORBIDDEN"}}` | ข้อมูล admin audit และผลอนุญาตของ admin | รู้ตัวตนแล้ว (`buyer-01`) แต่ role `buyer` ไม่มีสิทธิ์เข้าถึง admin audit |
| `GET /api/v1/week7/demo/admin/audit` | `week7-test-admin` | `admin-01 / admin` | `200` | `{"data":{"allowed":true}}` | ข้อมูลอื่นนอกขอบเขต (เช่น session token หรือข้อมูลลับนอก scope) | รู้ตัวตนแล้ว (`admin-01`) และ role `admin` มีสิทธิ์เข้าถึง admin audit |
