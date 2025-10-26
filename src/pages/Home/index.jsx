import Recommended from '../../components/modules/articles';
import Categories from '../../components/modules/category';
import useCategoryArticle from '../../hooks/use-category-active';
import MainLayout from '../../layout/main';

const Home = () => {
   const {
    categories,
    handleSelectCategory,
    articles,
    handleSeeMore,
    visibleCount,
  } = useCategoryArticle();
  return (
    <MainLayout className='flex flex-col gap-[5.6rem] py-[5.6rem]'>
      <Categories categories={categories} handleSelectCategory={handleSelectCategory} />
      <Recommended articles={articles} handleSeeMore={handleSeeMore} visibleCount={visibleCount} />
    </MainLayout>
  );
};

export default Home;
