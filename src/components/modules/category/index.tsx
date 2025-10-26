import { CategoryType } from '../../../hooks/use-category-active';
import Button from '../../atoms/button';

const Categories = ({
  categories,
  handleSelectCategory,
}: {
  categories: CategoryType[];
  handleSelectCategory: (id: string) => void;
}) => {
  return (
    <div className='gap-lg grid grid-cols-4'>
      {categories.map((cat) => (
        <Button
          key={cat.id}
          variant='dark'
          onClick={() => handleSelectCategory(cat.id)}
          className='bg-darker py-lg px-base gap-md flex flex-col items-center justify-center outline-none'
        >
          <h2 className='text-orange1 text-center text-xl'>{cat.titleEn}</h2>
          <div className='h-px w-[5.6rem] bg-white'></div>
          <p className='text-[1.8rem] text-white'>{cat.titleJp}</p>
        </Button>
      ))}
    </div>
  );
};

export default Categories;
