import Image from '../atoms/image';
import CirclePercent from '../circle-percent';
import LineCharts from '../line-charts';

const HealthCharts = () => {
  return (
    <div className='flex h-[280px] w-full overflow-hidden bg-gray-900 text-white'>
      <div className='relative flex w-1/2 items-center justify-center'>
        <Image
          src='/images/main_photo.jpg'
          alt='Healthy meal'
          className='object-cover'
        />
        <CirclePercent />
      </div>
      <LineCharts />
    </div>
  );
};

export default HealthCharts;
