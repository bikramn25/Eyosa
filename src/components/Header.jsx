import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useToast } from "@/components/ui/use-toast";
import { useContent } from '@/contexts/ContentContext';

const Header = () => {
  const { toast } = useToast();
  const { getPublishedPages, getPageHierarchy, pages, isLoading } = useContent();
  const [activeDropdown, setActiveDropdown] = useState(null);

  // Debug logging
  useEffect(() => {
    console.log('Header Debug Info:');
    console.log('isLoading:', isLoading);
    console.log('All pages:', pages);
    console.log('Published pages:', getPublishedPages());
    console.log('Page hierarchy:', getPageHierarchy());
  }, [pages, isLoading]);

  const handleFeatureClick = (e) => {
    e.preventDefault();
    toast({
      title: "🚧 Feature Not Implemented",
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  const navItemVariants = {
    hidden: { y: -20, opacity: 0 },
    visible: (i) => ({
      y: 0,
      opacity: 1,
      transition: {
        delay: i * 0.1 + 0.5,
        type: 'spring',
        stiffness: 120,
      },
    }),
  };

  const dropdownVariants = {
    hidden: { opacity: 0, y: -10, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: {
        duration: 0.2,
        ease: "easeOut"
      }
    },
    exit: { 
      opacity: 0, 
      y: -10, 
      scale: 0.95,
      transition: {
        duration: 0.15
      }
    }
  };

  const subItemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.2
      }
    })
  };

  // Don't render navigation if still loading
  if (isLoading) {
    return (
      <header className="w-full">
        <div className="bg-gray-100 border-b border-gray-200">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-end items-center h-10 text-sm text-gray-600">
              <span>Loading...</span>
            </div>
          </div>
        </div>
        <div className="bg-[#2a4b27]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-20">
              <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
                <img className="h-16 w-auto" alt="EYoSA Logo" src="https://horizons-cdn.hostinger.com/5596d840-2cbf-4eb0-8c83-fde4e19bb27f/af8e3f564fafb702dfdf0e9c9215efdf.png" />
              </motion.div>
              <nav className="hidden md:flex items-center space-x-2">
                <span className="text-white">Loading navigation...</span>
              </nav>
            </div>
          </div>
        </div>
      </header>
    );
  }

  // Get published pages with hierarchy
  const publishedPages = getPublishedPages();
  const pageHierarchy = getPageHierarchy();
  
  // Static navigation items
  const staticNavItems = [
    { to: "/", label: "Home", active: true },
    { to: "/blog", label: "Blog" },
  ];

  // Create navigation items from page hierarchy
  const createNavItems = () => {
    const navItems = [...staticNavItems];
    
    // Filter published pages and exclude home page
    const publishedRootPages = pageHierarchy.filter(page => 
      page.status === 'published' && page.slug !== '/'
    );
    
    console.log('Published root pages:', publishedRootPages);
    
    publishedRootPages.forEach(page => {
      const publishedChildren = page.children ? page.children.filter(child => child.status === 'published') : [];
      navItems.push({
        to: page.slug,
        label: page.title,
        hasChildren: publishedChildren.length > 0,
        children: publishedChildren,
        page: page
      });
    });
    
    console.log('Final nav items:', navItems);
    return navItems;
  };

  const allNavItems = createNavItems();

  const handleMouseEnter = (pageId) => {
    setActiveDropdown(pageId);
  };

  const handleMouseLeave = () => {
    setActiveDropdown(null);
  };

  return (
    <header className="w-full">
      <div className="bg-gray-100 border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-end items-center h-10 text-sm text-gray-600">
            <a href="#" onClick={handleFeatureClick} className="hover:text-green-700 transition-colors">Knowledge Center</a>
            <span className="mx-2">|</span>
            <a href="#" onClick={handleFeatureClick} className="hover:text-green-700 transition-colors">Agri-Media</a>
            <span className="mx-2">|</span>
            <a href="#" onClick={handleFeatureClick} className="hover:text-green-700 transition-colors">Contact Us</a>
          </div>
        </div>
      </div>
      <div className="bg-[#2a4b27]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
              <img className="h-16 w-auto" alt="EYoSA Logo" src="https://horizons-cdn.hostinger.com/5596d840-2cbf-4eb0-8c83-fde4e19bb27f/af8e3f564fafb702dfdf0e9c9215efdf.png" />
            </motion.div>
            <nav className="hidden md:flex items-center space-x-2">
              {allNavItems.map((item, i) => (
                <motion.div 
                  key={item.to} 
                  custom={i} 
                  variants={navItemVariants} 
                  initial="hidden" 
                  animate="visible"
                  className="relative"
                  onMouseEnter={() => item.hasChildren && handleMouseEnter(item.page?.id)}
                  onMouseLeave={handleMouseLeave}
                >
                  <NavLink 
                    to={item.to}
                    className={({ isActive }) => 
                      `px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 flex items-center ${
                        isActive 
                          ? 'bg-[#3a5b37] text-white' 
                          : 'text-gray-300 hover:bg-[#3a5b37] hover:text-white'
                      }`
                    }
                  >
                    {item.label}
                    {item.hasChildren && (
                      <ChevronDown className="ml-1 h-4 w-4 transition-transform duration-200" />
                    )}
                  </NavLink>
                  
                  {/* Dropdown Menu */}
                  {item.hasChildren && (
                    <AnimatePresence>
                      {activeDropdown === item.page?.id && (
                        <motion.div
                          variants={dropdownVariants}
                          initial="hidden"
                          animate="visible"
                          exit="exit"
                          className="absolute top-full left-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-200 py-4 z-50"
                        >
                          {/* Parent Page Info */}
                          <div className="px-6 py-3 border-b border-gray-100">
                            <h3 className="font-semibold text-gray-900 text-lg">{item.label}</h3>
                            <p className="text-sm text-gray-600 mt-1">
                              {item.page?.content?.substring(0, 100)}...
                            </p>
                            <Link 
                              to={item.to}
                              className="inline-flex items-center mt-2 text-sm text-[#2a4b27] hover:text-[#3a5b37] font-medium transition-colors"
                            >
                              View Details →
                            </Link>
                          </div>
                          
                          {/* Sub-pages */}
                          <div className="px-2 py-2">
                            {item.children.map((child, childIndex) => (
                              <motion.div
                                key={child.id}
                                custom={childIndex}
                                variants={subItemVariants}
                                initial="hidden"
                                animate="visible"
                              >
                                <Link
                                  to={child.slug}
                                  className="flex items-center justify-between px-4 py-3 hover:bg-gray-50 rounded-lg transition-colors group"
                                >
                                  <div className="flex-1">
                                    <div className="font-medium text-gray-900 group-hover:text-[#2a4b27] transition-colors">
                                      {child.title}
                                    </div>
                                    <div className="text-sm text-gray-600 mt-1">
                                      {child.content?.substring(0, 80)}...
                                    </div>
                                  </div>
                                  <ChevronDown className="h-4 w-4 text-gray-400 group-hover:text-[#2a4b27] transform rotate-[-90deg] transition-colors" />
                                </Link>
                              </motion.div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </motion.div>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;