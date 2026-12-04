import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';

// Layouts
import { PublicLayout } from './layouts/PublicLayout';
import { AdminLayout } from './components/admin/AdminLayout';

// Public Pages
import { HomePage } from './pages/HomePage';
import { BlogListingPage } from './pages/BlogListingPage';
import { BlogDetailPage } from './pages/BlogDetailPage';
import { CategoryPage } from './pages/CategoryPage';
import { AuthorPage } from './pages/AuthorPage';
import { SearchPage } from './pages/SearchPage';
import { NotFoundPage } from './pages/NotFoundPage';

// Admin Pages
import { AdminLoginPage } from './admin/AdminLoginPage';
import { AdminDashboardPage } from './admin/AdminDashboardPage';
import { AdminPostsPage } from './admin/AdminPostsPage';
import { AdminPostEditorPage } from './admin/AdminPostEditorPage';
import { AdminCategoriesPage } from './admin/AdminCategoriesPage';
import { AdminTagsPage } from './admin/AdminTagsPage';
import { AdminAuthorsPage } from './admin/AdminAuthorsPage';
import { AdminSettingsPage } from './admin/AdminSettingsPage';

function App() {
  return (
    <HelmetProvider>
      <AuthProvider>
        <ToastProvider>
          <BrowserRouter>
            <Routes>
              {/* Public Blog Website Routes */}
              <Route element={<PublicLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/blog" element={<BlogListingPage />} />
                <Route path="/blog/:slug" element={<BlogDetailPage />} />
                <Route path="/category/:slug" element={<CategoryPage />} />
                <Route path="/author/:slug" element={<AuthorPage />} />
                <Route path="/search" element={<SearchPage />} />
                <Route path="/404" element={<NotFoundPage />} />
              </Route>

              {/* Admin Login Route */}
              <Route path="/admin/login" element={<AdminLoginPage />} />

              {/* Protected Admin Console Routes */}
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<AdminDashboardPage />} />
                <Route path="posts" element={<AdminPostsPage />} />
                <Route path="posts/new" element={<AdminPostEditorPage />} />
                <Route path="posts/edit/:id" element={<AdminPostEditorPage />} />
                <Route path="categories" element={<AdminCategoriesPage />} />
                <Route path="tags" element={<AdminTagsPage />} />
                <Route path="authors" element={<AdminAuthorsPage />} />
                <Route path="settings" element={<AdminSettingsPage />} />
              </Route>

              {/* Catch-all 404 Route */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </BrowserRouter>
        </ToastProvider>
      </AuthProvider>
    </HelmetProvider>
  );
}

export default App;
