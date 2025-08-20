import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { useToast } from "@/components/ui/use-toast";

const Footer = () => {
    const { toast } = useToast();

    const handleLinkClick = (e) => {
        e.preventDefault();
        toast({
            title: "🚧 Feature Not Implemented",
            description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
        });
    };

    return (
        <footer className="bg-[#2a4b27] text-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Logo and Description */}
                    <motion.div 
                        className="col-span-1 md:col-span-2"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <img 
                            className="h-16 w-auto mb-4" 
                            alt="EYoSA Logo" 
                            src="https://horizons-cdn.hostinger.com/5596d840-2cbf-4eb0-8c83-fde4e19bb27f/af8e3f564fafb702dfdf0e9c9215efdf.png" 
                        />
                        <p className="text-gray-300 mb-4 leading-relaxed">
                            Empowering Youth in Sustainable Agriculture (EYoSA) is dedicated to advancing sustainable agricultural practices through research, innovation, and extension. Join us in shaping the future of farming.
                        </p>
                        <div className="flex space-x-4">
                            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, index) => (
                                <motion.a
                                    key={index}
                                    href="#"
                                    onClick={handleLinkClick}
                                    className="text-gray-300 hover:text-[#8bc34a] transition-colors"
                                    whileHover={{ scale: 1.2 }}
                                    whileTap={{ scale: 0.9 }}
                                >
                                    <Icon className="h-6 w-6" />
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Quick Links */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            {['About Us', 'Programs', 'Membership', 'Knowledge Center', 'Agri-Library', 'Advisory'].map((link, index) => (
                                <li key={index}>
                                    <a 
                                        href="#" 
                                        onClick={handleLinkClick}
                                        className="text-gray-300 hover:text-[#8bc34a] transition-colors"
                                    >
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
                        <div className="space-y-3">
                            <div className="flex items-center space-x-3">
                                <Mail className="h-5 w-5 text-[#8bc34a]" />
                                <span className="text-gray-300">info@eyosa.org</span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <Phone className="h-5 w-5 text-[#8bc34a]" />
                                <span className="text-gray-300">+1 (555) 123-4567</span>
                            </div>
                            <div className="flex items-start space-x-3">
                                <MapPin className="h-5 w-5 text-[#8bc34a] mt-1" />
                                <span className="text-gray-300">123 Agriculture St.<br />Sustainable City, SC 12345</span>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Bottom Bar */}
                <motion.div 
                    className="border-t border-gray-600 mt-8 pt-8 text-center"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    viewport={{ once: true }}
                >
                    <p className="text-gray-400">
                        © 2024 EYoSA - Empowering Youth in Sustainable Agriculture. All rights reserved.
                    </p>
                </motion.div>
            </div>
        </footer>
    );
};

export default Footer;