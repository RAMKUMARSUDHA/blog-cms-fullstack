import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Users, Twitter, Github, Linkedin } from 'lucide-react';
import { authorService } from '../services/api';
import { ImageUpload } from '../components/admin/ImageUpload';
import { useToast } from '../context/ToastContext';
import { ConfirmModal } from '../components/common/ConfirmModal';
import { getImageUrl } from '../utils/formatters';

export const AdminAuthorsPage = () => {
  const [authors, setAuthors] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form state
  const [formOpen, setFormOpen] = useState(false);
  const [editingAuthor, setEditingAuthor] = useState(null);
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [bio, setBio] = useState('');
  const [profileImage, setProfileImage] = useState('');
  const [twitter, setTwitter] = useState('');
  const [github, setGithub] = useState('');
  const [linkedin, setLinkedin] = useState('');
  const [website, setWebsite] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Delete modal state
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [authorToDelete, setAuthorToDelete] = useState(null);

  const { showToast } = useToast();

  const fetchAuthors = async () => {
    try {
      setLoading(true);
      const res = await authorService.getAuthors();
      if (res.success) {
        setAuthors(res.data);
      }
    } catch (err) {
      showToast('Failed to load authors', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAuthors();
  }, []);

  const openCreateModal = () => {
    setEditingAuthor(null);
    setName('');
    setSlug('');
    setBio('');
    setProfileImage('');
    setTwitter('');
    setGithub('');
    setLinkedin('');
    setWebsite('');
    setFormOpen(true);
  };

  const openEditModal = (a) => {
    setEditingAuthor(a);
    setName(a.name);
    setSlug(a.slug);
    setBio(a.bio || '');
    setProfileImage(a.profileImage || '');
    setTwitter(a.socialLinks?.twitter || '');
    setGithub(a.socialLinks?.github || '');
    setLinkedin(a.socialLinks?.linkedin || '');
    setWebsite(a.socialLinks?.website || '');
    setFormOpen(true);
  };

  const handleNameChange = (e) => {
    const val = e.target.value;
    setName(val);
    if (!editingAuthor) {
      setSlug(
        val
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '')
      );
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      showToast('Author name is required', 'error');
      return;
    }

    const payload = {
      name,
      slug,
      bio,
      profileImage,
      socialLinks: {
        twitter,
        github,
        linkedin,
        website,
      },
    };

    try {
      setSubmitting(true);
      if (editingAuthor) {
        const res = await authorService.updateAuthor(editingAuthor._id, payload);
        if (res.success) {
          showToast('Author profile updated', 'success');
          fetchAuthors();
          setFormOpen(false);
        }
      } else {
        const res = await authorService.createAuthor(payload);
        if (res.success) {
          showToast('Author profile created', 'success');
          fetchAuthors();
          setFormOpen(false);
        }
      }
    } catch (err) {
      showToast(err.message || 'Operation failed', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const confirmDelete = async () => {
    if (!authorToDelete) return;
    try {
      const res = await authorService.deleteAuthor(authorToDelete._id);
      if (res.success) {
        showToast('Author deleted successfully', 'success');
        setAuthors((prev) => prev.filter((a) => a._id !== authorToDelete._id));
      }
    } catch (err) {
      showToast(err.message || 'Failed to delete author', 'error');
    } finally {
      setDeleteModalOpen(false);
      setAuthorToDelete(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Authors & Contributors
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Manage editorial staff, bios, avatars, and linked social profiles.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center space-x-2 px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs rounded-xl shadow-sm transition"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Author</span>
        </button>
      </div>

      {/* Authors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full py-12 text-center text-slate-400">
            Loading authors...
          </div>
        ) : authors.length === 0 ? (
          <div className="col-span-full py-12 text-center text-slate-400">
            No authors found.
          </div>
        ) : (
          authors.map((a) => (
            <div
              key={a._id}
              className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center space-x-4 mb-4">
                  <img
                    src={getImageUrl(a.profileImage)}
                    alt={a.name}
                    className="w-14 h-14 rounded-full object-cover ring-2 ring-slate-100"
                  />
                  <div>
                    <h3 className="font-bold text-base text-slate-900">{a.name}</h3>
                    <p className="text-xs font-mono text-slate-400">/author/{a.slug}</p>
                    <span className="inline-block mt-1 text-[11px] font-semibold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-full border border-teal-200">
                      {a.postCount || 0} articles
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed mb-4">
                  {a.bio || 'No biography written.'}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center space-x-2 text-slate-400">
                  {a.socialLinks?.twitter && <Twitter className="w-3.5 h-3.5" />}
                  {a.socialLinks?.github && <Github className="w-3.5 h-3.5" />}
                  {a.socialLinks?.linkedin && <Linkedin className="w-3.5 h-3.5" />}
                </div>

                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => openEditModal(a)}
                    className="p-1.5 text-slate-400 hover:text-teal-600 hover:bg-slate-100 rounded-lg transition"
                    title="Edit Author"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      setAuthorToDelete(a);
                      setDeleteModalOpen(true);
                    }}
                    className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
                    title="Delete Author"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Author Create/Edit Modal */}
      {formOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold text-slate-900 mb-4">
              {editingAuthor ? 'Edit Author Profile' : 'Add New Author'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <ImageUpload
                value={profileImage}
                onChange={setProfileImage}
                label="Author Avatar / Photo"
              />

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Author Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={handleNameChange}
                  placeholder="e.g., Sarah Connor"
                  className="w-full text-sm px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Author Slug
                </label>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="sarah-connor"
                  className="w-full text-sm px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono text-slate-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Biography
                </label>
                <textarea
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Principal engineer, author, and distributed systems researcher..."
                  className="w-full text-sm px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                    Twitter / X
                  </label>
                  <input
                    type="url"
                    value={twitter}
                    onChange={(e) => setTwitter(e.target.value)}
                    placeholder="https://twitter.com/..."
                    className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                    GitHub Profile
                  </label>
                  <input
                    type="url"
                    value={github}
                    onChange={(e) => setGithub(e.target.value)}
                    placeholder="https://github.com/..."
                    className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                    LinkedIn Profile
                  </label>
                  <input
                    type="url"
                    value={linkedin}
                    onChange={(e) => setLinkedin(e.target.value)}
                    placeholder="https://linkedin.com/in/..."
                    className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                    Personal Website
                  </label>
                  <input
                    type="url"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    placeholder="https://example.com"
                    className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2 text-xs font-bold text-white bg-teal-600 hover:bg-teal-700 disabled:opacity-50 rounded-xl shadow-md transition"
                >
                  {submitting ? 'Saving...' : editingAuthor ? 'Update Author' : 'Create Author'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={deleteModalOpen}
        title="Delete Author"
        message={`Are you sure you want to delete "${authorToDelete?.name}"? You cannot delete an author who currently has published articles.`}
        onConfirm={confirmDelete}
        onCancel={() => {
          setDeleteModalOpen(false);
          setAuthorToDelete(null);
        }}
      />
    </div>
  );
};
