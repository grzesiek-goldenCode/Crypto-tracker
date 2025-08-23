import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { ChartPriceData } from "../utils/apiTypeDeclaration";
import { useWindowWidth } from "../utils/utils";

type ChartProps = {
  data: ChartPriceData;
};

export default function CryptoChart({ data }: ChartProps) {
  const width = useWindowWidth();
  return (
    <ResponsiveContainer width="80%" height={300}>
      <LineChart data={data}>
        <XAxis dataKey="time" interval={width < 768 ? 48 : 24} />
        <YAxis />
        <Tooltip />
        <Line
          type="monotone"
          dataKey="price"
          stroke="#8884d8"
          dot={false}
          activeDot={{ r: 4 }}
          strokeWidth={2}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
