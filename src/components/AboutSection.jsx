import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Leaf, GraduationCap, Users, Target } from 'lucide-react';

const AboutSection = () => {
    const values = [
        { icon: Lightbulb, title: "Innovation", description: "Pioneering new solutions for sustainable agriculture" },
        { icon: Leaf, title: "Sustainability", description: "Promoting environmentally responsible farming practices" },
        { icon: GraduationCap, title: "Education", description: "Empowering through knowledge and skill development" },
        { icon: Users, title: "Community", description: "Building networks of passionate agricultural advocates" },
        { icon: Target, title: "Impact", description: "Creating measurable change in agricultural systems" }
    ];

    return (
        <section className="py-16 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div 
                    className="text-center mb-12"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        EYoSA: Innovation, Sustainability, Education, Community, Impact
                    </h2>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                        Our core values drive everything we do in empowering youth for sustainable agriculture
                    </p>
                </motion.div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
                    {values.map((value, index) => {
                        const IconComponent = value.icon;
                        return (
                            <motion.div
                                key={index}
                                className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow duration-300"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                whileHover={{ y: -5 }}
                            >
                                <motion.div
                                    className="mb-4"
                                    initial={{ scale: 0 }}
                                    whileInView={{ scale: 1 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                                    viewport={{ once: true }}
                                >
                                    <IconComponent className="h-12 w-12 mx-auto text-[#2a4b27] mb-3" />
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h3>
                                </motion.div>
                                <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default AboutSection;