import { useState, useEffect } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { ArrowLeft, Folder } from 'lucide-react';
import { categoryService } from '../services/api';
import { SEO } from '../components/common/SEO';
import { PostGrid } from '../components/blog/PostGrid';
import { Pagination } from '../components/common/Pagination';

export const CategoryPage = () => {
  const { slug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const [category, setCategory] = useState(null);
  const [posts, setPosts] = useState([]);
  const [meta, setMeta] = useState({ page: 1, totalPages: 1, totalPosts: 0 });
  const [loading, setLoading] = useState(true);

  const currentPage = parseInt(searchParams.get('page') || '1', 10);

  useEffect(() => {
    const fetchCategoryData = async () => {
      try {
        setLoading(true);
        const res = await categoryService.getCategoryPosts(slug, { page: currentPage, limit: 9 });
        if (res.success && res.data) {
          setCategory(res.data.category);
          setPosts(res.data.posts);
          if (res.meta) setMeta(res.meta);
        }
      } catch (error) {
        console.error('Failed to load category:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategoryData();
  }, [slug, currentPage]);

  const handlePageChange = (newPage) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', newPage.toString());
    setSearchParams(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <SEO
        title={category?.name ? `${category.name} Articles` : 'Category'}
        description={category?.description || `Explore articles categorized under ${category?.name}.`}
      />

      <div className="space-y-10">
        {/* Category Header Banner */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-8 sm:p-12 shadow-sm">
          <Link
            to="/blog"
            className="inline-flex items-center space-x-1.5 text-xs font-bold text-slate-500 hover:text-teal-600 transition mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Articles</span>
          </Link>

          <div className="flex items-center space-x-3 text-teal-600 font-bold text-xs uppercase tracking-wider mb-2">
            <Folder className="w-4 h-4" />
            <span>Category Archive</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {category?.name || 'Category'}
          </h1>

          <p className="mt-3 text-base text-slate-600 max-w-2xl leading-relaxed">
            {category?.description || 'Browse all architectural dispatches and tutorials in this section.'}
          </p>

          <div className="mt-6 pt-6 border-t border-slate-100 text-xs font-semibold text-slate-400">
            Total Articles: <span className="text-slate-900 font-bold">{meta.totalPosts}</span>
          </div>
        </div>

        {/* Category Posts Grid */}
        <PostGrid
          posts={posts}
          loading={loading}
          emptyTitle="No articles in this category"
          emptyDesc="We haven't published articles under this category yet. Check back soon!"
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
