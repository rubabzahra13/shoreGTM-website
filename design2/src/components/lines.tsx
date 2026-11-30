/** Short titled points separated by thin rules. */
export function Lines({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ul className="lines">
      {items.map((item) => (
        <li key={item.title}><h3>{item.title}</h3><p>{item.text}</p></li>
      ))}
    </ul>
  );
}
