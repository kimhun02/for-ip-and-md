# web-week6-resources.mock.v1

- Owner: Web Development
- Source: `web/static/week6/resources.json`
- URL: `/week6/resources.json`
- Shape: array of `{ id: string, code: string, name: string, isActive: boolean }` (`id`, `code`, `name` ไม่ว่างหลัง trim และ `id` ไม่ซ้ำ)
- Sample items: `USB-C Adapter` (`E-USB-C`, `isActive: true`), `HDMI Cable` (`E-HDMI`, `isActive: true`), `Legacy Charger` (`E-OLD`, `isActive: false`)
- Empty result: `[]`
- Status: Web mock for practice, not a Microservice API
- HTTP error example: `404` response (`HTTP 404: โหลดรายการไม่สำเร็จ`, `data-error-kind="http"`)
- Network failure: no HTTP response (`เชื่อมต่อไม่ได้ กรุณาลองอีกครั้ง`, `data-error-kind="network"`)
- Invalid data example: payload ไม่ใช่ array หรือ field ผิดชนิด เช่น `code: 7` หรือ `isActive: "yes"` (`ข้อมูลไม่ตรงรูปแบบ`, `data-error-kind="invalid-data"` และไม่แสดงรายการ)
