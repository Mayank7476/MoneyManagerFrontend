const CustomLegend = ({ items }) => {
  return (
    <div className="flex items-center justify-center gap-6 mt-4">
      {items.map((item, index) => (
        <div key={index} className="flex items-center gap-2">
          <span
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: item.color }}
          ></span>
          <span className="text-sm text-gray-700 font-medium">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
};

export default CustomLegend;
