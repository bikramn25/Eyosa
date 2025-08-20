import React from 'react';
import { motion } from 'framer-motion';

const PartnersSection = () => {
    const partners = [
        { name: 'Partner 1', logo: 'https://picsum.photos/120/60?random=1' },
        { name: 'Partner 2', logo: 'https://picsum.photos/120/60?random=2' },
        { name: 'Partner 3', logo: 'https://picsum.photos/120/60?random=3' },
        { name: 'Partner 4', logo: 'https://picsum.photos/120/60?random=4' },
        { name: 'Partner 5', logo: 'https://picsum.photos/120/60?random=5' },
        { name: 'Partner 6', logo: 'https://picsum.photos/120/60?random=6' },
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
                        EYoSA Works Collaboratively With Multiple Organizations
                    </h2>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                        Together, let's drive transformative change in agriculture and create a more sustainable future. Become a member today and contribute to pioneering the next wave of agricultural solutions!
                    </p>
                </motion.div>
                
                <motion.div 
                    className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                >
                    {partners.map((partner, index) => (
                        <motion.div
                            key={index}
                            className="flex justify-center items-center p-4 grayscale hover:grayscale-0 transition-all duration-300"
                            whileHover={{ scale: 1.05 }}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <div 
                                className="w-[120px] h-[60px] bg-green-800 text-white flex items-center justify-center text-sm font-semibold rounded"
                            >
                                {partner.name}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default PartnersSection;