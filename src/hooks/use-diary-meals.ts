import { useEffect, useMemo, useState } from 'react';

export type RecordCategoryType = {
  id: string;
  title: string;
  icon: string;
};

export type RecordType = {
  id: number;
  categoryId: string;
  category: string;
  image: string;
  date: string;
};

const useDiaryMeals = () => {
  const [categories, setCategories] = useState<RecordCategoryType[]>([]);
  const [meals, setMeals] = useState<RecordType[]>([]);
  const [visibleCount, setVisibleCount] = useState(8);
  const [selectedCategory, setSelectedCategory] = useState<RecordCategoryType | undefined>();

  useEffect(() => {
    fetch('/json/record-category.json')
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.error('Failed to load categories:', err));
  }, []);

  useEffect(() => {
    fetch('/json/records.json')
      .then((res) => res.json())
      .then((data) => setMeals(data))
      .catch((err) => console.error('Failed to load JSON:', err));
  }, []);

  const filteredMeals = useMemo(() => {
    if (!selectedCategory) return meals.slice(0, visibleCount);
    const filtered = meals.filter(
      (meal) => meal.categoryId === selectedCategory.id
    );
    return filtered.slice(0, visibleCount);
  }, [meals, selectedCategory, visibleCount]);

  const handleSeeMore = () => {
    setVisibleCount((prev) => Math.min(prev + 4, meals.length));
  };

  const handleSelectCategory = (categoryId: string | null) => {
    const category = (categories || []).find((item) => item.id === categoryId);
    setSelectedCategory(category);
    setVisibleCount(8);
  };

  return {
    categories,
    meals: filteredMeals,
    selectedCategory,
    handleSelectCategory,
    visibleCount,
    handleSeeMore,
  };
};

export default useDiaryMeals;
