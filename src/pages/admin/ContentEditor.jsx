import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Save, Eye, Undo, Redo } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from "@/components/ui/use-toast";

const ContentEditor = () => {
  const { toast } = useToast();
  const [selectedSection, setSelectedSection] = useState('hero');
  const [content, setContent] = useState({
    hero: {
      title: '(EYoSA)',
      subtitle: 'Empowering Youth in Sustainable Agriculture',
      description: 'Join us in advancing sustainable agricultural practices through research, innovation, and extension.',
      tagline: 'Next Gen Ag youth\nHelping Hand for Young Farmers'
    },
    newsletter: {
      title: 'Join EYoSA for the Weekly Agriculture Insights!',
      description: 'Stay up-to-date with the latest in sustainable agriculture, exclusive events, and funding opportunities by becoming a member of EYoSA\'s Weekly Agriculture Insights.'
    },
    about: {
      title: 'EYoSA: Innovation, Sustainability, Education, Community, Impact',
      description: 'Our core values drive everything we do in empowering youth for sustainable agriculture'
    }
  });

  const sections = [
    { id: 'hero', label: 'Hero Section' },
    { id: 'newsletter', label: 'Newsletter Section' },
    { id: 'about', label: 'About Section' }
  ];

  const handleSave = () => {
    toast({
      title: "Content Saved",
      description: "Your changes have been saved successfully.",
    });
  };

  const handlePreview = () => {
    toast({
      title: "Preview Mode",
      description: "Opening preview in new tab...",
    });
  };

  const updateContent = (field, value) => {
    setContent(prev => ({
      ...prev,
      [selectedSection]: {
        ...prev[selectedSection],
        [field]: value
      }
    }));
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
          <h1 className="text-3xl font-bold text-gray-900">Content Editor</h1>
          <p className="text-gray-600">Edit website content in real-time</p>
        </div>
        <div className="flex space-x-3">
          <Button onClick={handlePreview} className="bg-gray-600 hover:bg-gray-700 text-white">
            <Eye className="h-4 w-4 mr-2" />
            Preview
          </Button>
          <Button onClick={handleSave} className="bg-[#2a4b27] hover:bg-[#3a5b37] text-white">
            <Save className="h-4 w-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Section Selector */}
        <motion.div
          className="lg:col-span-1"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Sections</h3>
            <div className="space-y-2">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setSelectedSection(section.id)}
                  className={`w-full text-left p-3 rounded-lg transition-colors ${
                    selectedSection === section.id
                      ? 'bg-[#2a4b27] text-white'
                      : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {section.label}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Content Editor */}
        <motion.div
          className="lg:col-span-3"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">
                Editing: {sections.find(s => s.id === selectedSection)?.label}
              </h3>
              <div className="flex space-x-2">
                <button className="p-2 text-gray-400 hover:text-gray-600">
                  <Undo className="h-4 w-4" />
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600">
                  <Redo className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="space-y-6">
              {Object.entries(content[selectedSection]).map(([field, value]) => (
                <div key={field}>
                  <label className="block text-sm font-medium text-gray-700 mb-2 capitalize">
                    {field.replace(/([A-Z])/g, ' $1').trim()}
                  </label>
                  {field === 'description' || field === 'tagline' ? (
                    <textarea
                      value={value}
                      onChange={(e) => updateContent(field, e.target.value)}
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8bc34a] focus:border-transparent resize-none"
                    />
                  ) : (
                    <input
                      type="text"
                      value={value}
                      onChange={(e) => updateContent(field, e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8bc34a] focus:border-transparent"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ContentEditor;