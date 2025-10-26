type Exercise = {
  name: string;
  description: string;
  kcal: number;
  duration: string;
};

const exercises: Exercise[] = [
  {
    name: '家事全般',
    description: '（立位・軽い）',
    kcal: 26,
    duration: '10 min',
  },
  {
    name: '家事全般',
    description: '（立位・軽い）',
    kcal: 26,
    duration: '10 min',
  },
  {
    name: '家事全般',
    description: '（立位・軽い）',
    kcal: 26,
    duration: '10 min',
  },
  {
    name: '家事全般',
    description: '（立位・軽い）',
    kcal: 26,
    duration: '10 min',
  },
  {
    name: '家事全般',
    description: '（立位・軽い）',
    kcal: 26,
    duration: '10 min',
  },
  {
    name: '家事全般',
    description: '（立位・軽い）',
    kcal: 26,
    duration: '10 min',
  },
  {
    name: '家事全般',
    description: '（立位・軽い）',
    kcal: 26,
    duration: '10 min',
  },
  {
    name: '家事全般',
    description: '（立位・軽い）',
    kcal: 26,
    duration: '10 min',
  },
   {
    name: '家事全般',
    description: '（立位・軽い）',
    kcal: 26,
    duration: '10 min',
  },
  {
    name: '家事全般',
    description: '（立位・軽い）',
    kcal: 26,
    duration: '10 min',
  },
  {
    name: '家事全般',
    description: '（立位・軽い）',
    kcal: 26,
    duration: '10 min',
  },
   {
    name: '家事全般',
    description: '（立位・軽い）',
    kcal: 26,
    duration: '10 min',
  },
  {
    name: '家事全般',
    description: '（立位・軽い）',
    kcal: 26,
    duration: '10 min',
  },
  {
    name: '家事全般',
    description: '（立位・軽い）',
    kcal: 26,
    duration: '10 min',
  },
];

export default function MyExercise() {
  return (
    <div className='bg-dark w-full p-4 text-white'>
      {/* Header */}
      <div className='mb-3 flex items-center gap-x-[4rem]'>
        <div className='text-[10px] uppercase leading-none'>
          <div>My</div>
          <div>Exercise</div>
        </div>
        <div className='text-sm font-medium'>2021.05.21</div>
      </div>

      <div className='custom-scroll h-[200px] overflow-y-auto pr-1'>
        <ul className='grid grid-cols-2 gap-x-[4rem] space-y-2'>
          {exercises.map((ex, index) => (
            <li
              key={index}
              className='flex items-center justify-between border-b border-[#3A3A3A] pb-1 text-sm'
            >
              <div className='flex-1'>
                <div className='flex items-center gap-2'>
                  <span className='text-white'>•</span>
                  <span>
                    {ex.name}{' '}
                    <span className='opacity-70'>{ex.description}</span>
                  </span>
                </div>
                <div className='text-orange1 pl-4 text-xs'>{ex.kcal}kcal</div>
              </div>
              <div className='text-orange1 w-[60px] text-right text-sm font-medium'>
                {ex.duration}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
