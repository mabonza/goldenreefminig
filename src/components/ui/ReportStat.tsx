interface ReportStatProps {
  label: string;
  value: string;
  note?: string;
  accent?: string;
}

export default function ReportStat({ label, value, note, accent = "var(--brand-gold)" }: ReportStatProps) {
  return (
    <div className="key-fact" style={{ borderTopColor: accent }}>
      <span className="key-fact__number" style={{ color: accent, fontSize: "clamp(1.5rem, 1.3rem + 0.8vw, 2.1rem)" }}>
        {value}
      </span>
      <span className="key-fact__label">{label}</span>
      {note && <span className="key-fact__note">{note}</span>}
    </div>
  );
}
