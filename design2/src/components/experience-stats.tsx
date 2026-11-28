const STATS = [
  { value: "25+", label: "years in go-to-market leadership" },
  { value: "3x", label: "founder" },
  { value: "2", label: "exits" },
  { value: "7", label: "businesses integrated into one" },
];

export function ExperienceStats({ row = false }: { row?: boolean }) {
  return (
    <ul className={row ? "stats stats-row" : "stats"}>
      {STATS.map((stat) => (
        <li key={stat.label}><strong>{stat.value}</strong>{stat.label}</li>
      ))}
    </ul>
  );
}
