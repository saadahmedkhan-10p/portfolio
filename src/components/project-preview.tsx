export function ProjectPreview({ visual }: { visual: string }) {
  if (visual === "review") {
    return (
      <div className="preview-frame preview-review" aria-hidden="true">
        <div className="preview-bar">
          <span>ENTRA ID · OIDC</span>
          <span className="preview-status">RBAC ACTIVE</span>
        </div>
        <div className="preview-rows">
          <div className="preview-row">
            <span className="preview-code">CHK-01</span>
            <span className="preview-label">Release gate &amp; regression sign-off</span>
            <span className="preview-pill is-pass">PASS</span>
          </div>
          <div className="preview-row">
            <span className="preview-code">CHK-02</span>
            <span className="preview-label">API contract &amp; schema drift</span>
            <span className="preview-pill is-warn">LOW RISK</span>
          </div>
          <div className="preview-row">
            <span className="preview-code">CHK-03</span>
            <span className="preview-label">Gemini risk triage summary</span>
            <span className="preview-pill is-pass">VERIFIED</span>
          </div>
        </div>
      </div>
    );
  }

  if (visual === "cineview") {
    return (
      <div className="preview-frame preview-cineview" aria-hidden="true">
        <div className="preview-bar">
          <span>AUDITORIUM 01</span>
          <span className="preview-status">28° SIGHTLINE</span>
        </div>
        <svg className="cineview-svg" viewBox="0 0 260 120" fill="none">
          <path d="M 30 22 Q 130 6 230 22" stroke="rgba(216,197,160,0.65)" strokeWidth="2" />
          <polygon points="36,22 224,22 142,84" fill="rgba(187,164,122,0.08)" />
          <line x1="142" y1="84" x2="36" y2="22" stroke="rgba(187,164,122,0.3)" strokeDasharray="3 3" />
          <line x1="142" y1="84" x2="224" y2="22" stroke="rgba(187,164,122,0.3)" strokeDasharray="3 3" />
          {[54, 70, 86, 102].map((y, rIdx) =>
            Array.from({ length: 9 }).map((_, cIdx) => {
              const x = 58 + cIdx * 18;
              const isSelected = rIdx === 2 && cIdx === 4;
              return (
                <rect
                  key={`${rIdx}-${cIdx}`}
                  x={x - 4}
                  y={y - 3}
                  width={8}
                  height={6}
                  rx={1.5}
                  fill={isSelected ? "#d8c5a0" : "rgba(233,230,222,0.16)"}
                />
              );
            })
          )}
        </svg>
        <div className="preview-meta-foot">
          <span>ROW C · SEAT 05</span>
          <span>3D PERSPECTIVE</span>
        </div>
      </div>
    );
  }

  if (visual === "paisa") {
    return (
      <div className="preview-frame preview-paisa" aria-hidden="true">
        <div className="preview-bar">
          <span>LEDGER · MONTHLY</span>
          <span className="preview-status">IMAP SYNC</span>
        </div>
        <div className="paisa-bars">
          <div className="paisa-metric">
            <div>
              <span>INCOME</span>
              <strong>+100%</strong>
            </div>
            <div className="paisa-track"><div className="paisa-fill is-gold" style={{ width: "86%" }} /></div>
          </div>
          <div className="paisa-metric">
            <div>
              <span>INVESTMENTS</span>
              <strong>34%</strong>
            </div>
            <div className="paisa-track"><div className="paisa-fill is-sage" style={{ width: "58%" }} /></div>
          </div>
          <div className="paisa-metric">
            <div>
              <span>EXPENSES</span>
              <strong>42%</strong>
            </div>
            <div className="paisa-track"><div className="paisa-fill is-muted" style={{ width: "44%" }} /></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="preview-frame preview-impact" aria-hidden="true">
      <div className="preview-bar">
        <span>PR #142 · DIFF GRAPH</span>
        <span className="preview-status">READ-ONLY</span>
      </div>
      <svg className="impact-svg" viewBox="0 0 260 112" fill="none">
        <path d="M 48 56 C 84 56, 84 26, 122 26" stroke="rgba(187,164,122,0.45)" strokeWidth="1.2" />
        <path d="M 48 56 L 122 56" stroke="rgba(216,197,160,0.7)" strokeWidth="1.4" />
        <path d="M 48 56 C 84 56, 84 86, 122 86" stroke="rgba(125,146,151,0.45)" strokeWidth="1.2" />
        <path d="M 168 26 L 210 40" stroke="rgba(187,164,122,0.3)" strokeWidth="1" strokeDasharray="3 3" />
        <path d="M 168 56 L 210 40" stroke="rgba(216,197,160,0.5)" strokeWidth="1.2" />
        <path d="M 168 86 L 210 76" stroke="rgba(125,146,151,0.35)" strokeWidth="1" />

        <rect x="14" y="43" width="44" height="26" rx="2" fill="#1e2228" stroke="rgba(216,197,160,0.65)" />
        <text x="36" y="59" textAnchor="middle" fill="#d8c5a0" fontSize="8" fontFamily="monospace">AUTH.TS</text>

        <rect x="122" y="15" width="48" height="22" rx="2" fill="#1b1e23" stroke="rgba(233,230,222,0.22)" />
        <text x="146" y="29" textAnchor="middle" fill="#b8b6ad" fontSize="7.5" fontFamily="monospace">SESSION</text>

        <rect x="122" y="45" width="48" height="22" rx="2" fill="#1b1e23" stroke="rgba(216,197,160,0.45)" />
        <text x="146" y="59" textAnchor="middle" fill="#e9e6de" fontSize="7.5" fontFamily="monospace">API GATE</text>

        <rect x="122" y="75" width="48" height="22" rx="2" fill="#1b1e23" stroke="rgba(125,146,151,0.35)" />
        <text x="146" y="89" textAnchor="middle" fill="#9fb2b7" fontSize="7.5" fontFamily="monospace">E2E SPEC</text>

        <rect x="206" y="30" width="42" height="20" rx="2" fill="rgba(187,164,122,0.12)" stroke="rgba(187,164,122,0.45)" />
        <text x="227" y="43" textAnchor="middle" fill="#d8c5a0" fontSize="7" fontFamily="monospace">RISK: MED</text>

        <rect x="206" y="66" width="42" height="20" rx="2" fill="#1b1e23" stroke="rgba(233,230,222,0.16)" />
        <text x="227" y="79" textAnchor="middle" fill="#a6a49b" fontSize="7" fontFamily="monospace">3 TESTS</text>
      </svg>
    </div>
  );
}
