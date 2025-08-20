import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  FileText, 
  MessageSquare, 
  TrendingUp,
  Calendar,
  Eye
} from 'lucide-react';
import { useToast } from "@/components/ui/use-toast";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const stats = [
    { icon: Users, label: "Total Members", value: "150+", color: "bg-blue-500" },
    { icon: FileText, label: "Published Pages", value: "12", color: "bg-green-500" },
    { icon: MessageSquare, label: "Blog Posts", value: "24", color: "bg-purple-500" },
    { icon: Eye, label: "Monthly Views", value: "5.2K", color: "bg-orange-500" },
  ];

  const recentActivities = [
    { action: "New blog post published", time: "2 hours ago", type: "blog" },
    { action: "Homepage content updated", time: "1 day ago", type: "content" },
    { action: "New member registered", time: "2 days ago", type: "member" },
    { action: "Newsletter sent", time: "3 days ago", type: "newsletter" },
  ];

  const handleCreatePage = () => {
    navigate('/admin/pages');
  };

  const handleWriteBlogPost = () => {
    navigate('/admin/blog');
  };

  const handleViewAnalytics = () => {
    toast({
      title: "Analytics",
      description: "Analytics feature coming soon! This will show detailed website statistics.",
    });
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard Overview</h1>
        <p className="text-gray-600">Welcome to the EYoSA admin panel. Here's what's happening with your website.</p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <motion.div
              key={index}
              className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -2 }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <IconComponent className="h-6 w-6 text-white" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Recent Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activities</h3>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="h-2 w-2 bg-[#8bc34a] rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <motion.button 
              onClick={handleCreatePage}
              className="w-full text-left p-3 bg-[#2a4b27] text-white rounded-lg hover:bg-[#3a5b37] transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-center space-x-3">
                <FileText className="h-5 w-5" />
                <span>Create New Page</span>
              </div>
            </motion.button>
            <motion.button 
              onClick={handleWriteBlogPost}
              className="w-full text-left p-3 bg-[#8bc34a] text-white rounded-lg hover:bg-[#7cb342] transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-center space-x-3">
                <MessageSquare className="h-5 w-5" />
                <span>Write Blog Post</span>
              </div>
            </motion.button>
            <motion.button 
              onClick={handleViewAnalytics}
              className="w-full text-left p-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-center space-x-3">
                <TrendingUp className="h-5 w-5" />
                <span>View Analytics</span>
              </div>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminDashboard;