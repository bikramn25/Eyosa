import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit, Trash2, Eye, Calendar, Tag, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from "@/components/ui/use-toast";
import { useContent } from '@/contexts/ContentContext';

const BlogManagement = () => {
  const { toast } = useToast();
  const { 
    blogPosts, 
    createBlogPost, 
    updateBlogPost, 
    deleteBlogPost, 
    publishBlogPost, 
    unpublishBlogPost 
  } = useContent();
  
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [newPost, setNewPost] = useState({
    title: '',
    category: '',
    content: '',
    excerpt: ''
  });

  const categories = ['SUSTAINABILITY', 'YOUTH PROGRAMS', 'TECHNOLOGY', 'EVENTS', 'RESEARCH'];

  const handleCreatePost = () => {
    if (newPost.title && newPost.category && newPost.content) {
      createBlogPost(newPost);
      setNewPost({ title: '', category: '', content: '', excerpt: '' });
      setShowCreateModal(false);
      toast({
        title: "Blog Post Created",
        description: `${newPost.title} has been created successfully.`,
      });
    }
  };

  const handleUpdatePost = () => {
    if (editingPost && newPost.title && newPost.category && newPost.content) {
      updateBlogPost(editingPost.id, newPost);
      setEditingPost(null);
      setNewPost({ title: '', category: '', content: '', excerpt: '' });
      setShowCreateModal(false);
      toast({
        title: "Blog Post Updated",
        description: `${newPost.title} has been updated successfully.`,
      });
    }
  };

  const handleDeletePost = (postId) => {
    deleteBlogPost(postId);
    toast({
      title: "Post Deleted",
      description: "The blog post has been deleted successfully.",
    });
  };

  const handleToggleStatus = (post) => {
    if (post.status === 'published') {
      unpublishBlogPost(post.id);
      toast({
        title: "Post Unpublished",
        description: `${post.title} is now a draft.`,
      });
    } else {
      publishBlogPost(post.id);
      toast({
        title: "Post Published",
        description: `${post.title} is now live on the website.`,
      });
    }
  };

  const startEdit = (post) => {
    setEditingPost(post);
    setNewPost({
      title: post.title,
      category: post.category,
      content: post.content || '',
      excerpt: post.excerpt || ''
    });
    setShowCreateModal(true);
  };

  const resetForm = () => {
    setEditingPost(null);
    setNewPost({ title: '', category: '', content: '', excerpt: '' });
    setShowCreateModal(false);
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        delay: i * 0.1,
        duration: 0.6,
        ease: "easeOut"
      }
    }),
    hover: {
      y: -8,
      scale: 1.02,
      boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  const buttonVariants = {
    hover: {
      scale: 1.05,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10
      }
    },
    tap: {
      scale: 0.95
    }
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex items-center justify-between"
      >
        <div>
          <motion.h1 
            className="text-3xl font-bold bg-gradient-to-r from-green-800 to-green-600 bg-clip-text text-transparent"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Blog Management
          </motion.h1>
          <motion.p 
            className="text-gray-600 mt-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Create and manage your blog posts
          </motion.p>
        </div>
        <motion.div
          variants={buttonVariants}
          whileHover="hover"
          whileTap="tap"
        >
          <Button 
            onClick={() => setShowCreateModal(true)}
            className="bg-gradient-to-r from-green-700 to-green-800 hover:from-green-800 hover:to-green-900 text-white shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <motion.div
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.3 }}
            >
              <Plus className="h-4 w-4 mr-2" />
            </motion.div>
            Create New Post
          </Button>
        </motion.div>
      </motion.div>

      {/* Blog Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogPosts.map((post, index) => (
          <motion.div
            key={post.id}
            className="bg-white rounded-xl shadow-lg border border-green-100 overflow-hidden backdrop-blur-sm"
            custom={index}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            whileHover="hover"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <motion.span 
                  className="inline-flex px-3 py-1 text-xs font-bold rounded-full bg-gradient-to-r from-green-600 to-green-700 text-white shadow-md"
                  whileHover={{ scale: 1.05 }}
                >
                  {post.category}
                </motion.span>
                <motion.button
                  onClick={() => handleToggleStatus(post)}
                  className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full cursor-pointer transition-all duration-300 shadow-sm hover:shadow-md ${
                    post.status === 'published' 
                      ? 'bg-green-100 text-green-800 hover:bg-green-200' 
                      : 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {post.status}
                </motion.button>
              </div>
              
              <motion.h3 
                className="text-lg font-bold text-gray-900 mb-3 line-clamp-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.1 + 0.3 }}
              >
                {post.title}
              </motion.h3>
              
              <motion.p 
                className="text-gray-600 text-sm mb-4 line-clamp-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.1 + 0.4 }}
              >
                {post.excerpt}
              </motion.p>
              
              <motion.div 
                className="flex items-center text-xs text-gray-500 mb-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.1 + 0.5 }}
              >
                <Calendar className="h-3 w-3 mr-1" />
                <span>{post.date}</span>
                <span className="mx-2">•</span>
                <span className="font-medium">{post.author}</span>
              </motion.div>
              
              <div className="flex space-x-2">
                {post.status === 'published' && (
                  <motion.a 
                    href={`/blog/${post.slug}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1 p-2 text-blue-600 hover:bg-blue-50 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-center"
                    title="View Post"
                    whileHover={{ scale: 1.05, backgroundColor: "rgb(239 246 255)" }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Globe className="h-4 w-4" />
                  </motion.a>
                )}
                <motion.button 
                  onClick={() => startEdit(post)}
                  className="flex-1 p-2 text-green-600 hover:bg-green-50 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-center"
                  title="Edit Post"
                  whileHover={{ scale: 1.05, backgroundColor: "rgb(240 253 244)" }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Edit className="h-4 w-4" />
                </motion.button>
                <motion.button 
                  onClick={() => handleDeletePost(post.id)}
                  className="flex-1 p-2 text-red-600 hover:bg-red-50 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-center"
                  title="Delete Post"
                  whileHover={{ scale: 1.05, backgroundColor: "rgb(254 242 242)" }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Trash2 className="h-4 w-4" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Create/Edit Post Modal */}
      <AnimatePresence>
        {showCreateModal && (
          <motion.div 
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <div className="p-6">
                <motion.h2 
                  className="text-2xl font-bold bg-gradient-to-r from-green-800 to-green-600 bg-clip-text text-transparent mb-6"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  {editingPost ? 'Edit Blog Post' : 'Create New Blog Post'}
                </motion.h2>
                
                <div className="space-y-4">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Title</label>
                    <input
                      type="text"
                      value={newPost.title}
                      onChange={(e) => setNewPost({...newPost, title: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-white"
                      placeholder="Enter post title"
                    />
                  </motion.div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                    <select
                      value={newPost.category}
                      onChange={(e) => setNewPost({...newPost, category: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8bc34a] focus:border-transparent"
                    >
                      <option value="">Select a category</option>
                      {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Excerpt</label>
                    <textarea
                      value={newPost.excerpt}
                      onChange={(e) => setNewPost({...newPost, excerpt: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8bc34a] focus:border-transparent resize-none"
                      placeholder="Brief description of the post"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Content</label>
                    <textarea
                      value={newPost.content}
                      onChange={(e) => setNewPost({...newPost, content: e.target.value})}
                      rows={10}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8bc34a] focus:border-transparent resize-none"
                      placeholder="Write your blog post content here..."
                    />
                  </div>
                </div>
              </div>
              
              <div className="flex space-x-3 px-6 pb-6">
                <motion.div className="flex-1" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button 
                    onClick={resetForm}
                    className="w-full bg-gray-600 hover:bg-gray-700 text-white transition-all duration-200"
                  >
                    Cancel
                  </Button>
                </motion.div>
                <motion.div className="flex-1" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button 
                    onClick={editingPost ? handleUpdatePost : handleCreatePost}
                    className="w-full bg-gradient-to-r from-green-700 to-green-800 hover:from-green-800 hover:to-green-900 text-white transition-all duration-200"
                  >
                    {editingPost ? 'Update Post' : 'Create Post'}
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BlogManagement;