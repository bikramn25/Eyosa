import React from 'react';
import { useLocation } from 'react-router-dom';
import { useContent } from '@/contexts/ContentContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';

const DynamicPage = () => {
  const location = useLocation();
  const { getPublishedPages } = useContent();
  
  const publishedPages = getPublishedPages();
  const currentPage = publishedPages.find(page => page.slug === location.pathname);
  
  if (!currentPage) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Page Not Found</h1>
          <p className="text-gray-600">The page you're looking for doesn't exist or hasn't been published yet.</p>
        </div>
        <Footer />
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <motion.div 
        className="container mx-auto px-4 py-16"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">{currentPage.title}</h1>
          <div className="prose prose-lg max-w-none">
            <div className="whitespace-pre-wrap">{currentPage.content}</div>
          </div>
          <div className="mt-8 text-sm text-gray-500">
            Last updated: {currentPage.lastModified}
          </div>
        </div>
      </motion.div>
      <Footer />
    </div>
  );
};

export default DynamicPage;