<script lang="ts">
  type CatalogItem = {
    id: string;
    name: string;
    unitPriceSatang: number;
  };

  const catalogUrl = "/week5/catalog.json";

  let resultText = $state("กดปุ่มเพื่อโหลดข้อมูล");

  async function loadCatalog(): Promise<void> {
    resultText = "กำลังโหลดข้อมูลจำลอง...";
    try {
      const response = await globalThis.fetch(catalogUrl);
      if (!response.ok) {
        resultText = "HTTP error: " + response.status;
        return;
      }
      const items = (await response.json()) as CatalogItem[];
      if (items.length === 0) {
        resultText = "ไม่มีรายการใน mock";
        return;
      }
      resultText = items
        .map((item) => item.name + ": " + item.unitPriceSatang + " สตางค์")
        .join("\n");
    } catch {
      resultText =
        "ไม่มี HTTP response หรืออ่าน JSON ไม่ได้; ตรวจ Network panel";
    }
  }
</script>

<main>
  <h1>โหลด catalog mock</h1>
  <p>ข้อมูลนี้เป็น fixture ของ Web สำหรับฝึก ไม่ใช่ Microservice API</p>
  <button type="button" onclick={loadCatalog}>โหลดข้อมูลจำลอง</button>
  <pre id="catalog-result" aria-live="polite">{resultText}</pre>
</main>
