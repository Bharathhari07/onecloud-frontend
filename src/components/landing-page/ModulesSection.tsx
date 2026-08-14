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
    <section id="modules" className="bg-atlas-grey-bg" style={{ padding: "90px 0" }}>
      <style>{`
        @media (max-width: 960px) {
          .module-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 720px) {
          .module-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
      <div className="w-[90%] max-w-[1180px] mx-auto">
        <h2 className="text-center text-atlas-navy mb-2" style={{ fontSize: "30px" }}>
          Everything your teams need, in one place
        </h2>
        <p className="text-center text-atlas-grey-text mb-[46px]">
          Six connected modules. Add what you need now, switch on the rest later.
        </p>

        <div className="module-grid grid gap-6" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
          {modules.map((module) => (
            <ModuleCard key={module.title} module={module} />
          ))}
        </div>
      </div>
    </section>
  );
}