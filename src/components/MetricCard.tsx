type MetricCardProps = {
  title: string;
  value: number;
};

export const MetricCard = ({ title, value }: MetricCardProps) => {
  return (
    <div className="bg-white rounded-lg shadow p-4 border">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-2xl font-semibold text-gray-800 mt-1">
        {value}
      </p>
    </div>
  );
};
