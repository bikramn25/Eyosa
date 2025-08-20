
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { ContentProvider } from '@/contexts/ContentContext';
import HomePage from '@/pages/HomePage';
import AdminLayout from '@/components/admin/AdminLayout';
import AdminDashboard from '@/pages/admin/AdminDashboard';
import ContentEditor from '@/pages/admin/ContentEditor';
import PageManagement from '@/pages/admin/PageManagement';
import BlogManagement from '@/pages/admin/BlogManagement';
import DynamicPage from '@/pages/DynamicPage';
import BlogPost from '@/pages/BlogPost';
import BlogList from '@/pages/BlogList';

function App() {
  return (
    <ContentProvider>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/blog" element={<BlogList />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="content-editor" element={<ContentEditor />} />
          <Route path="pages" element={<PageManagement />} />
          <Route path="blog" element={<BlogManagement />} />
        </Route>
        {/* Dynamic route for admin-created pages */}
        <Route path="*" element={<DynamicPage />} />
      </Routes>
    </ContentProvider>
  );
}

export default App;
  