# Act 3 — บันทึกผลทดสอบ authentication และ authorization

ชื่อเล่น: คิมหันต์ เลขที่: 21

| กรณีตรวจ | ผลที่คาด | ผลที่ตรวจจริง | สถานะ (ผ่าน/ไม่ผ่าน/ยังไม่ได้ตรวจ) |
| --- | --- | --- | --- |
| ไม่มี cookie: products | 401 และ UNAUTHENTICATED | `401 {"error":{"code":"UNAUTHENTICATED"}}` | ผ่าน |
| unknown session: products | 401 และ UNAUTHENTICATED | `401 {"error":{"code":"UNAUTHENTICATED"}}` | ผ่าน |
| buyer: products | 200 และรายการสินค้าตาม contract | `200 {"data":[...]}` | ผ่าน |
| buyer: admin audit | 403 และ FORBIDDEN; ไม่มีข้อมูล audit | `403 {"error":{"code":"FORBIDDEN"}}` | ผ่าน |
| admin: admin audit | 200 และ data.allowed เป็น true | `200 {"data":{"allowed":true}}` | ผ่าน |
| bun test | 4 tests ผ่าน | 4 pass, 0 fail | ผ่าน |
| bun run check | คำสั่งสำเร็จ | lint, typecheck และ test ผ่าน | ผ่าน |
| curl ไม่มี cookie: products | 401 และ UNAUTHENTICATED | `HTTP/1.1 401 {"error":{"code":"UNAUTHENTICATED"}}` | ผ่าน |
| curl buyer: products | 200 และรายการสินค้าตาม contract | `HTTP/1.1 200 {"data":[...]}` | ผ่าน |
| curl buyer: admin audit | 403 และ FORBIDDEN; ไม่มีข้อมูล audit | `HTTP/1.1 403 {"error":{"code":"FORBIDDEN"}}` | ผ่าน |
| curl admin: admin audit | 200 และ data.allowed เป็น true | `HTTP/1.1 200 {"data":{"allowed":true}}` | ผ่าน |

บันทึก output จริงของ test/check และ status/body จาก curl:

**bun test**

```text
PS C:\programming\tester2\Scaffold-Microservice-and-Web-Development\microservices> bun test test/auth.test.ts
bun test v1.4.4 (38afee6c8)

test\auth.test.ts:
(pass) rejects a request without a session [17.07ms]
(pass) rejects an unknown session [0.62ms]
(pass) allows buyer products but denies admin audit [2.46ms]
(pass) allows the seeded admin session to access admin audit [0.16ms]

 4 pass
 0 fail
 10 expect() calls
Ran 4 tests across 1 file. [149.00ms]
```

```text
PS C:\programming\tester2\Scaffold-Microservice-and-Web-Development\microservices> bun run check
$ bun run lint && bun run typecheck && bun run test
$ eslint .
$ tsc --noEmit
$ bun test
bun test v1.4.4 (38afee6c8)

test\auth.test.ts:
(pass) rejects a request without a session [11.98ms]
(pass) rejects an unknown session [0.47ms]
(pass) allows buyer products but denies admin audit [6.04ms]
(pass) allows the seeded admin session to access admin audit [0.24ms]

test\catalog.test.ts:
(pass) คืน fixture ทั้งหมดเมื่อไม่ส่ง available [7.80ms]
(pass) กรอง available=true [1.00ms]
(pass) กรอง available=false [0.19ms]
(pass) ปฏิเสธ available=yes ด้วย error body ตามข้อเสนอ [0.36ms]
(pass) ปฏิเสธ available= ด้วย status และ body เดียวกัน [0.14ms]

test\health.test.ts:
(pass) health route > returns the validated health response [0.68ms]

test\week2-product.test.ts:
(pass) quantity 1 [0.39ms]
(pass) quantity 2 [0.04ms]
(pass) quantity 5 [0.02ms]
(pass) zero quantity [0.04ms]
(pass) quantity above five [0.01ms]
(pass) fractional quantity [0.02ms]
(pass) unavailable product [0.02ms]
(pass) product remains unchanged [0.55ms]
(pass) unavailable pen product [0.03ms]

src\db\schema.test.ts:
(pass) ข้อมูลถูกต้องบันทึกสำเร็จและ isActive เริ่มต้นเป็น true [7.45ms]
(pass) code ซ้ำถูกปฏิเสธด้วย UNIQUE [1.90ms]
(pass) name เป็น NULL ถูกปฏิเสธด้วย NOT NULL [1.44ms]
(pass) id เป็น NULL ถูกปฏิเสธด้วย NOT NULL [1.60ms]

 23 pass
 0 fail
 37 expect() calls
Ran 23 tests across 5 files. [191.00ms]
```

