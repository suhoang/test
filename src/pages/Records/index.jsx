import HealthCharts from '../../components/health-chart';
import BackToTop from '../../components/modules/back-to-top';
import DiaryCategories from '../../components/modules/diary-category';
import DiaryMeals from '../../components/modules/diary-meal';
import useDiaryMeals from '../../hooks/use-diary-meals';
import MainLayout from '../../layout/main';

const Records = () => {
   const {
    categories,
    handleSelectCategory,
    meals,
    handleSeeMore,
    visibleCount,
  } = useDiaryMeals();
  return (
    <MainLayout className='mb-[6.4rem] flex flex-col gap-[2.4rem]'>
      <HealthCharts />
      <DiaryCategories categories={categories} handleSelectCategory={handleSelectCategory} />
      <DiaryMeals meals={meals} handleSeeMore={handleSeeMore} visibleCount={visibleCount} />
      <BackToTop />
    </MainLayout>
  );
};

export default Records;
