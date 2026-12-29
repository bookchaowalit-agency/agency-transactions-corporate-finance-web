export const site = {
  "number": 5,
  "slug": "transactions-corporate-finance",
  "name": "Transactions & Corporate Finance",
  "thaiName": "ธุรกรรมและการเงินองค์กร",
  "buyer": "เจ้าของกิจการ CEO CFO และผู้ซื้อกิจการ",
  "promise": "ก่อนซื้อขายหรือระดมทุน รู้ว่าข้อไหนจริง ข้อไหนแค่สันนิษฐาน",
  "problem": "ข้อเท็จจริง ข้อสันนิษฐาน และเรื่องที่ยังไม่รู้ ปนกันจนตัดสินใจยาก",
  "offer": "ตรวจสอบกิจการด้านเทคนิคและการค้า",
  "offerDetail": "ตรวจระบบหรือความเสี่ยงทีละหนึ่งด้าน แยกข้อเท็จจริง ข้อสันนิษฐาน ช่องว่าง และคำถามที่ต้องหาคำตอบ",
  "fit": "วางแผนเริ่มจากการตรวจด้านเทคโนโลยีหรือความปลอดภัยไซเบอร์ และใช้ผู้เชี่ยวชาญที่มีคุณสมบัติเมื่อจำเป็น",
  "cta": "ดูว่าตรวจอะไรบ้าง",
  "scope": [
    "M&A",
    "Valuation",
    "Due diligence",
    "Fundraising",
    "Restructuring"
  ],
  // Thai wording for the pages. `scope` stays ASCII: the social card font has no Thai glyphs.
  "scopeLabels": [
    "M&A",
    "การประเมินมูลค่า",
    "Due diligence",
    "การระดมทุน",
    "การปรับโครงสร้างกิจการ"
  ],
  "asset": "ดีลที่เข้ามา ประวัติธุรกรรม และความสัมพันธ์กับเจ้าของกิจการและนักลงทุน",
  "stage": "P2",
  "status": "target",
  "design": {
    "projectName": "solo-agency-transactions-corporate-finance",
    "productionUrl": "https://solo-agency-transactions-corporate.vercel.app",
    "archetype": "dealroom",
    "motif": "dealroom",
    "world": "Deal room evidence board",
    "material": "midnight board / ledger green / deal markers",
    "thesis": "แยกข้อเท็จจริง ข้อสันนิษฐาน และช่องว่าง ก่อนตัดสินใจเรื่องกิจการ",
    "artifactCaption": "การตรวจสอบเริ่มจากบอกให้ชัดว่ามีหลักฐานถึงแค่ไหน",
    "colors": {
      "bg": "#101923",
      "ink": "#f0f4ea",
      "muted": "#a9b7b0",
      "line": "#354554",
      "panel": "#172936",
      "accent": "#c8f34b",
      "inverse": "#eff5e9",
      "inverseInk": "#101923"
    }
  }
} as const;
