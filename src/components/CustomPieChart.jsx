import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import CustomLegend from "./CustomLegend";

const CustomPieChart = ({
  data,
  label,
  totalAmount,
  colors,
  showTextAnchor = false,
}) => {
  const legendItems = [
    { label: "Total Balance", color: colors[0] },
    { label: "Total Expenses", color: colors[1] },
    { label: "Total Income", color: colors[2] },
  ];

  return (
    <div className="w-full flex flex-col items-center justify-center">
      {/* Chart container */}
      <div className="relative w-full h-[300px] flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="amount"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius="70%"
              outerRadius="90%"
              paddingAngle={2}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value, name) => [`₹${value.toLocaleString()}`, name]}
            />
          </PieChart>
        </ResponsiveContainer>

        {/* Center text */}
        <div className="absolute text-center">
          <h6 className="text-sm text-gray-500">{label}</h6>
          <p className="text-xl font-semibold">₹{totalAmount}</p>
        </div>
      </div>

      {/* ✅ Legend below chart */}
      <div className="mt-4">
        <CustomLegend items={legendItems} />
      </div>
    </div>
  );
};

export default CustomPieChart;
