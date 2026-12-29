# Transactions & Corporate Finance — Deal room evidence board

## Visual authority

เว็บนี้เป็น public showcase แบบ static สำหรับ Transactions & Corporate Finance และใช้ visual world เฉพาะของ vertical นี้: midnight board / ledger green / deal markers

## First viewport

หน้าแรกเริ่มด้วย promise ที่อธิบายการตัดสินใจที่ช่วยได้ ต่อด้วย thesis, working artifact, buyer/offer/status signal และ CTA ไปยัง scope ที่มีจริง


## Identity (round 2, 2026-12-11)

Own mark, header, nav, button, heading style and hero drawing, so the site no longer shares the agency number box, nav, button and the repeated heading style.

- **Mark**: a data-room folder with a lime index tab and filed sheets, `components/site-mark.tsx` (home page header and footer; the service pages keep the shared number box for now).
- **Header**: an app bar closed by a 3px lime rule; the nav is folder tabs (2.0 / 4.0 / 5.0) standing on it. **Footer**: lime rule with a folder tab on top.
- **Button**: lime file card with a dark tab notch, mono label; the readiness link is a small lime card.
- **Headings**: the problem heading is highlighted in lime like a flagged fact; other document headings carry a lime index tick.
- **Hero artifact (Exhibit A)**: `components/evidence-board.tsx` — indexed folders, an open document with lines marked fact (solid) / assumption (hatched) / gap (dashed, with a ? flag) and a bridge chart of floating bars without figures, with a Thai legend. No deal, value or party is shown.

## Signature artifact

การตรวจสอบเริ่มจากบอกให้ชัดว่ามีหลักฐานถึงแค่ไหน

Artifact ใช้ geometry ที่อธิบายภาษาของ vertical นี้และทำหน้าที่เป็น evidence loom: buyer → problem → offer → readiness

## Page structure

หน้าแรกเป็นดัชนีห้องข้อมูล (data room index): แถบ ticker สถานะใต้ header, ต้นไม้โฟลเดอร์ด้านซ้าย (sticky) ที่ลิงก์ไปทุกเอกสาร และเนื้อหาจัดเป็นเอกสารเลขข้อในช่องขวา (`app/page.tsx`, CSS `.dr-*` ใน `app/globals.css`)

- Ticker: buyer / offer / สถานะ (มีจุดสถานะ) แทนแถว signal 3 ช่อง
- ต้นไม้ดัชนี (`nav` "ดัชนีห้องข้อมูล"): 0.0 ภาพรวม, 1.0 โจทย์, 2.0 ข้อเสนอ, 2.1 ขอบเขต, 2.2 สิ่งที่จะได้, 2.3 สิ่งที่เรายังไม่อ้าง, 3.0 ขั้นตอน, 4.0 สถานะ ป้ายเป็นภาษาไทยเหมือนเมนูหลัก
- 0.0 (`#top`): promise (h1), thesis, CTA, ลิงก์ service page และ artifact เป็น Exhibit A
- 1.0: problem เป็น finding มีเส้นเน้นซ้าย
- 2.0 (`#offer`): offer, offerDetail; 2.1 scope เป็นรายการไฟล์ 2.1.1–2.1.5; 2.2 สิ่งที่จะได้ และ 2.3 สิ่งที่เรายังไม่อ้าง เป็นเอกสารย่อยคู่กัน
- 3.0 (`#flow`): FlowDiagram; 4.0 (`#readiness`): readiness note และลิงก์ portfolio หนึ่งลิงก์
- จอแคบ (≤ 820px): ต้นไม้ดัชนีเรียงสองคอลัมน์เหนือเนื้อหา, ticker เรียงเป็นแถว

## Boundaries

สถานะ commercial คือ target / P2; URL นี้เป็น showcase เท่านั้น ไม่ใช่หลักฐานว่ามีลูกค้า agency, ไม่รับข้อมูลลูกค้า, ไม่ใช่คำแนะนำ regulated และไม่เปลี่ยนงาน freelance/client เดิมให้เป็น agency traction

## Quality floor

ใช้ design floor 1.0.0 ตาม [ADR-0007](https://github.com/bookchaowalit/architecture-docs/blob/main/docs/architecture/decisions/ADR-0007-central-design-floor-and-tokens.md) (WCAG 2.2 AA): Noto Sans Thai/Noto Serif Thai, ข้อความไทยไม่ใช้ letter-spacing ติดลบ, line-height ของ body ไทย ≥ 1.6 และ heading ≥ 1.3, visible focus, skip link, target ≥ 24px, ไม่มี horizontal scroll ที่ 320/375/390/768/1440 และ reduced-motion ตรวจด้วย `design-floor.json` + `check.mjs` ส่วนแถวที่ต้องตรวจด้วยคนต้อง sign off ใน ux-review

Content policy ยังอยู่ที่นี่ ไม่ได้อยู่ใน floor: ห้ามเติม client claims, testimonials, pricing, credentials, lead form หรือ backend โดยไม่มี approval และ evidence

## Tokens

Vendored `app/design-floor/tokens.css` (header `css-vars` 1.0.0, แก้ไม่ได้) ค่าของ visual world นี้อยู่ใน `app/app-theme.css`:

| Token | ค่า | หมายเหตุ |
|---|---|---|
| `--color-bg` | `#101923` | พื้นหลัง (`--bg`) |
| `--color-surface` | `#172936` | panel (`--panel`) |
| `--color-fg` | `#f0f4ea` | ตัวอักษรหลัก (`--ink`) 15.89:1 บนพื้นหลัง |
| `--color-fg-muted` | `#a9b7b0` | ตัวอักษรรอง (`--muted`) 8.51:1 บนพื้นหลัง, 7.17:1 บน panel |
| `--color-accent` | `#c8f34b` | สีเน้น (`--accent`) |
| `--color-accent-fg` | `#101923` | ตัวอักษรบนพื้นสีเน้น 13.82:1 (ยังไม่มีหน้าไหนใช้) |
| `--color-border` | `#354554` | เส้น (`--line`) |
| `--color-focus` | `#c8f34b` | focus ring และเส้น 13.82:1 บนพื้นหลัง (เกณฑ์ ≥ 3:1) |
| `--font-sans` / `--font-serif` | Noto Sans Thai / Noto Serif Thai ผ่าน `next/font/local` | |
| `--font-mono` | SFMono / Consolas / Liberation Mono / monospace ของระบบ แล้วต่อด้วย Noto Sans Thai | ตัวไทยในป้าย mono ใช้ Noto เมื่อ monospace ของระบบไม่มีตัวไทย ซึ่งเป็นกรณีปกติ |

`--accent-text` `#c8f34b` (สีเน้นเมื่อใช้เป็นตัวอักษร) 13.82:1 บนพื้นหลัง, 11.64:1 บน panel

Dark mode: ไม่มี (visual world นี้มีธีมเดียว) Waivers: ไม่มี
