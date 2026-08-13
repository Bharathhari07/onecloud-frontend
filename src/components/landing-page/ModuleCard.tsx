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
    <div className="module-card">
      <div className="module-icon">{module.icon}</div>
      <h3>{module.title}</h3>
      <p>{module.description}</p>
    </div>
  );
}