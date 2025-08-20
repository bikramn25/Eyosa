import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, Eye, Search, Globe, FileText, ChevronRight, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from "@/components/ui/use-toast";
import { useContent } from '@/contexts/ContentContext';

const PageManagement = () => {
  const { toast } = useToast();
  const { 
    pages, 
    createPage, 
    updatePage, 
    deletePage, 
    publishPage, 
    unpublishPage
  } = useContent();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingPage, setEditingPage] = useState(null);
  const [expandedPages, setExpandedPages] = useState(new Set());
  const [newPage, setNewPage] = useState({
    title: '',
    slug: '',
    content: '',
    parentId: null
  });

  // Helper functions for page hierarchy
  const getRootPages = () => {
    return pages.filter(page => !page.parentId);
  };

  const getPageHierarchy = () => {
    const rootPages = pages.filter(page => !page.parentId);
    return rootPages.map(page => ({
      ...page,
      children: pages.filter(child => child.parentId === page.id)
    }));
  };

  const rootPages = getRootPages();
  const pageHierarchy = getPageHierarchy();

  const filteredPages = pages.filter(page => 
    page.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    page.slug.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const togglePageExpansion = (pageId) => {
    const newExpanded = new Set(expandedPages);
    if (newExpanded.has(pageId)) {
      newExpanded.delete(pageId);
    } else {
      newExpanded.add(pageId);
    }
    setExpandedPages(newExpanded);
  };

  const handleCreatePage = () => {
    if (newPage.title && newPage.slug && newPage.content) {
      createPage(newPage);
      setNewPage({ title: '', slug: '', content: '', parentId: null });
      setShowCreateModal(false);
      toast({
        title: "Page Created",
        description: `${newPage.title} has been created successfully.`,
      });
    }
  };

  const handleUpdatePage = () => {
    if (editingPage && newPage.title && newPage.slug && newPage.content) {
      updatePage(editingPage.id, newPage);
      setEditingPage(null);
      setNewPage({ title: '', slug: '', content: '', parentId: null });
      setShowCreateModal(false);
      toast({
        title: "Page Updated",
        description: `${newPage.title} has been updated successfully.`,
      });
    }
  };

  const handleDeletePage = (pageId) => {
    deletePage(pageId);
    toast({
      title: "Page Deleted",
      description: "The page has been deleted successfully.",
    });
  };

  const handleToggleStatus = (page) => {
    if (page.status === 'published') {
      unpublishPage(page.id);
      toast({
        title: "Page Unpublished",
        description: `${page.title} is now a draft.`,
      });
    } else {
      publishPage(page.id);
      toast({
        title: "Page Published",
        description: `${page.title} is now live on the website.`,
      });
    }
  };

  const startEdit = (page) => {
    setEditingPage(page);
    setNewPage({
      title: page.title,
      slug: page.slug,
      content: page.content || '',
      parentId: page.parentId || null
    });
    setShowCreateModal(true);
  };

  const resetForm = () => {
    setEditingPage(null);
    setNewPage({ title: '', slug: '', content: '', parentId: null });
    setShowCreateModal(false);
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Page Management</h1>
          <p className="text-gray-600">Create, edit, and manage your website pages</p>
        </div>
        <Button 
          onClick={() => setShowCreateModal(true)}
          className="bg-[#2a4b27] hover:bg-[#3a5b37] text-white"
        >
          <Plus className="h-4 w-4 mr-2" />
          Create New Page
        </Button>
      </motion.div>

      {/* Search */}
      <motion.div
        className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <input
            type="text"
            placeholder="Search pages..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8bc34a] focus:border-transparent"
          />
        </div>
      </motion.div>

      {/* Pages Table with Hierarchy */}
      <motion.div
        className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Page</th>
                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">URL</th>
                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Modified</th>
                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {pageHierarchy.map((page, index) => (
                <React.Fragment key={page.id}>
                  {/* Parent Page Row */}
                  <motion.tr
                    className="hover:bg-gray-50"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-center">
                        {page.children.length > 0 && (
                          <button
                            onClick={() => togglePageExpansion(page.id)}
                            className="mr-2 p-1 hover:bg-gray-200 rounded"
                          >
                            {expandedPages.has(page.id) ? (
                              <ChevronDown className="h-4 w-4" />
                            ) : (
                              <ChevronRight className="h-4 w-4" />
                            )}
                          </button>
                        )}
                        <FileText className="h-5 w-5 text-gray-400 mr-3" />
                        <span className="font-medium text-gray-900">{page.title}</span>
                        {page.children.length > 0 && (
                          <span className="ml-2 text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                            {page.children.length} sub-page{page.children.length !== 1 ? 's' : ''}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-6 text-gray-600">{page.slug}</td>
                    <td className="py-4 px-6">
                      <button
                        onClick={() => handleToggleStatus(page)}
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full cursor-pointer hover:opacity-80 transition-opacity ${
                          page.status === 'published' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        {page.status}
                      </button>
                    </td>
                    <td className="py-4 px-6 text-gray-600">{page.lastModified}</td>
                    <td className="py-4 px-6">
                      <div className="flex space-x-2">
                        {page.status === 'published' && (
                          <a 
                            href={page.slug} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                            title="View Page"
                          >
                            <Globe className="h-4 w-4" />
                          </a>
                        )}
                        <button 
                          onClick={() => startEdit(page)}
                          className="p-2 text-green-600 hover:bg-green-50 rounded"
                          title="Edit Page"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button 
                          onClick={() => handleDeletePage(page.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded"
                          title="Delete Page"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                  
                  {/* Child Pages Rows */}
                  {expandedPages.has(page.id) && page.children.map((child, childIndex) => (
                    <motion.tr
                      key={child.id}
                      className="hover:bg-gray-50 bg-gray-25"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: (index * 0.1) + (childIndex * 0.05) }}
                    >
                      <td className="py-4 px-6">
                        <div className="flex items-center pl-8">
                          <FileText className="h-4 w-4 text-gray-300 mr-3" />
                          <span className="text-gray-700">{child.title}</span>
                          <span className="ml-2 text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                            Sub-page
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-gray-600">{child.slug}</td>
                      <td className="py-4 px-6">
                        <button
                          onClick={() => handleToggleStatus(child)}
                          className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full cursor-pointer hover:opacity-80 transition-opacity ${
                            child.status === 'published' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-yellow-100 text-yellow-800'
                          }`}
                        >
                          {child.status}
                        </button>
                      </td>
                      <td className="py-4 px-6 text-gray-600">{child.lastModified}</td>
                      <td className="py-4 px-6">
                        <div className="flex space-x-2">
                          {child.status === 'published' && (
                            <a 
                              href={child.slug} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                              title="View Page"
                            >
                              <Globe className="h-4 w-4" />
                            </a>
                          )}
                          <button 
                            onClick={() => startEdit(child)}
                            className="p-2 text-green-600 hover:bg-green-50 rounded"
                            title="Edit Page"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button 
                            onClick={() => handleDeletePage(child.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded"
                            title="Delete Page"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Create/Edit Page Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <motion.div
            className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {editingPage ? 'Edit Page' : 'Create New Page'}
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Page Title</label>
                  <input
                    type="text"
                    value={newPage.title}
                    onChange={(e) => setNewPage({...newPage, title: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8bc34a] focus:border-transparent"
                    placeholder="Enter page title"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">URL Slug</label>
                  <input
                    type="text"
                    value={newPage.slug}
                    onChange={(e) => setNewPage({...newPage, slug: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8bc34a] focus:border-transparent"
                    placeholder="/page-url"
                  />
                  <p className="text-xs text-gray-500 mt-1">URL path for the page (e.g., /about, /services)</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Parent Page (Optional)</label>
                  <select
                    value={newPage.parentId || ''}
                    onChange={(e) => setNewPage({...newPage, parentId: e.target.value ? parseInt(e.target.value) : null})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8bc34a] focus:border-transparent"
                  >
                    <option value="">No Parent (Root Page)</option>
                    {rootPages.map(page => (
                      <option key={page.id} value={page.id}>{page.title}</option>
                    ))}
                  </select>
                  <p className="text-xs text-gray-500 mt-1">Select a parent page to create this as a sub-page</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Page Content</label>
                  <textarea
                    value={newPage.content}
                    onChange={(e) => setNewPage({...newPage, content: e.target.value})}
                    rows={10}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8bc34a] focus:border-transparent resize-none"
                    placeholder="Enter page content..."
                  />
                </div>
              </div>
            </div>
            
            <div className="flex space-x-3 px-6 pb-6">
              <Button 
                onClick={resetForm}
                className="flex-1 bg-gray-600 hover:bg-gray-700 text-white"
              >
                Cancel
              </Button>
              <Button 
                onClick={editingPage ? handleUpdatePage : handleCreatePage}
                className="flex-1 bg-[#2a4b27] hover:bg-[#3a5b37] text-white"
              >
                {editingPage ? 'Update Page' : 'Create Page'}
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default PageManagement;