import { ArticleType } from '../../../hooks/use-category-active';
import { RecordCategoryType } from '../../../hooks/use-diary-meals';
import Button from '../../atoms/button';
import ImageWithText from '../image-with-text';

type ArticleProps = {
    selectedCategory: RecordCategoryType;
    meals: ArticleType[];
    visibleCount: number;
    handleSeeMore: () => void;
}

const DiaryMeals = ({meals, selectedCategory, visibleCount, handleSeeMore}: ArticleProps) => {
  return (
    <>
      <div className='gap-base grid grid-cols-4'>
        {meals.map((item) => (
          <div key={item.id}>
            <ImageWithText src={item.image} title={item.title} text={`${item.date} ${item?.category}`} />
          </div>
        ))}
      </div>
      {visibleCount < meals.length && (
        <div className='mt-6 flex justify-center'>
          <Button onClick={handleSeeMore} variant='primary' size='lg'>
            コラムをもっと見る
          </Button>
        </div>
      )}
    </>
  );
};
export default DiaryMeals;
