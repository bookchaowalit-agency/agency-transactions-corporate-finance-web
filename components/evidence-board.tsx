// Hero artifact (Exhibit A): a data-room evidence board. Indexed folders on the left; an open document whose
// lines are marked as fact (solid), assumption (hatched) or gap (empty, with a question flag); a bridge chart of
// floating bars without figures. Decorative only: no deal, value, party or result is shown.
export function EvidenceBoard() {
  return (
    <div className="artifact artifact-dealroom eb-art" aria-hidden="true">
      <svg viewBox="0 0 480 340" focusable="false">
        <defs>
          <pattern id="eb-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" className="eb-hatch" /></pattern>
        </defs>
        {/* folder stack */}
        {['1.0', '2.0', '3.0', '4.0'].map((no, i) => (
          <g key={no} transform={`translate(${12 + i * 6} ${20 + i * 46})`}>
            <path d={`M0 8 H${30 + i * 4} l6 -8 H64 V8 H120 V40 H0 Z`} className={i === 1 ? 'eb-folder eb-folder-on' : 'eb-folder'} />
            <text x="10" y="28" className={i === 1 ? 'eb-fno eb-fno-on' : 'eb-fno'}>{no}</text>
            <line x1="42" y1="24" x2="100" y2="24" className={i === 1 ? 'eb-fline-on' : 'eb-fline'} />
          </g>
        ))}
        <path d="M150 100 H164" className="eb-link" /><path d="M160 95 l6 5 -6 5" className="eb-link" />

        {/* open document */}
        <rect x="174" y="14" width="292" height="190" rx="3" className="eb-doc" />
        <text x="190" y="38" className="eb-doc-h">2.0 / DILIGENCE</text>
        <line x1="190" y1="48" x2="450" y2="48" className="eb-rule" />
        {[0, 1, 2].map((i) => <rect key={`f${i}`} x="190" y={60 + i * 18} width={[220, 180, 240][i]} height="8" rx="1" className="eb-fact" />)}
        {[0, 1].map((i) => <rect key={`a${i}`} x="190" y={118 + i * 18} width={[200, 150][i]} height="8" rx="1" fill="url(#eb-hatch)" className="eb-assume" />)}
        <rect x="190" y="160" width="170" height="26" rx="2" className="eb-gap" />
        <circle cx="430" cy="173" r="13" className="eb-flag" /><text x="430" y="178" textAnchor="middle" className="eb-flag-t">?</text>
        <path d="M360 173 H417" className="eb-dash" />

        {/* bridge chart */}
        <line x1="20" y1="316" x2="466" y2="316" className="eb-rule" />
        <rect x="30" y="240" width="46" height="76" className="eb-bar eb-bar-fact" />
        <rect x="96" y="224" width="46" height="16" className="eb-bar eb-bar-fact" />
        <rect x="162" y="210" width="46" height="14" fill="url(#eb-hatch)" className="eb-bar eb-bar-assume" />
        <rect x="228" y="226" width="46" height="16" className="eb-bar eb-bar-gap" />
        <rect x="294" y="218" width="46" height="24" fill="url(#eb-hatch)" className="eb-bar eb-bar-assume" />
        <rect x="360" y="218" width="46" height="98" className="eb-bar eb-bar-fact" />
        {[[76, 240, 96], [142, 224, 162], [208, 224, 228], [274, 242, 294], [340, 218, 360]].map(([x1, y, x2]) => <line key={x1} x1={x1} y1={y} x2={x2} y2={y} className="eb-dash" />)}

        {/* legend */}
        <g transform="translate(20 332)">
          <rect x="0" y="-8" width="10" height="8" className="eb-fact" /><text x="16" y="0" className="eb-leg">ข้อเท็จจริง</text>
          <rect x="110" y="-8" width="10" height="8" fill="url(#eb-hatch)" className="eb-assume" /><text x="126" y="0" className="eb-leg">สมมติฐาน</text>
          <rect x="216" y="-8" width="10" height="8" className="eb-gap" /><text x="232" y="0" className="eb-leg">ช่องว่าง</text>
          <text x="446" y="0" textAnchor="end" className="eb-leg eb-leg-mono">DILIGENCE / TRACEABLE</text>
        </g>
      </svg>
    </div>
  );
}
