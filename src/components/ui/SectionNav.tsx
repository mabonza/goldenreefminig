export interface SectionNavItem {
  id: string;
  label: string;
}

interface SectionNavProps {
  items: SectionNavItem[];
}

export default function SectionNav({ items }: SectionNavProps) {
  return (
    <nav className="section-nav" aria-label="Page sections">
      <ul className="section-nav__list">
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} className="section-nav__link">
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
