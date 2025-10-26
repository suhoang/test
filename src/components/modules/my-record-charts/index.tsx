import { useState } from 'react';
import {
    Line,
    LineChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts';

const data = [
  { month: '6月', weight: 95, fat: 96 },
  { month: '7月', weight: 90, fat: 97 },
  { month: '8月', weight: 93, fat: 92 },
  { month: '9月', weight: 91, fat: 93 },
  { month: '10月', weight: 89, fat: 91 },
  { month: '11月', weight: 87, fat: 91 },
  { month: '12月', weight: 90, fat: 86 },
  { month: '1月', weight: 86, fat: 83 },
  { month: '2月', weight: 84, fat: 82 },
  { month: '3月', weight: 83, fat: 80 },
  { month: '4月', weight: 82, fat: 79 },
  { month: '5月', weight: 81, fat: 78 },
];

const MyRecordChart = () => {
  const [activeTab, setActiveTab] = useState<'日' | '週' | '月' | '年'>('月');

  return (
    <div className='bg-dark w-full p-4 text-white'>
      <div className='mb-2 flex items-center justify-between'>
        <div className='text-[10px] uppercase leading-none'>
          <div>Body</div>
          <div>Record</div>
        </div>
        <div className='text-sm font-medium'>2021.05.21</div>
      </div>

      <div className='h-[150px] w-full'>
        <ResponsiveContainer width='100%' height='100%'>
          <LineChart data={data}>
            <XAxis
              dataKey='month'
              stroke='#999'
              tick={{ fill: '#999', fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis hide />
            <Tooltip
              contentStyle={{
                backgroundColor: '#444',
                border: 'none',
                borderRadius: '6px',
                fontSize: '10px',
              }}
              labelStyle={{ color: '#fff' }}
            />
            <Line
              type='monotone'
              dataKey='weight'
              stroke='#8FE9D0'
              strokeWidth={2}
              dot={{ r: 2, fill: '#8FE9D0' }}
              activeDot={{ r: 4 }}
            />
            <Line
              type='monotone'
              dataKey='fat'
              stroke='#FFCC21'
              strokeWidth={2}
              dot={{ r: 2, fill: '#FFCC21' }}
              activeDot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className='mt-4 flex gap-2'>
        {['日', '週', '月', '年'].map((label) => (
          <button
            key={label}
            onClick={() => setActiveTab(label as any)}
            className={`px-3 py-1 text-xs font-medium rounded-full transition-all  ${
              activeTab === label
                ? 'bg-orange1 text-white'
                : 'text-orange1 bg-white'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default MyRecordChart;