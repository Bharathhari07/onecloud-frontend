type StackItem = {
  name: string;
  role: string;
};

const stack: StackItem[] = [
  { name: "Java", role: "Core backend services" },
  { name: "Spring Boot", role: "API layer & business logic" },
  { name: "React", role: "Web dashboard" },
  { name: "Flutter", role: "Mobile apps (iOS & Android)" },
  { name: "PostgreSQL", role: "Primary database" },
  { name: "AWS", role: "Hosting & infrastructure" },
];

export default function TechnologySection() {
  return (
    <section className="stack" id="solutions">
      <div className="container">
        <h2 className="section-title light">Built on technology teams already trust</h2>
        <p className="section-sub light">A stack chosen for stability at scale, not just for looking new.</p>

        <ul className="stack-list">
          {stack.map((item) => (
            <li key={item.name}>
              <span className="stack-name">{item.name}</span>
              <span className="stack-role">{item.role}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}