import { Link } from "react-router-dom";
import "./placeholder-module.css";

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
      className="placeholder-box"
      style={{ borderTopColor: accentColor, ["--placeholder-accent" as string]: accentColor }}
    >
      <div className="placeholder-icon" style={{ background: accentBg }}>
        {icon}
      </div>
      <h2>{title}</h2>
      <p>{description}</p>
      <ul className="placeholder-features">
        {features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
      <Link to="/dashboard" className="back-link">
        ← Back to Dashboard
      </Link>
    </div>
  );
}