import { ArticleType } from '../../../hooks/use-category-active';
import ImageWithText from '../image-with-text';
import SeeMoreButton from '../see-more-button';

type ArticleProps = {
  articles: ArticleType[];
  visibleCount: number;
  handleSeeMore: () => void;
};

const Recommended = ({ articles, visibleCount, handleSeeMore }: ArticleProps) => {
  return (
    <>
      <div className="gap-base grid grid-cols-4">
        {articles.map((item) => (
          <div key={item.id}>
            <ImageWithText
              src={item.image}
              title={item.title}
              text={`${item.date} ${item.time}`}
            />
            <h3 className="text-md">{item.title}</h3>
            <div className="gap-md flex flex-wrap text-base">
              {item.tags.map((tag) => (
                <span className="text-primary" key={tag}>
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {visibleCount < articles.length && (
        <div className="mt-6 flex justify-center">
          <SeeMoreButton handleSeeMore={handleSeeMore} />
        </div>
      )}
    </>
  );
};

export default Recommended;
