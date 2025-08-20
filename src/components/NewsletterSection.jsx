import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useToast } from "@/components/ui/use-toast";

const NewsletterSection = () => {
    const [email, setEmail] = useState('');
    const { toast } = useToast();

    const handleSubmit = (e) => {
        e.preventDefault();
        toast({
            title: "🚧 Feature Not Implemented",
            description: "Newsletter signup isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
        });
        setEmail('');
    };

    return (
        <section className="py-16 bg-[#2a4b27] text-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.h2 
                        className="text-3xl md:text-4xl font-bold mb-6"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        Join EYoSA for the Weekly Agriculture Insights!
                    </motion.h2>
                    <motion.p 
                        className="text-lg mb-8 leading-relaxed"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        Stay up-to-date with the latest in sustainable agriculture, exclusive events, and funding opportunities by becoming a member of EYoSA's Weekly Agriculture Insights. Get valuable information delivered straight to your inbox every Wednesday!
                    </motion.p>
                    <motion.p 
                        className="text-base mb-8 opacity-90"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        viewport={{ once: true }}
                    >
                        Also, don't miss out on other EYoSA newsletters like Agri-Innovation Digest, Young Farmers Network, Sustainable Soil Practices, and more!
                    </motion.p>
                    <motion.form 
                        onSubmit={handleSubmit}
                        className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto mb-6"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        viewport={{ once: true }}
                    >
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email address"
                            className="flex-1 px-4 py-3 rounded-lg text-gray-900 border-0 focus:ring-2 focus:ring-[#8bc34a] outline-none"
                            required
                        />
                        <Button 
                            type="submit"
                            className="bg-[#8bc34a] hover:bg-[#7cb342] text-white font-bold py-3 px-6 rounded-lg transition-colors"
                        >
                            Subscribe
                        </Button>
                    </motion.form>
                    <motion.p 
                        className="text-lg font-semibold"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                        viewport={{ once: true }}
                    >
                        Become a member today and be a part of the movement driving sustainable agriculture forward!
                    </motion.p>
                </div>
            </div>
        </section>
    );
};

export default NewsletterSection;