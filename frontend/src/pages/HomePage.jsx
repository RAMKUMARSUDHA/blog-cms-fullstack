import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, ArrowRight } from 'lucide-react';
import { postService, categoryService } from '../services/api';
import { SEO } from '../components/common/SEO';
import { FeaturedHero } from '../components/blog/FeaturedHero';
import { PostGrid } from '../components/blog/PostGrid';
import { CategoryPills } from '../components/blog/CategoryPills';
import { NewsletterCard } from '../components/blog/NewsletterCard';
import { formatDate, getImageUrl } from '../utils/formatters';

export const HomePage = () => {
  const [featuredPosts, setFeaturedPosts] = useState([]);
  const [latestPosts, setLatestPosts] = useState([]);
  const [popularPosts, setPopularPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        setLoading(true);
        const [featRes, latestRes, popRes, catRes] = await Promise.all([
          postService.getFeatured(3),
          postService.getPosts({ limit: 6, sort: 'latest' }),
          postService.getPopular(4),
          categoryService.getCategories(),
        ]);

        if (featRes.success) setFeaturedPosts(featRes.data);
        if (latestRes.success) setLatestPosts(latestRes.data);
        if (popRes.success) setPopularPosts(popRes.data);
        if (catRes.success) setCategories(catRes.data);
      } catch (error) {
        console.error('Error fetching home data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  return (
    <>
      <SEO
        title="KRONOS | Engineering & Architecture Journal"
        description="Deep dives into distributed systems, modern web architectures, autonomous AI agents, and resilient cloud engineering."
      />

      <div className="space-y-12">
        {/* Featured Editorial Hero */}
        <FeaturedHero posts={featuredPosts} />

        {/* Category Pills Navigation */}
        <div className="py-2">
          <CategoryPills categories={categories} />
        </div>

        {/* Main Grid: Latest Posts + Popular Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Latest Posts (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                  Latest Dispatches
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Fresh articles and architectural breakdowns from our engineering contributors.
                </p>
              </div>

              <Link
                to="/blog"
                className="inline-flex items-center space-x-1 text-xs font-bold text-teal-600 hover:text-teal-700 transition"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <PostGrid
              posts={latestPosts}
              loading={loading}
              emptyTitle="No articles published yet"
              emptyDesc="Check back soon for latest engineering publications."
            />
          </div>

          {/* Popular / Most Read Sidebar (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center space-x-2 text-slate-900 font-bold text-lg border-b border-slate-200 pb-3">
              <TrendingUp className="w-5 h-5 text-teal-600" />
              <h3>Trending & Popular</h3>
            </div>

            <div className="space-y-4">
              {popularPosts.map((post, idx) => (
                <article
                  key={post._id}
                  className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-sm hover:shadow-md transition flex items-start space-x-4 group"
                >
                  <span className="text-2xl font-extrabold text-slate-300 group-hover:text-teal-500 transition w-6 text-center">
                    0{idx + 1}
                  </span>

                  <div className="flex-1">
                    {post.category && (
                      <Link
                        to={`/category/${post.category.slug}`}
                        className="text-[11px] font-bold text-teal-600 hover:underline uppercase tracking-wider block mb-1"
                      >
                        {post.category.name}
                      </Link>
                    )}
                    <Link to={`/blog/${post.slug}`}>
                      <h4 className="font-bold text-sm text-slate-900 group-hover:text-teal-600 transition leading-snug line-clamp-2">
                        {post.title}
                      </h4>
                    </Link>
                    <div className="flex items-center space-x-2 text-[11px] text-slate-400 mt-2">
                      <span>{formatDate(post.publishedAt)}</span>
                      <span>•</span>
                      <span>{post.views} views</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Topic Cloud Banner */}
            <div className="bg-slate-100 rounded-2xl p-5 border border-slate-200/80">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                Explore Core Topics
              </h4>
              <div className="flex flex-wrap gap-2">
                {categories.map((c) => (
                  <Link
                    key={c._id}
                    to={`/category/${c.slug}`}
                    className="text-xs bg-white text-slate-700 px-3 py-1.5 rounded-lg border border-slate-200 hover:border-teal-500 hover:text-teal-600 transition font-medium"
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Signup Banner */}
        <NewsletterCard />
      </div>
    </>
  );
};
