import Link from 'next/link';
import type { ReactNode } from 'react';
import { pseoService } from '@/lib/pseo';
import { LangText } from '@/components/lang-text';
import SiteLinks, { portfolioHref } from '@/components/site-links';
import { type AgencyStatus, readinessCopy } from '@/lib/readiness';
import { site } from '@/lib/site';
import { serviceFlow } from '@/lib/service-flow';
import { FlowDiagram } from '@bookchaowalit/ui-flow-diagram';
import '@bookchaowalit/ui-flow-diagram/styles.css';

// Data-room index: a status ticker under the header, a folder tree on the left that links to every document,
// and the copy filed as numbered documents in the right pane (0.0 ภาพรวม, 1.0 โจทย์, 2.0 ข้อเสนอ, 2.1 ขอบเขต ...).
// Index labels are Thai, like the header nav (tests/ux-floor.test.tsx).

const index = [
  { no: '0.0', name: 'ภาพรวม', href: '#top' },
  { no: '1.0', name: 'โจทย์', href: '#problem' },
  { no: '2.0', name: 'ข้อเสนอ', href: '#offer' },
  { no: '2.1', name: 'ขอบเขต', href: '#scope', child: true },
  { no: '2.2', name: 'สิ่งที่ต้อง build', href: '#asset', child: true },
  { no: '2.3', name: 'fit ตอนนี้', href: '#fit', child: true },
  { no: '3.0', name: 'ขั้นตอน', href: '#flow' },
  { no: '4.0', name: 'สถานะ', href: '#readiness' },
];

function DocBar({ no, name }: { no: string; name: string }) {
  return <p className="dr-docbar" aria-hidden="true"><span>{no}</span><b><LangText text={name} /></b><i /></p>;
}

function Doc({ id, no, name, labelledBy, className = '', children }: { id: string; no: string; name: string; labelledBy: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={`dr-doc ${className}`} aria-labelledby={labelledBy}>
      <DocBar no={no} name={name} />
      <div className="dr-doc-body">{children}</div>
    </section>
  );
}

function EvidenceBoard() {
  return (
    <div className="artifact artifact-dealroom" aria-hidden="true">
      <div className="dealroom-ticker"><strong>FACT</strong><span>ASSUMPTION</span><em>GAP</em></div>
      <div className="dealroom-bars"><i><b>ข้อเท็จจริง</b></i><i><b>สมมติฐาน</b></i><i><b>ช่องว่าง</b></i></div>
      <small>DILIGENCE / TRACEABLE</small>
    </div>
  );
}

