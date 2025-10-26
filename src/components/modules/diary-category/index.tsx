import { RecordCategoryType } from '../../../hooks/use-diary-meals';
import Button from '../../atoms/button';
import Image from '../../atoms/image';

const DiaryCategories = ({
  categories,
  handleSelectCategory,
}: {
  categories: RecordCategoryType[];
  handleSelectCategory: (id: string) => void;
}) => {
  return (
    <div className='m-[0_auto] grid max-w-[80%] grid-cols-4 items-center justify-center gap-[5.4rem]'>
      {categories.map((cat) => (
        <Button
          key={cat.id}
          variant='textButton'
          onClick={() => handleSelectCategory(cat.id)}
          className='px-base flex max-w-[13.4rem] flex-col items-center justify-center gap-[0.2rem] bg-[url(/icons/bg.svg)] bg-contain bg-center bg-no-repeat py-[1.6rem] focus:outline-none active:outline-none'
        >
            <Image src={cat.icon} alt= {cat.title} className='h-[4.2rem] w-[5.3rem]' />
          <h2 className='text-center text-base text-white'>{cat.title}</h2>
        </Button>
      ))}
    </div>
  );
};

export default DiaryCategories;
