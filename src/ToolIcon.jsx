import { ICONS } from "./icons.js";

export default function ToolIcon({ name, size = 20 }) {
  const i = ICONS[name];
  if (!i) return null;
  return (
    <svg
      className="ticon"
      data-tone={i.tone}
      viewBox={i.vb}
      width={size}
      height={size}
      aria-hidden="true"
      style={{ "--brand": `#${i.hex}` }}
    >
      <path d={i.p} fill="currentColor" />
    </svg>
  );
}
