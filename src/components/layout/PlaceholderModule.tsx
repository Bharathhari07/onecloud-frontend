import { Link } from "react-router-dom";

type PlaceholderModuleProps = {
  icon: string;
  title: string;
  description: string;
  features: string[];
  accentColor: string;
  accentBg: string;
};

export default function PlaceholderModule({
  icon,
  title,
  description,
  features,
  accentColor,
  accentBg,
}: PlaceholderModuleProps) {
  return (
    <div
      className="bg-white border border-atlas-border rounded-[10px] text-center mx-auto"
      style={{ borderTop: `4px solid ${accentColor}`, padding: "60px 40px", maxWidth: "540px", marginTop: "40px" }}
    >
      <div
        className="flex items-center justify-center rounded-full mx-auto"
        style={{ width: "64px", height: "64px", fontSize: "28px", marginBottom: "16px", background: accentBg }}
      >
        {icon}
      </div>

      <h2 className="text-atlas-navy" style={{ fontSize: "19px", marginBottom: "10px" }}>
        {title}
      </h2>
      <p className="text-atlas-grey-text" style={{ fontSize: "14px", marginBottom: "20px" }}>
        {description}
      </p>

      <ul className="text-left list-none" style={{ marginBottom: "24px", padding: 0 }}>
        {features.map((feature, index) => (
          <li
            key={feature}
            className="flex items-start gap-2.5 text-gray-600"
            style={{
              fontSize: "13.5px",
              padding: "9px 0",
              borderTop: index === 0 ? "none" : "1px solid #e2e5ea",
            }}
          >
            <span className="font-bold flex-shrink-0" style={{ color: accentColor }}>✓</span>
            {feature}
          </li>
        ))}
      </ul>

      <Link to="/dashboard" className="text-atlas-blue font-semibold hover:underline" style={{ fontSize: "14px" }}>
        ← Back to Dashboard
      </Link>
    </div>
  );
}