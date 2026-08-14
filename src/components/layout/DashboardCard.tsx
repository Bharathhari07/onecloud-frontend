import { useNavigate } from "react-router-dom";

export type DashboardCardData = {
  name: string;
  description: string;
  icon: string;
  link: string;
  color: string;
  bg: string;
  iconBg: string;
};

type DashboardCardProps = {
  module: DashboardCardData;
};

export default function DashboardCard({ module }: DashboardCardProps) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(module.link)}
      className="cursor-pointer transition-transform hover:-translate-y-0.5"
      style={{
        background: module.bg,
        borderRadius: "10px",
        padding: "24px",
        border: "1px solid #e2e5ea",
        borderTop: `4px solid ${module.color}`,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "#1a56db";
        e.currentTarget.style.borderTopColor = module.color;
        e.currentTarget.style.boxShadow = "0 10px 24px rgba(11, 42, 74, 0.1)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "#e2e5ea";
        e.currentTarget.style.borderTopColor = module.color;
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      <div
        className="flex items-center justify-center"
        style={{
          width: "44px",
          height: "44px",
          borderRadius: "8px",
          background: module.iconBg,
          fontSize: "20px",
          marginBottom: "14px",
        }}
      >
        {module.icon}
      </div>
      <h3 className="text-atlas-navy" style={{ fontSize: "16px", marginBottom: "6px" }}>
        {module.name}
      </h3>
      <p className="text-atlas-grey-text" style={{ fontSize: "13px" }}>
        {module.description}
      </p>
    </div>
  );
}