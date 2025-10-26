import { useEffect, useMemo, useState } from 'react';

export type CategoryType = {
  id: string;
  titleEn: string;
  titleJp: string;
};

export type ArticleType = {
  id: number;
  categoryId: string;
  category: string;
  image: string;
  date: string;
  time: string;
  title: string;
  tags: string[];
};

const useCategoryArticle = () => {
  const [categories, setCategories] = useState<CategoryType[]>([]);
  const [articles, setArticles] = useState<ArticleType[]>([]);
  const [visibleCount, setVisibleCount] = useState(6);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  useEffect(() => {
    fetch('/json/category.json')
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.error('Failed to load categories:', err));
  }, []);

  useEffect(() => {
    fetch('/json/recommend.json')
      .then((res) => res.json())
      .then((data) => setArticles(data))
      .catch((err) => console.error('Failed to load JSON:', err));
  }, []);

  const filteredArticles = useMemo(() => {
    if (!selectedCategory) return articles.slice(0, visibleCount);
    const filtered = articles.filter(
      (article) => article.categoryId === selectedCategory
    );
    return filtered.slice(0, visibleCount);
  }, [articles, selectedCategory, visibleCount]);

  const handleSeeMore = () => {
    setVisibleCount((prev) => Math.min(prev + 4, articles.length));
  };

  const handleSelectCategory = (categoryId: string | null) => {
    setSelectedCategory(categoryId);
    setVisibleCount(6);
  };

  return {
    categories,
    articles: filteredArticles,
    selectedCategory,
    handleSelectCategory,
    visibleCount,
    handleSeeMore,
  };
};

export default useCategoryArticle;
