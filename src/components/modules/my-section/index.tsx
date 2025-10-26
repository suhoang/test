import Image from '../../atoms/image';

const Sections = [
  {
    title: 'BODY RECORD',
    subTitle: '自分のカラダの記録',
    src: '/images/my-records/my-1.png',
  },
  {
    title: 'MY EXERCISE',
    subTitle: '自分のカラダの記録',
    src: '/images/my-records/my-2.png',
  },
  {
    title: 'MY DIARY',
    subTitle: '長方形 56',
    src: '/images/my-records/my-3.png',
  },
];

const MySections = ({

}: {

}) => {
  return (
    <div className='gap-lg grid grid-cols-3'>
      {Sections.map((section) => (
        <div
          key={section.title}
          className='bg-orange1 gap-md p-lg relative flex flex-col items-center justify-center outline-none'
        >
          <Image src={section.src} alt={section.title} className='bg-[#000000]' />
          <div className='absolute flex h-full w-full flex-col items-center justify-center bg-blend-luminosity'>
            <h2 className='text-orange1 text-center text-[2.5rem]'>
              {section.title}
            </h2>
            <span className='bg-orange p-[0.4rem_0.3rem] text-[1.4rem] text-white'>{section.subTitle}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MySections;
