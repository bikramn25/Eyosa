
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useToast } from "@/components/ui/use-toast";

const blogPosts = [
    {
        category: 'PROJECTS',
        title: 'Foodathon - Innovating Sustainable Food Systems',
        date: '6/12/2020',
        readTime: '3 min read',
        image: 'foodathon.png',
        alt: 'Foodathon event promotion banner',
        description: 'Banner for Foodathon #HacktheHunger event with dates and prize money.'
    },
    {
        category: 'EVENTS AND WORKSHOPS',
        title: 'महिला उद्यमशिलताका श्रृंखलाहरु',
        date: '5/30/2020',
        readTime: '2 min read',
        image: 'workshop-nepali.png',
        alt: 'Workshop announcement in Nepali language',
        description: 'Announcement for a women entrepreneurship workshop with panelists photos.'
    },
    {
        category: 'EVENTS AND WORKSHOPS',
        title: 'Online Training on Application of GIS and Remote Sensing in Agriculture',
        date: '5/27/2020',
        readTime: '2 min read',
        image: 'gis-training.png',
        alt: 'Online training on GIS and Remote Sensing',
        description: 'Banner for online training on GIS and Remote Sensing in Agriculture.'
    },
    {
        category: 'EVENTS AND WORKSHOPS',
        title: 'Online Training on Agriculture Project Management',
        date: '5/7/2020',
        readTime: '2 min read',
        image: 'agri-pm-training.png',
        alt: 'Online training on Agriculture Project Management',
        description: 'Banner for online training on Agriculture Project Management.'
    },
];

const BlogCard = ({ post }) => {
    const { toast } = useToast();
    const handleCardClick = () => {
        toast({
            title: "🚧 Feature Not Implemented",
            description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
        });
    };

    return (
        <motion.div 
            className="overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300 bg-white cursor-pointer"
            onClick={handleCardClick}
            whileHover={{ y: -5 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <img className="w-full h-48 object-cover" alt={post.alt} src="https://images.unsplash.com/photo-1578470155518-c5697b07e280" />
            <div className="p-6">
                <p className="text-sm font-semibold text-green-700 uppercase">{post.category}</p>
                <h3 className="mt-2 text-lg font-bold text-gray-900 leading-tight">{post.title}</h3>
                <p className="mt-2 text-sm text-gray-500">{post.date} · {post.readTime}</p>
            </div>
        </motion.div>
    );
};


const BlogSection = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const { toast } = useToast();
    const handlePaginationClick = (e) => {
        e.preventDefault();
        toast({
            title: "🚧 Feature Not Implemented",
            description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
        });
    };

    return (
        <section className="py-16 lg:py-24 bg-gray-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {blogPosts.map((post, index) => (
                        <BlogCard key={index} post={post} />
                    ))}
                </div>
                <div className="mt-12 flex justify-center items-center space-x-4 text-gray-600">
                    <a href="#" onClick={handlePaginationClick} className="hover:text-green-700">
                        <ChevronLeft className="h-5 w-5" />
                    </a>
                    <a href="#" onClick={handlePaginationClick} className="font-bold text-green-700">1</a>
                    <a href="#" onClick={handlePaginationClick} className="hover:text-green-700">2</a>
                    <a href="#" onClick={handlePaginationClick} className="hover:text-green-700">
                        <ChevronRight className="h-5 w-5" />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default BlogSection;
  