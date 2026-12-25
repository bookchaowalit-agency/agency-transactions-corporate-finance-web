export type PseoService = Readonly<{
  kind: 'service';
  slug: string;
  name: string;
  title: string;
  description: string;
  intent: string;
  buyer: string;
  context: string;
  workflow: readonly string[];
  deliverables: readonly string[];
  evidence: readonly string[];
  readiness: string;
  agencySlug: string;
  agencyName: string;
  agencyThaiName: string;
  agencyStatus: 'incubating' | 'target' | 'locked';
  agencyStage: string;
}>;

export const pseoService: PseoService = {
  "kind": "service",
  "slug": "technical-commercial-diligence",
  "name": "ตรวจสอบกิจการด้านเทคนิคและการค้า",
  "title": "ตรวจสอบกิจการด้านเทคนิคและการค้า ก่อนตัดสินใจทำดีล",
  "description": "ตรวจระบบหรือความเสี่ยงทีละหนึ่งด้าน แยกข้อเท็จจริง ข้อสันนิษฐาน ช่องว่าง และคำถามที่ต้องหาคำตอบ",
  "intent": "อยากเข้าใจความเสี่ยงด้านเทคโนโลยี การดำเนินงาน หรือการค้า ก่อนซื้อขาย ระดมทุน หรือปรับโครงสร้าง",
  "buyer": "เจ้าของกิจการ CEO CFO และผู้ซื้อกิจการ",
  "context": "เริ่มจากขอบเขตตรวจที่แคบ และเอกสารที่เจ้าของอนุญาตให้ดู เรื่องนอกขอบเขตใช้ผู้เชี่ยวชาญที่มีคุณสมบัติ",
  "workflow": [
    "ตั้งคำถามของดีล และกำหนดว่าเรื่องใหญ่แค่ไหนถึงนับว่าสำคัญ",
    "ตรวจแหล่งข้อมูล ข้อสันนิษฐาน สิ่งที่ต้องพึ่งพา และหลักฐานที่ขาด",
    "ทำทะเบียนความเสี่ยง พร้อมผู้รับผิดชอบและคำถามที่ต้องหาคำตอบ",
    "ส่งบันทึกผลตรวจที่แยกข้อเท็จจริงกับความเห็นชัดเจน"
  ],
  "deliverables": [
    "ขอบเขตการตรวจและรายการเอกสารที่ขอ",
    "ทะเบียนข้อเท็จจริง ข้อสันนิษฐาน และช่องว่าง",
    "แผนผังความเสี่ยงและสิ่งที่ต้องพึ่งพา",
    "บันทึกประกอบการตัดสินใจและคำถามที่ต้องตามต่อ"
  ],
  "evidence": [
    "บริการแรกนี้ไม่รวมการประเมินมูลค่ากิจการ ไม่ให้คำแนะนำการลงทุน และไม่รับประกันว่าดีลจะสำเร็จ",
    "ไม่เปิดเผยข้อมูลธุรกรรมหรือข้อมูลบริษัทบนเว็บนี้",
    "งานกฎหมาย บัญชี และการเงินให้ผู้เชี่ยวชาญที่มีคุณสมบัติทำ"
  ],
  "readiness": "จะเริ่มรับงานเมื่อมีผู้นำงานธุรกรรม ผู้ตรวจด้านการเงินและเทคนิค ข้อตกลงรักษาความลับ ช่องทางส่งต่อให้พันธมิตร และตัวอย่างผลงานจริง",
  "agencySlug": "transactions-corporate-finance",
  "agencyName": "Transactions & Corporate Finance",
  "agencyThaiName": "ธุรกรรมและการเงินองค์กร",
  "agencyStatus": "target",
  "agencyStage": "P2"
};
