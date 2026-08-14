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
    <section id="solutions" className="bg-atlas-navy" style={{ padding: "80px 0" }}>
      <style>{`
        @media (max-width: 960px) {
          .stack-list { grid-template-columns: repeat(3, 1fr) !important; }
        }
        @media (max-width: 720px) {
          .stack-list { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
      <div className="w-[90%] max-w-[1180px] mx-auto">
        <h2 className="text-center text-white mb-2" style={{ fontSize: "30px" }}>
          Built on technology teams already trust
        </h2>
        <p className="text-center mb-[46px]" style={{ color: "#b7c6de" }}>
          A stack chosen for stability at scale, not just for looking new.
        </p>

        <ul className="stack-list grid gap-[18px] mt-2.5" style={{ gridTemplateColumns: "repeat(6, 1fr)" }}>
          {stack.map((item) => (
            <li
              key={item.name}
              className="text-center rounded-lg"
              style={{
                background: "rgba(255, 255, 255, 0.06)",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                padding: "20px 12px",
              }}
            >
              <span className="block text-white font-bold text-[15px] mb-1.5">{item.name}</span>
              <span className="block text-xs" style={{ color: "#9db2cf" }}>{item.role}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}