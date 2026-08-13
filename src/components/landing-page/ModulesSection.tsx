import ModuleCard, { type Module } from "./ModuleCard";

// the six modules, as data instead of six repeated blocks of JSX
const modules: Module[] = [
  {
    icon: "🧑‍💼",
    title: "HRMS",
    description: "Attendance, leave, payroll and employee records handled in one clean dashboard.",
  },
  {
    icon: "🤝",
    title: "CRM",
    description: "Track leads, follow-ups and deals so no customer conversation slips through.",
  },
  {
    icon: "🏭",
    title: "ERP",
    description: "Plan inventory, procurement and operations without spreadsheets everywhere.",
  },
  {
    icon: "💰",
    title: "Finance",
    description: "Invoicing, expenses and reports that stay accurate and audit-ready.",
  },
  {
    icon: "🤖",
    title: "AI Platform",
    description: "Automate repetitive approvals and get smart suggestions across modules.",
  },
  {
    icon: "📈",
    title: "Analytics",
    description: "Live dashboards pulling data from every module, no manual exports needed.",
  },
];

export default function ModulesSection() {
  return (
    <section className="modules" id="modules">
      <div className="container">
        <h2 className="section-title">Everything your teams need, in one place</h2>
        <p className="section-sub">Six connected modules. Add what you need now, switch on the rest later.</p>

        <div className="module-grid">
          {modules.map((module) => (
            <ModuleCard key={module.title} module={module} />
          ))}
        </div>
      </div>
    </section>
  );
}