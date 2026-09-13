import type { ReactNode } from "react";

interface TbaPanelProps {
  title: string;
  children: ReactNode;
}

export default function TbaPanel({ title, children }: TbaPanelProps) {
  return (
    <div className="tba-panel">
      <div className="tba-panel__title">{title}</div>
      <p style={{ margin: 0 }}>{children}</p>
    </div>
  );
}
