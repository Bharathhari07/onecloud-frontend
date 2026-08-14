// the shape of data every module card needs - reused by ModulesSection
export type Module = {
  icon: string;
  title: string;
  description: string;
};

type ModuleCardProps = {
  module: Module;
};

export default function ModuleCard({ module }: ModuleCardProps) {
  return (
    <div className="bg-white border border-atlas-border rounded-lg p-6 hover:border-atlas-blue hover:shadow-[0_8px_20px_rgba(20,40,80,0.08)] transition-all">
      <div
        className="flex items-center justify-center rounded-lg mb-4 bg-blue-50"
        style={{ width: "52px", height: "52px", fontSize: "26px", background: "#e8f0fe" }}
      >
        {module.icon}
      </div>
      <h3 className="text-lg text-atlas-navy mb-2">{module.title}</h3>
      <p className="text-atlas-grey-text" style={{ fontSize: "14.5px" }}>{module.description}</p>
    </div>
  );
}