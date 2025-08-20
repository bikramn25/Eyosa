import React, { createContext, useContext, useState, useEffect } from 'react';

const ContentContext = createContext();

export const useContent = () => {
  const context = useContext(ContentContext);
  if (!context) {
    throw new Error('useContent must be used within a ContentProvider');
  }
  return context;
};

export const ContentProvider = ({ children }) => {
  const [pages, setPages] = useState([]);
  const [blogPosts, setBlogPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load data from localStorage on mount
  useEffect(() => {
    console.log('ContentContext: Loading data...');
    
    try {
      const savedPages = localStorage.getItem('eyosa_pages');
      const savedBlogPosts = localStorage.getItem('eyosa_blog_posts');
      
      console.log('Saved pages from localStorage:', savedPages);
      
      if (savedPages) {
        const parsedPages = JSON.parse(savedPages);
        console.log('Parsed pages:', parsedPages);
        setPages(parsedPages);
      } else {
        // Default pages with parent-child relationships
        const defaultPages = [
          { id: 1, title: 'Home', slug: '/', status: 'published', lastModified: '2024-01-15', content: 'Welcome to EYoSA', parentId: null },
          { id: 2, title: 'About Us', slug: '/about', status: 'published', lastModified: '2024-01-14', content: 'About EYoSA content', parentId: null },
          { id: 3, title: 'Programs & Activities', slug: '/programs', status: 'published', lastModified: '2024-01-13', content: 'Our programs content', parentId: null },
          { id: 4, title: 'Membership', slug: '/membership', status: 'published', lastModified: '2024-01-12', content: 'Membership information', parentId: null },
          { id: 5, title: 'Contact', slug: '/contact', status: 'published', lastModified: '2024-01-11', content: 'Contact us', parentId: null },
          // Sub-pages under Programs & Activities
          { id: 6, title: "Farmer's Magazine", slug: '/programs/farmers-magazine', status: 'published', lastModified: '2024-01-10', content: 'Stay updated with the latest agricultural insights and innovations', parentId: 3 },
          { id: 7, title: 'Student Engagement Program (SEP)', slug: '/programs/student-engagement', status: 'published', lastModified: '2024-01-09', content: 'Connecting students with real-world agricultural experiences', parentId: 3 },
          { id: 8, title: 'EYoSA Research & Innovation Lab', slug: '/programs/research-lab', status: 'published', lastModified: '2024-01-08', content: 'Cutting-edge research in sustainable agriculture', parentId: 3 },
          { id: 9, title: 'Digital Farmer Profiling (DFP)', slug: '/programs/digital-profiling', status: 'published', lastModified: '2024-01-07', content: 'Modern tools for agricultural data management', parentId: 3 },
        ];
        console.log('Setting default pages:', defaultPages);
        setPages(defaultPages);
        localStorage.setItem('eyosa_pages', JSON.stringify(defaultPages));
      }
      
      if (savedBlogPosts) {
        const parsedBlogPosts = JSON.parse(savedBlogPosts);
        setBlogPosts(parsedBlogPosts);
      } else {
        // Default blog posts
        const defaultBlogPosts = [
          {
            id: 1,
            title: 'Sustainable Farming Practices for 2024',
            slug: 'sustainable-farming-2024',
            category: 'SUSTAINABILITY',
            excerpt: 'Exploring the latest sustainable farming techniques...',
            content: 'Full content about sustainable farming...',
            status: 'published',
            date: '2024-01-15',
            author: 'Admin'
          },
          {
            id: 2,
            title: 'Youth Engagement in Agriculture',
            slug: 'youth-engagement-agriculture',
            category: 'YOUTH PROGRAMS',
            excerpt: 'How young farmers are changing the agricultural landscape...',
            content: 'Full content about youth engagement...',
            status: 'draft',
            date: '2024-01-14',
            author: 'Admin'
          }
        ];
        setBlogPosts(defaultBlogPosts);
        localStorage.setItem('eyosa_blog_posts', JSON.stringify(defaultBlogPosts));
      }
      
      console.log('ContentContext: Data loaded, setting isLoading to false');
      setIsLoading(false);
    } catch (error) {
      console.error('Error loading data from localStorage:', error);
      setIsLoading(false);
    }
  }, []);

  // Save to localStorage whenever data changes
  useEffect(() => {
    if (!isLoading && pages.length > 0) {
      localStorage.setItem('eyosa_pages', JSON.stringify(pages));
    }
  }, [pages, isLoading]);

  useEffect(() => {
    if (!isLoading && blogPosts.length > 0) {
      localStorage.setItem('eyosa_blog_posts', JSON.stringify(blogPosts));
    }
  }, [blogPosts, isLoading]);

  // Page management functions
  const createPage = (pageData) => {
    const newPage = {
      id: Date.now(),
      ...pageData,
      status: 'draft',
      lastModified: new Date().toISOString().split('T')[0],
      parentId: pageData.parentId || null
    };
    setPages(prev => {
      const updated = [...prev, newPage];
      // Force immediate localStorage update
      localStorage.setItem('eyosa_pages', JSON.stringify(updated));
      return updated;
    });
    return newPage;
  };

  const updatePage = (id, updates) => {
    setPages(prev => {
      const updated = prev.map(page => 
        page.id === id 
          ? { ...page, ...updates, lastModified: new Date().toISOString().split('T')[0] }
          : page
      );
      // Force immediate localStorage update
      localStorage.setItem('eyosa_pages', JSON.stringify(updated));
      return updated;
    });
  };

  const deletePage = (id) => {
    setPages(prev => {
      const updated = prev.filter(page => page.id !== id);
      localStorage.setItem('eyosa_pages', JSON.stringify(updated));
      return updated;
    });
  };

  const publishPage = (id) => {
    updatePage(id, { status: 'published' });
  };

  const unpublishPage = (id) => {
    updatePage(id, { status: 'draft' });
  };

  // Blog post management functions
  const createBlogPost = (postData) => {
    const newPost = {
      id: Date.now(),
      ...postData,
      slug: postData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      status: 'draft',
      date: new Date().toISOString().split('T')[0],
      author: 'Admin'
    };
    setBlogPosts(prev => [newPost, ...prev]);
    return newPost;
  };

  const updateBlogPost = (id, updates) => {
    setBlogPosts(prev => prev.map(post => 
      post.id === id ? { ...post, ...updates } : post
    ));
  };

  const deleteBlogPost = (id) => {
    setBlogPosts(prev => prev.filter(post => post.id !== id));
  };

  const publishBlogPost = (id) => {
    updateBlogPost(id, { status: 'published' });
  };

  const unpublishBlogPost = (id) => {
    updateBlogPost(id, { status: 'draft' });
  };

  // Get published content only
  const getPublishedPages = () => {
    const published = pages.filter(page => page.status === 'published');
    console.log('getPublishedPages called, returning:', published);
    return published;
  };
  
  const getPublishedBlogPosts = () => blogPosts.filter(post => post.status === 'published');

  // Page hierarchy functions
  const getPagesByParent = (parentId = null) => {
    return pages.filter(page => page.parentId === parentId);
  };

  const getPageHierarchy = () => {
    const rootPages = pages.filter(page => page.parentId === null);
    const buildHierarchy = (parentPages) => {
      return parentPages.map(page => ({
        ...page,
        children: pages.filter(child => child.parentId === page.id)
      }));
    };
    const hierarchy = buildHierarchy(rootPages);
    console.log('getPageHierarchy called, returning:', hierarchy);
    return hierarchy;
  };

  const value = {
    // Data
    pages,
    blogPosts,
    isLoading,
    
    // Page functions
    createPage,
    updatePage,
    deletePage,
    publishPage,
    unpublishPage,
    
    // Blog functions
    createBlogPost,
    updateBlogPost,
    deleteBlogPost,
    publishBlogPost,
    unpublishBlogPost,
    
    // Getters
    getPublishedPages,
    getPublishedBlogPosts,
    getPagesByParent,
    getPageHierarchy
  };

  return (
    <ContentContext.Provider value={value}>
      {children}
    </ContentContext.Provider>
  );
};