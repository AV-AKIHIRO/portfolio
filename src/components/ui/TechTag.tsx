export default function TechTag({ label }: { label: string }) {
  return (
    <span
      className="inline-block px-2.5 py-0.5 rounded text-xs font-mono border"
      style={{
        background: "var(--bg-tertiary)",
        color: "var(--accent-light)",
        borderColor: "var(--border)",
      }}
    >
      {label}
    </span>
  );
}
