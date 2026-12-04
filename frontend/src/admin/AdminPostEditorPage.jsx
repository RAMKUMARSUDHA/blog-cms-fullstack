import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Save,
  Send,
  Clock,
  Eye,
  Sparkles,
  Check,
  Calendar,
  AlertCircle,
  X,
} from 'lucide-react';
import { postService, categoryService, tagService, authorService } from '../services/api';
import { RichTextEditor } from '../components/admin/RichTextEditor';
import { ImageUpload } from '../components/admin/ImageUpload';
import { useToast } from '../context/ToastContext';
import { SEO } from '../components/common/SEO';

export const AdminPostEditorPage = () => {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();
  const { showToast } = useToast();

  // Form State
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [featuredImage, setFeaturedImage] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState('');
  const [tags, setTags] = useState([]);
  const [status, setStatus] = useState('draft');
  const [isFeatured, setIsFeatured] = useState(false);
  const [scheduledAt, setScheduledAt] = useState('');
  const [seoTitle, setSeoTitle] = useState('');
  const [seoDescription, setSeoDescription] = useState('');

  // Dropdown options
  const [authorsList, setAuthorsList] = useState([]);
  const [categoriesList, setCategoriesList] = useState([]);
  const [tagsList, setTagsList] = useState([]);

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEditing);
  const [previewOpen, setPreviewOpen] = useState(false);

  // Fetch authors, categories, tags
  useEffect(() => {
    const fetchMetadata = async () => {
      try {
        const [authRes, catRes, tagRes] = await Promise.all([
          authorService.getAuthors(),
          categoryService.getCategories(),
          tagService.getTags(),
        ]);
        if (authRes.success) {
          setAuthorsList(authRes.data);
          if (!isEditing && authRes.data.length > 0) setAuthor(authRes.data[0]._id);
        }
        if (catRes.success) {
          setCategoriesList(catRes.data);
          if (!isEditing && catRes.data.length > 0) setCategory(catRes.data[0]._id);
        }
        if (tagRes.success) setTagsList(tagRes.data);
      } catch (err) {
        showToast('Failed to load form options', 'error');
      }
    };

    fetchMetadata();
  }, [isEditing]);

  // Fetch post details if editing
  useEffect(() => {
    if (!id) return;

    const fetchPost = async () => {
      try {
        setFetching(true);
        const res = await postService.getAdminPostById(id);
        if (res.success && res.data) {
          const p = res.data;
          setTitle(p.title || '');
          setSlug(p.slug || '');
          setExcerpt(p.excerpt || '');
          setContent(p.content || '');
          setFeaturedImage(p.featuredImage || '');
          setAuthor(p.author?._id || p.author || '');
          setCategory(p.category?._id || p.category || '');
          setTags(p.tags ? p.tags.map((t) => t._id || t) : []);
          setStatus(p.status || 'draft');
          setIsFeatured(Boolean(p.isFeatured));
          setScheduledAt(
            p.scheduledAt ? new Date(p.scheduledAt).toISOString().slice(0, 16) : ''
          );
          setSeoTitle(p.seoTitle || '');
          setSeoDescription(p.seoDescription || '');
        }
      } catch (err) {
        showToast('Failed to load post for editing', 'error');
        navigate('/admin/posts');
      } finally {
        setFetching(false);
      }
    };

    fetchPost();
  }, [id]);

  // Handle title change and auto slug
  const handleTitleChange = (e) => {
    const newTitle = e.target.value;
    setTitle(newTitle);
    if (!isEditing && (!slug || slug === '')) {
      const autoSlug = newTitle
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      setSlug(autoSlug);
    }
  };

  const handleTagToggle = (tagId) => {
    if (tags.includes(tagId)) {
      setTags(tags.filter((t) => t !== tagId));
    } else {
      setTags([...tags, tagId]);
    }
  };

  const handleSubmit = async (targetStatus) => {
    if (!title.trim()) {
      showToast('Article title is required', 'error');
      return;
    }
    if (!excerpt.trim()) {
      showToast('Article excerpt is required', 'error');
      return;
    }
    if (!content.trim()) {
      showToast('Article content cannot be empty', 'error');
      return;
    }
    if (!category) {
      showToast('Please select a category', 'error');
      return;
    }
    if (!author) {
      showToast('Please select an author', 'error');
      return;
    }

    if (targetStatus === 'scheduled') {
      if (!scheduledAt) {
        showToast('Please select a future date and time for scheduled publishing', 'error');
        return;
      }
      const sDate = new Date(scheduledAt);
      if (sDate <= new Date()) {
        showToast('Scheduled time must be in the future', 'error');
        return;
      }
    }

    const payload = {
      title,
      slug,
      excerpt,
      content,
      featuredImage,
      author,
      category,
      tags,
      status: targetStatus,
      isFeatured,
      scheduledAt: targetStatus === 'scheduled' ? new Date(scheduledAt).toISOString() : null,
      seoTitle: seoTitle || title,
      seoDescription: seoDescription || excerpt,
    };

    try {
      setLoading(true);
      if (isEditing) {
        const res = await postService.updatePost(id, payload);
        if (res.success) {
          showToast(`Article updated successfully (${targetStatus})`, 'success');
          navigate('/admin/posts');
        }
      } else {
        const res = await postService.createPost(payload);
        if (res.success) {
          showToast(`Article created successfully (${targetStatus})`, 'success');
          navigate('/admin/posts');
        }
      }
    } catch (err) {
      showToast(err.message || 'Failed to save post', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="py-20 flex flex-col items-center justify-center space-y-4">
        <div className="w-10 h-10 border-4 border-teal-500/20 border-t-teal-500 rounded-full animate-spin" />
        <p className="text-sm font-semibold text-slate-500">Loading article editor...</p>
      </div>
    );
  }

  return (
    <>
      <SEO title={isEditing ? `Edit: ${title}` : 'Write New Article | Admin'} />

      <div className="space-y-6 pb-20">
        {/* Top Action Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="flex items-center space-x-3">
            <Link
              to="/admin/posts"
              className="p-2 text-slate-400 hover:text-slate-800 hover:bg-slate-200 rounded-xl transition"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                {isEditing ? 'Edit Publication' : 'Create Publication'}
              </h2>
              <p className="text-xs text-slate-500">
                {isEditing ? `Modifying ID: ${id}` : 'Drafting new technical article'}
              </p>
            </div>
          </div>

          {/* Publishing Action Buttons */}
          <div className="flex items-center space-x-2">
            {/* Preview Button */}
            <button
              type="button"
              onClick={() => setPreviewOpen(!previewOpen)}
              className="px-3.5 py-2 text-xs font-bold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl transition flex items-center space-x-1.5"
            >
              <Eye className="w-4 h-4 text-slate-500" />
              <span>{previewOpen ? 'Close Preview' : 'Live Preview'}</span>
            </button>

            {/* Save Draft */}
            <button
              type="button"
              disabled={loading}
              onClick={() => handleSubmit('draft')}
              className="px-4 py-2 text-xs font-bold text-slate-700 bg-slate-200 hover:bg-slate-300 disabled:opacity-50 rounded-xl transition flex items-center space-x-1.5"
            >
              <Save className="w-4 h-4" />
              <span>Save Draft</span>
            </button>

            {/* Schedule Button */}
            <button
              type="button"
              disabled={loading}
              onClick={() => {
                if (status !== 'scheduled') {
                  setStatus('scheduled');
                  showToast('Choose date and click Schedule Publish', 'info');
                } else {
                  handleSubmit('scheduled');
                }
              }}
              className="px-4 py-2 text-xs font-bold text-amber-900 bg-amber-100 hover:bg-amber-200 disabled:opacity-50 rounded-xl transition flex items-center space-x-1.5"
            >
              <Clock className="w-4 h-4 text-amber-700" />
              <span>Schedule</span>
            </button>

            {/* Publish Now */}
            <button
              type="button"
              disabled={loading}
              onClick={() => handleSubmit('published')}
              className="px-5 py-2 text-xs font-bold text-white bg-teal-600 hover:bg-teal-700 disabled:opacity-50 rounded-xl shadow-md transition flex items-center space-x-1.5"
            >
              <Send className="w-4 h-4" />
              <span>Publish Now</span>
            </button>
          </div>
        </div>

        {/* Schedule Date Banner if status is scheduled */}
        {status === 'scheduled' && (
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-in fade-in">
            <div className="flex items-center space-x-3 text-amber-800">
              <Calendar className="w-5 h-5 text-amber-600 flex-shrink-0" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider">Scheduled Publication</p>
                <p className="text-xs text-amber-700">
                  Select the future UTC/Local time when the background cron will automatically publish this article.
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="datetime-local"
                value={scheduledAt}
                onChange={(e) => setScheduledAt(e.target.value)}
                className="px-3 py-1.5 text-xs font-medium bg-white border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              <button
                type="button"
                onClick={() => setStatus('draft')}
                className="p-1 text-amber-600 hover:text-amber-800"
                title="Cancel schedule"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Live Preview Modal / Split Drawer */}
        {previewOpen && (
          <div className="bg-white border-2 border-teal-500 rounded-3xl p-6 sm:p-10 shadow-2xl mb-8">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-6">
              <span className="text-xs font-extrabold text-teal-600 uppercase tracking-widest">
                Article Live Preview
              </span>
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-800 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h1 className="text-3xl font-extrabold text-slate-900 mb-3">
              {title || 'Untitled Article'}
            </h1>
            <p className="text-slate-500 text-lg font-serif mb-6">
              {excerpt || 'Lead excerpt summary will appear here...'}
            </p>

            {featuredImage && (
              <img
                src={featuredImage}
                alt="Preview"
                className="aspect-[16/9] w-full rounded-2xl object-cover mb-8"
              />
            )}

            <div
              className="prose max-w-none text-slate-800"
              dangerouslySetInnerHTML={{ __html: content || '<p>No content written yet.</p>' }}
            />
          </div>
        )}

        {/* Main Editor Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Content Column (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            {/* Title Input */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Article Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={handleTitleChange}
                  placeholder="e.g., Architecting Fault-Tolerant Distributed Storage in 2026"
                  className="w-full text-lg sm:text-xl font-bold px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition"
                />
              </div>

              {/* Slug Input */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Permalink Slug
                </label>
                <div className="flex items-center text-xs font-mono bg-slate-100 px-3 py-2 rounded-xl text-slate-500">
                  <span className="text-slate-400">/blog/</span>
                  <input
                    type="text"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    placeholder="post-slug-url"
                    className="flex-1 bg-transparent border-none focus:outline-none text-slate-800 font-semibold"
                  />
                </div>
              </div>

              {/* Excerpt */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Article Lead Excerpt *
                </label>
                <textarea
                  rows={3}
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  placeholder="Brief 1-2 sentence synopsis summarizing key technical takeaways for readers..."
                  className="w-full text-sm px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition"
                />
              </div>
            </div>

            {/* Rich Text Editor */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-3">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                Full Article Content *
              </label>
              <RichTextEditor
                content={content}
                onChange={setContent}
                placeholder="Write in markdown or formatted text with headers, code blocks, quotes, and images..."
              />
            </div>

            {/* SEO Optimization Card */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
              <div className="flex items-center space-x-2 text-slate-900 font-bold text-sm">
                <Sparkles className="w-4 h-4 text-teal-600" />
                <span>Search Engine Optimization (SEO Metadata)</span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
                  SEO Meta Title
                </label>
                <input
                  type="text"
                  value={seoTitle}
                  onChange={(e) => setSeoTitle(e.target.value)}
                  placeholder={title || 'Custom search engine title...'}
                  className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
                  SEO Meta Description
                </label>
                <textarea
                  rows={2}
                  value={seoDescription}
                  onChange={(e) => setSeoDescription(e.target.value)}
                  placeholder={excerpt || 'Meta description for Google & Twitter cards...'}
                  className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                />
              </div>
            </div>
          </div>

          {/* Right Publishing Sidebar (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Featured Image Upload */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
              <ImageUpload
                value={featuredImage}
                onChange={setFeaturedImage}
                label="Featured Cover Image"
              />
            </div>

            {/* Classification Card */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-5">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-3">
                Classification & Contributor
              </h3>

              {/* Author Selection */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Author Contributor *
                </label>
                <select
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="w-full text-sm py-2.5 px-3 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:outline-none cursor-pointer"
                >
                  <option value="">Select Author</option>
                  {authorsList.map((a) => (
                    <option key={a._id} value={a._id}>
                      {a.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Category Selection */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Primary Category *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full text-sm py-2.5 px-3 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:outline-none cursor-pointer"
                >
                  <option value="">Select Category</option>
                  {categoriesList.map((c) => (
                    <option key={c._id} value={c._id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Tag Selection Multi-Pills */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Associated Tags
                </label>
                <div className="flex flex-wrap gap-1.5 max-h-48 overflow-y-auto p-1">
                  {tagsList.map((t) => {
                    const isSelected = tags.includes(t._id);
                    return (
                      <button
                        type="button"
                        key={t._id}
                        onClick={() => handleTagToggle(t._id)}
                        className={`text-xs px-2.5 py-1 rounded-lg font-medium transition flex items-center space-x-1 ${
                          isSelected
                            ? 'bg-teal-600 text-white shadow-sm'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3" />}
                        <span>{t.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Featured Flag Toggle */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-800">Pin as Featured Story</p>
                  <p className="text-[11px] text-slate-400">Shows in top hero section</p>
                </div>
                <input
                  type="checkbox"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                  className="w-5 h-5 text-teal-600 rounded focus:ring-teal-500 cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