export default function HomePage() {
  const readiness = readinessCopy(site.status);
  // Widened so the same page compiles for every vertical, whatever its status literal.
  const locked = (site.status as AgencyStatus) === 'locked';
  const servicePath = `/services/${pseoService.slug}`;

  return (
    <div className={`site-shell dr-shell archetype-${site.design.archetype}`} data-site={site.slug}>
      <header className="site-header dr-header">
        <a className="brand" href="#top">
          <span className="brand-mark" aria-hidden="true">{String(site.number).padStart(2, '0')}</span>
          <span><strong>{site.name}</strong><small>{site.thaiName}</small></span>
        </a>
        <nav aria-label="เมนูหลัก"><a href="#offer">ขอบเขต</a><a href="#readiness">ความพร้อม</a><Link href={servicePath}>บริการ</Link></nav>
      </header>

      <main id="main-content" className="dr-room">
        <dl className="dr-ticker" aria-label="ขอบเขตของ vertical">
          <div><dt>สำหรับใคร</dt><dd>{site.buyer}</dd></div>
          <div><dt>เริ่มจาก</dt><dd>{site.offer}</dd></div>
          <div className="dr-ticker-status"><dt>สถานะ</dt><dd>{readiness.label}</dd></div>
        </dl>

        <div className="dr-layout">
          <nav className="dr-tree" aria-label="ดัชนีห้องข้อมูล">
            <p className="dr-tree-head" aria-hidden="true"><span lang="en">Data room</span><b>{String(site.number).padStart(2, '0')}</b></p>
            <ol>
              {index.map((item) => (
                <li key={item.no} className={item.child ? 'dr-tree-child' : undefined}>
                  <a href={item.href}><span className="dr-tree-no">{item.no}</span><span><LangText text={item.name} /></span></a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="dr-docs">
            <Doc id="top" no="0.0" name="ภาพรวม" labelledBy="dr-title" className="dr-cover">
              <div className="dr-cover-copy">
                <h1 id="dr-title"><LangText text={site.promise} /></h1>
                <p className="dr-thesis"><LangText text={site.design.thesis} /></p>
                <div className="hero-actions">
                  <a className="primary-link" href="#offer">{site.cta}<span className="link-mark" aria-hidden="true" /></a>
                  {locked ? <span className="status-badge">ยังไม่เปิดรับงาน</span> : null}
                </div>
                {/* No portfolio link here: the status document below holds the page's one link to it (pSEO plan). */}
                {locked ? <p className="locked-note">{site.fit}</p> : null}
                <Link className="pseo-home-link" href={servicePath}>ดู service page <span aria-hidden="true">↗</span></Link>
              </div>
              <figure className="dr-exhibit">
                <EvidenceBoard />
                <figcaption><span className="dr-exhibit-no" aria-hidden="true">Exhibit A</span><span lang="en">{site.design.artifactCaption}</span></figcaption>
              </figure>
            </Doc>

            <Doc id="problem" no="1.0" name="โจทย์" labelledBy="dr-problem">
              <h2 id="dr-problem">โจทย์ที่ต้องทำให้เห็นชัด</h2>
              <p className="dr-finding">{site.problem}</p>
            </Doc>

            <Doc id="offer" no="2.0" name="ข้อเสนอ" labelledBy="dr-offer">
              <h2 id="dr-offer">{site.offer}</h2>
              <p className="dr-lede">{site.offerDetail}</p>
              <div id="scope" className="dr-sub">
                <DocBar no="2.1" name="ขอบเขต" />
                <h3>ขอบเขตตั้งต้น</h3>
                <ol className="dr-files">
                  {site.scope.map((item, i) => <li key={item}><span className="dr-file-no" aria-hidden="true">2.1.{i + 1}</span><strong><LangText text={item} /></strong></li>)}
                </ol>
              </div>
              <div className="dr-sub-pair">
                <div id="asset" className="dr-sub">
                  <DocBar no="2.2" name="สิ่งที่ต้อง build" />
                  <h3>สิ่งที่ต้อง build</h3>
                  <p>{site.asset}</p>
                </div>
                <div id="fit" className="dr-sub">
                  <DocBar no="2.3" name="fit ตอนนี้" />
                  <h3>fit ตอนนี้</h3>
                  <p>{site.fit}</p>
                </div>
              </div>
            </Doc>

            <section id="flow" className="dr-doc dr-flow" aria-labelledby="flow-title">
              <DocBar no="3.0" name="ขั้นตอน" />
              <div className="dr-doc-body">
                <h2 id="flow-title">ขั้นตอนทำงาน</h2>
                <FlowDiagram spec={serviceFlow} ariaLabel={`${site.offer}: ${pseoService.workflow.join(' → ')}`} />
              </div>
            </section>

            <Doc id="readiness" no="4.0" name="สถานะ" labelledBy="dr-status" className="dr-status">
              <h2 id="dr-status">สถานะที่พูดได้ตรง ๆ</h2>
              <p className="dr-lede">หน้านี้เป็นตัวอย่างแนวคิดบริการ ยังไม่มีแบบฟอร์มรับงานและไม่เก็บข้อมูลลูกค้า</p>
              <div className="readiness-note">
                <strong>{readiness.label}</strong>
                <p>{readiness.note}</p>
                {/* No inquiry call to action until the readiness gate opens intake (AGENTS.md); point to the portfolio instead. */}
                <a className="readiness-link" href={portfolioHref}>ดูทั้ง 14 กลุ่มงาน <span aria-hidden="true">↗</span></a>
              </div>
            </Doc>

            <footer className="site-footer dr-footer"><span>SE / {site.name}</span><span>ตัวอย่างบริการ · ไม่มีชื่อหรือผลงานลูกค้า</span><SiteLinks /></footer>
          </div>
        </div>
      </main>
    </div>
  );
}
