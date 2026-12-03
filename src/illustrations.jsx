// Theme-aware skill illustrations. Colors come from CSS classes in styles.css.
const S = ({ children, label }) => (
  <svg className="art" viewBox="0 0 240 120" role="img" aria-label={label}>
    {children}
  </svg>
);

const Cloud = () => (
  <S label="Cloud infrastructure illustration">
    <path className="f" d="M72 80a22 22 0 0 1 4-43a34 34 0 0 1 64-6a26 26 0 0 1 22 49z" />
    <path className="l" d="M120 64V42m-8 8 8-8 8 8" />
    <path className="l" d="M100 80v16M120 80v16M140 80v16" />
    <rect className="f" x="92" y="96" width="16" height="12" rx="3" />
    <rect className="f" x="112" y="96" width="16" height="12" rx="3" />
    <rect className="f" x="132" y="96" width="16" height="12" rx="3" />
  </S>
);

const Automation = () => (
  <S label="Automation illustration with a gear and loop arrows">
    <circle className="teeth" cx="120" cy="60" r="26" />
    <circle className="f" cx="120" cy="60" r="19" />
    <circle className="l" cx="120" cy="60" r="7" />
    <path className="l" d="M62 94A60 60 0 0 1 62 26M54 30l8-4 4 8" />
    <path className="l" d="M178 26A60 60 0 0 1 178 94M186 90l-8 4-4-8" />
  </S>
);

const Containers = () => (
  <S label="Containers running in a Kubernetes cluster illustration">
    <rect className="dash" x="56" y="12" width="128" height="96" rx="10" />
    {[72, 107, 142].flatMap((x) =>
      [26, 66].map((y) => (
        <g key={x + "-" + y}>
          <rect className="f" x={x} y={y} width="26" height="28" rx="5" />
          <rect className="s" x={x + 8} y={y + 9} width="10" height="10" rx="2" />
        </g>
      ))
    )}
  </S>
);

const Pipeline = () => (
  <S label="CI/CD pipeline illustration">
    <path className="l" d="M52 60h24M108 60h24M164 60h22M72 56l4 4-4 4M128 56l4 4-4 4M182 56l4 4-4 4" />
    <circle className="f" cx="36" cy="60" r="16" />
    <path className="l" d="M32 54l-6 6 6 6M40 54l6 6-6 6" />
    <circle className="f" cx="92" cy="60" r="16" />
    <path className="l" d="M84 60l6 6 10-12" />
    <circle className="f" cx="148" cy="60" r="16" />
    <path className="l" d="M140 60l6 6 10-12" />
    <path className="f" d="M208 36l16 6v14c0 12-8 19-16 23-8-4-16-11-16-23V42z" />
    <path className="l" d="M201 58l5 5 8-10" />
  </S>
);

const Monitoring = () => (
  <S label="Monitoring dashboard chart illustration">
    <path className="m" d="M40 100V22M40 100H204" />
    <path className="dash" d="M40 40H204" />
    <polyline className="l" points="52,86 80,72 104,80 132,48 160,58 192,28" />
    <circle className="f" cx="132" cy="48" r="5" />
    <circle className="f" cx="192" cy="28" r="5" />
  </S>
);

const Network = () => (
  <S label="Load balancer and web servers illustration">
    <path className="l" d="M120 34v14M120 48H50v28M120 48h70v28M120 48v28" />
    <rect className="f" x="92" y="12" width="56" height="22" rx="5" />
    <text x="120" y="27" textAnchor="middle">LB</text>
    {[30, 100, 170].map((x) => (
      <g key={x}>
        <rect className="f" x={x} y="76" width="40" height="26" rx="5" />
        <path className="l" d={`M${x + 8} 86h24M${x + 8} 93h14`} />
      </g>
    ))}
  </S>
);

const Terminal = () => (
  <S label="Terminal window illustration">
    <rect className="f" x="30" y="12" width="180" height="96" rx="8" />
    <path className="m" d="M30 34H210" />
    <circle className="s" cx="44" cy="23" r="3.5" />
    <circle className="s" cx="57" cy="23" r="3.5" />
    <circle className="s" cx="70" cy="23" r="3.5" />
    <text x="44" y="56">$ ./deploy.sh</text>
    <text x="44" y="74">building image...</text>
    <text x="44" y="92" className="ok">ok: deployed</text>
  </S>
);

const Git = () => (
  <S label="Git branching and merging illustration">
    <path className="l" d="M24 44H216M90 44C100 44 100 84 116 84H164C180 84 180 44 190 44" />
    {[40, 90, 190].map((x) => <circle key={x} className="f" cx={x} cy="44" r="7" />)}
    {[130, 150].map((x) => <circle key={x} className="f" cx={x} cy="84" r="7" />)}
  </S>
);

export const ART = {
  cloud: Cloud,
  automation: Automation,
  containers: Containers,
  pipeline: Pipeline,
  monitoring: Monitoring,
  network: Network,
  terminal: Terminal,
  git: Git,
};
