import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { postService, categoryService } from '../services/api';
import { SEO } from '../components/common/SEO';
import { PostGrid } from '../components/blog/PostGrid';
import { Pagination } from '../components/common/Pagination';
import { useDebounce } from '../hooks/useDebounce';

export const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryFromUrl = searchParams.get('q') || '';
  const [searchInput, setSearchInput] = useState(queryFromUrl);
  const debouncedQuery = useDebounce(searchInput, 400);

  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [loading, setLoading] = useState(false);
  const [meta, setMeta] = useState({ page: 1, totalPages: 1, totalPosts: 0 });

  const currentPage = parseInt(searchParams.get('page') || '1', 10);

  useEffect(() => {
    categoryService.getCategories().then((res) => {
      if (res.success) setCategories(res.data);
    });
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(searchParams);
    if (debouncedQuery) {
      params.set('q', debouncedQuery);
    } else {
      params.delete('q');
    }
    params.set('page', '1');
    setSearchParams(params, { replace: true });
  }, [debouncedQuery]);

  useEffect(() => {
    const fetchSearchResults = async () => {
      try {
        setLoading(true);
        const res = await postService.getPosts({
          search: queryFromUrl,
          category: selectedCategory,
          page: currentPage,
          limit: 9,
        });

        if (res.success) {
          setPosts(res.data);
          if (res.meta) setMeta(res.meta);
        }
      } catch (error) {
        console.error('Search failed:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSearchResults();
  }, [queryFromUrl, selectedCategory, currentPage]);

  const handlePageChange = (newPage) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', newPage.toString());
    setSearchParams(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <SEO
        title={queryFromUrl ? `Search results for "${queryFromUrl}"` : 'Search Articles'}
        description="Search across hundreds of technical publications, system architectures, and engineering topics."
      />

      <div className="space-y-8 max-w-5xl mx-auto">
        <div className="text-center py-6">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Search Publications
          </h1>
          <p className="text-sm text-slate-500 mt-2 max-w-md mx-auto">
            Search titles, excerpts, and full text across our published engineering journal.
          </p>

          {/* Search Box */}
          <div className="relative max-w-xl mx-auto mt-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search by topic, keyword, technology (e.g. Docker, Agent, LoRA)..."
              className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-300 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 text-sm font-medium transition"
              autoFocus
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
            <button
              onClick={() => setSelectedCategory('')}
              className={`text-xs px-3 py-1.5 rounded-full font-semibold transition ${
                selectedCategory === ''
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
              }`}
            >
              All Topics
            </button>
            {categories.map((c) => (
              <button
                key={c._id}
                onClick={() => setSelectedCategory(c.slug === selectedCategory ? '' : c.slug)}
                className={`text-xs px-3 py-1.5 rounded-full font-semibold transition ${
                  selectedCategory === c.slug
                    ? 'bg-teal-600 text-white'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-teal-500 hover:text-teal-600'
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>

        {/* Results summary */}
        {queryFromUrl && (
          <div className="text-sm text-slate-600 border-b border-slate-200 pb-3">
            Showing {meta.totalPosts} result(s) for{' '}
            <span className="font-bold text-slate-900">"{queryFromUrl}"</span>
          </div>
        )}

        {/* Results Grid */}
        <PostGrid
          posts={posts}
          loading={loading}
          emptyTitle="No matches found"
          emptyDesc={
            queryFromUrl
              ? `We couldn't find any articles matching "${queryFromUrl}". Try alternative keywords.`
              : 'Type a keyword above to start searching articles.'
          }
        />

        {/* Pagination */}
        <Pagination
          currentPage={meta.page}
          totalPages={meta.totalPages}
          onPageChange={handlePageChange}
        />
      </div>
    </>
  );
};
