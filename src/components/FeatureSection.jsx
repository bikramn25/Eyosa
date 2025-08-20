import React from 'react';
import { motion } from 'framer-motion';
import { Users, Heart, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from "@/components/ui/use-toast";

const FeatureSection = () => {
    const { toast } = useToast();

    const handleFeatureClick = () => {
        toast({
            title: "🚧 Feature Not Implemented",
            description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
        });
    };

    const features = [
        {
            icon: Users,
            title: "Connect",
            subtitle: "EYoSA membership is open to anyone.",
            description: "Join a dynamic community committed to advancing sustainable agriculture through research and innovation. As a member of EYoSA, you'll gain access to cutting-edge agricultural research, exclusive insights, and a platform to collaborate with like-minded individuals.",
            buttonText: "Be Part of EYoSA's Research and Innovation Community!",
            bgColor: "bg-[#8bc34a]"
        },
        {
            icon: Heart,
            title: "Involved",
            subtitle: "Get Involved",
            description: "Discover more about sustainable agriculture practices, see inspiring examples of thriving farms and communities, and explore educational opportunities to empower yourself in the field of sustainable agriculture. Join us in shaping the future of farming!",
            buttonText: "EYoSA: Innovation, Sustainability, Education, Community, Impact.",
            bgColor: "bg-[#2a4b27]"
        },
        {
            icon: Search,
            title: "Explore",
            subtitle: "Explore",
            description: "Get in Touch with EYoSA. We empower youth in sustainable agriculture. Reach out today!",
            buttonText: "Contact Us",
            bgColor: "bg-[#7cb342]"
        }
    ];

    return (
        <section className="py-16 bg-gray-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature, index) => {
                        const IconComponent = feature.icon;
                        return (
                            <motion.div
                                key={index}
                                className={`${feature.bgColor} text-white rounded-lg p-8 text-center`}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.2 }}
                                viewport={{ once: true }}
                                whileHover={{ y: -5 }}
                            >
                                <motion.div
                                    className="mb-6"
                                    initial={{ scale: 0 }}
                                    whileInView={{ scale: 1 }}
                                    transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                                    viewport={{ once: true }}
                                >
                                    <IconComponent className="h-16 w-16 mx-auto mb-4" />
                                    <h3 className="text-2xl font-bold mb-2">{feature.title}</h3>
                                    <p className="text-lg font-semibold opacity-90">{feature.subtitle}</p>
                                </motion.div>
                                
                                <motion.p 
                                    className="text-base mb-6 leading-relaxed opacity-90"
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 0.9 }}
                                    transition={{ duration: 0.6, delay: index * 0.2 + 0.5 }}
                                    viewport={{ once: true }}
                                >
                                    {feature.description}
                                </motion.p>
                                
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: index * 0.2 + 0.7 }}
                                    viewport={{ once: true }}
                                >
                                    <Button 
                                        onClick={handleFeatureClick}
                                        className="bg-white text-gray-900 hover:bg-gray-100 font-semibold py-3 px-6 rounded-lg transition-colors"
                                    >
                                        {feature.buttonText}
                                    </Button>
                                </motion.div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default FeatureSection;