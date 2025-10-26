import {
    Line,
    LineChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts';

type DataPoint = {
  month: string;
  score1: number;
  score2: number;
};

const data: DataPoint[] = [
  { month: '6月', score1: 95, score2: 97 },
  { month: '7月', score1: 92, score2: 93 },
  { month: '8月', score1: 88, score2: 89 },
  { month: '9月', score1: 90, score2: 85 },
  { month: '10月', score1: 87, score2: 82 },
  { month: '11月', score1: 85, score2: 80 },
  { month: '12月', score1: 88, score2: 79 },
  { month: '1月', score1: 84, score2: 75 },
  { month: '2月', score1: 82, score2: 72 },
  { month: '3月', score1: 81, score2: 70 },
  { month: '4月', score1: 80, score2: 68 },
  { month: '5月', score1: 82, score2: 67 },
];

const LineCharts = () => {
  return (
    
      <div className='w-1/2 bg-[#222] p-4'>
        <ResponsiveContainer width='100%' height='100%'>
          <LineChart data={data}>
            <XAxis dataKey='month' stroke='#999' />
            <YAxis hide />
            <Tooltip />
            <Line
              type='monotone'
              dataKey='score1'
              stroke='#FFD700'
              strokeWidth={2}
              dot={{ r: 3 }}
            />
            <Line
              type='monotone'
              dataKey='score2'
              stroke='#00E5FF'
              strokeWidth={2}
              dot={{ r: 3 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
  );
};

export default LineCharts;