**curl**

```text
PS C:\programming\tester2\Scaffold-Microservice-and-Web-Development> curl.exe -i http://localhost:3000/api/v1/week7/demo/products
HTTP/1.1 401 Unauthorized
Content-Type: application/json;charset=utf-8
Date: Wed, 09 Dec 2026 15:46:16 GMT
Content-Length: 36

{"error":{"code":"UNAUTHENTICATED"}}
```

```text
PS C:\programming\tester2\Scaffold-Microservice-and-Web-Development> curl.exe -i -H "Cookie: demo_session=week7-test-buyer" http://localhost:3000/api/v1/week7/demo/products
HTTP/1.1 200 OK
Content-Type: application/json;charset=utf-8
Date: Wed, 09 Dec 2026 15:46:16 GMT
Content-Length: 234

{"data":[{"id":"p001","code":"GP-001","name":"Wireless Gamepad","isActive":true},{"id":"p002","code":"KB-001","name":"Mechanical Keyboard","isActive":true},{"id":"p003","code":"MS-001","name":"Wireless Gaming Mouse","isActive":true}]}
```

```text
PS C:\programming\tester2\Scaffold-Microservice-and-Web-Development> curl.exe -i -H "Cookie: demo_session=week7-test-buyer" http://localhost:3000/api/v1/week7/demo/admin/audit
HTTP/1.1 403 Forbidden
Content-Type: application/json;charset=utf-8
Date: Wed, 09 Dec 2026 15:46:16 GMT
Content-Length: 30

{"error":{"code":"FORBIDDEN"}}
```

```text
PS C:\programming\tester2\Scaffold-Microservice-and-Web-Development> curl.exe -i -H "Cookie: demo_session=week7-test-admin" http://localhost:3000/api/v1/week7/demo/admin/audit
HTTP/1.1 200 OK
Content-Type: application/json;charset=utf-8
Date: Wed, 09 Dec 2026 15:46:16 GMT
Content-Length: 25

{"data":{"allowed":true}}
```

## คำอธิบายรายบุคคล

ตอนส่งคำขอโดยไม่มี cookie หรือส่ง session ที่ไม่รู้จัก ระบบยังไม่รู้ว่าเป็นใคร เลยตัดจบที่ 401 
 แต่พอส่ง cookie `demo_session=week7-test-buyer` เข้ามา `derive()` จะอ่าน cookie แล้วไปหาใน `demoSessions` เจอว่าเป็น `buyer-01` (role `buyer`) แปลว่ายืนยันตัวตนผ่านแล้ว ไม่ใช่ 401

ต่อมาดูสิทธิ์ของแต่ละ route ต่อ ฝั่ง `/api/v1/week7/demo/products` ไม่ได้จำกัดเฉพาะ admin ทำให้ `buyer` ดูรายการสินค้าได้ตามปกติเลยตอบ 200 แต่ฝั่ง `/api/v1/week7/demo/admin/audit` บังคับว่าต้องเป็น `admin` เท่านั้น พอเช็กแล้วว่าเป็น `buyer` ก็เลยปฏิเสธด้วย 403 FORBIDDEN และไม่ส่งข้อมูลของ admin กลับออกมา ส่วนเรื่องเทสต์ ตัว `auth.test.ts` ที่เรียก `authDemoRoutes.handle(Request)` เป็นการลองยิงฟังก์ชันตรง ๆ ใน process ยังไม่ได้เปิดพอร์ตจริง เลยต้องเปิดเซิร์ฟเวอร์แล้วลองยิง `curl` เข้า `localhost:3000` ถึงจะมั่นใจว่าเชื่อมเข้า `app.ts` แล้วใช้งานผ่าน HTTP ได้จริง

ยังเป็นแค่ค่า session จำลองใน `Map` เพื่อฝึกแยก 401 กับ 403 เท่านั้น ยังไม่ใช่ระบบ login จริงและยังไม่เปิดให้ฝั่ง Web เอาไปใช้

