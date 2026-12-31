import { ArrowUpRight } from "lucide-react";

const StateCard = ({
  title,
  value,
  icon: Icon,
  color = "indigo",
  change = "0%",
}) => {
  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <div>
          <p className="stat-title">{title}</p>
          <h2 className="stat-value">{value}</h2>
        </div>

        <div className={`stat-icon ${color}`}>
          {Icon && <Icon size={25} />}
        </div>
      </div>

      <div className="stat-footer">
        <span className="stat-change">
          <ArrowUpRight size={15} />
          {change}
        </span>
        <span>From current records</span>
      </div>
    </div>
  );
};

export default StateCard;
