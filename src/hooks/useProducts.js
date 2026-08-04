import { useState, useEffect, useMemo } from 'react';
import productsData from '../data/products.json';
import { sleep, sortProducts, filterProducts } from '../utils/helpers';

const DEFAULT_FILTERS = {
  category: '',
  minPrice: 0,
  maxPrice: 3000,
  minRating: 0,
  search: '',
};

export const useProducts = (initialSort = 'default') => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [sortBy, setSortBy] = useState(initialSort);
  const [page, setPage] = useState(1);
  const ITEMS_PER_PAGE = 8;

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      await sleep(800); // simulate API call
      setProducts(productsData);
      setLoading(false);
    };
    load();
  }, []);

  const filtered = useMemo(() => filterProducts(products, filters), [products, filters]);
  const sorted = useMemo(() => sortProducts(filtered, sortBy), [filtered, sortBy]);
  const totalPages = Math.ceil(sorted.length / ITEMS_PER_PAGE);
  const paginated = sorted.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPage(1);
  };

  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setPage(1);
  };

  const getProductById = (id) => products.find((p) => p.id === parseInt(id));

  const getFeatured = () => products.filter((p) => p.isFeatured);
  const getTrending = () => products.filter((p) => p.isTrending);
  const getRelated = (id, category) => products.filter((p) => p.id !== parseInt(id) && p.category === category).slice(0, 4);

  return {
    products: paginated,
    allProducts: sorted,
    loading,
    filters,
    sortBy,
    setSortBy,
    updateFilter,
    resetFilters,
    page,
    setPage,
    totalPages,
    getProductById,
    getFeatured,
    getTrending,
    getRelated,
    totalCount: sorted.length,
  };
};
