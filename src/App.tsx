import './App.css';
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend, ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent
} from '@/components/ui/chart.tsx';
import { Bar, BarChart, Brush, CartesianGrid, ReferenceLine, XAxis, YAxis } from 'recharts';

function App() {

  const chartData = [
    {month: 'January', totalBuy: -52434, MMBuy: -6842, totalSell: 52434, MMSell: 6842},
    {month: 'February', totalBuy: -42232, MMBuy: -6802, totalSell: 42232, MMSell: 6802},
    {month: 'March', totalBuy: -65522, MMBuy: -6842, totalSell: 56542, MMSell: 6842},
    {month: 'April', totalBuy: -54232, MMBuy: -6812, totalSell: 65522, MMSell: 6812},
    {month: 'May', totalBuy: -64232, MMBuy: -5354, totalSell: 54232, MMSell: 6342.34},
    {month: 'June', totalBuy: -44531, MMBuy: -6342.34, totalSell: 54232, MMSell: 5342},
    {month: 'July', totalBuy: -43432, MMBuy: -5342, totalSell: 64232, MMSell: 5354},
    {month: 'August', totalBuy: -54632, MMBuy: -4802, totalSell: 44531, MMSell: 6432.43},
    {month: 'September', totalBuy: -42232, MMBuy: -6432, totalSell: 54632, MMSell: 4802},
    {month: 'October', totalBuy: -54352, MMBuy: -4556, totalSell: 46434, MMSell: 6432},
    {month: 'November', totalBuy: -43432, MMBuy: -5436.54, totalSell: 43432, MMSell: 4556},
    {month: 'December', totalBuy: -46434, MMBuy: -6432.43, totalSell: 54352, MMSell: 5436.54},
  ];

  const chartConfig = {
    totalBuy: {label: 'Total Buy', color: 'var(--chart-1)'},
    MMBuy: {label: 'MM Buy', color: 'var(--chart-2)'},
    totalSell: {label: 'Total Sell', color: 'var(--chart-3)'},
    MMSell: {label: 'MM Sell', color: 'var(--chart-4)'},
  } satisfies ChartConfig;

  return (
    <div style={{
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
      borderRadius: '12px',
      padding: '20px',
      backgroundColor: '#fff'
    }}
    >
      <ChartContainer config={chartConfig} style={{position: 'relative'}}>
        <BarChart
          barGap={0}
          accessibilityLayer
          data={chartData}
          margin={{top: 50, right: 20, bottom: 20, left: 20}}
          style={{position: 'relative'}}
        >
          <CartesianGrid stroke="rgba(0, 0, 0, 0.2)"/>
          <XAxis
            dataKey="month"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            tickFormatter={(value) => value.slice(0, 3)}
          />
          <YAxis width={30}/>
          <ChartTooltip content={<ChartTooltipContent hideLabel/>}/>

          <ChartLegend
            content={<ChartLegendContent/>}
            wrapperStyle={{position: 'absolute', top: 0, left: 0, width: '100%'}}
          />

          <Brush dataKey="month" height={30} stroke="#8884d8"/>

          <Bar dataKey="MMSell" stackId="sell" fill="var(--chart-4)"/>
          <Bar dataKey="totalSell" stackId="sell" fill="var(--chart-3)"/>

          <ReferenceLine y={0} stroke="#fff" />

          <Bar dataKey="MMBuy" stackId="buy" fill="var(--chart-2)"/>
          <Bar dataKey="totalBuy" stackId="buy" fill="var(--chart-1)"/>

        </BarChart>
      </ChartContainer>
    </div>
  );
}

export default App;
