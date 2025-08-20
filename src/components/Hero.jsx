import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useToast } from "@/components/ui/use-toast";

const Hero = () => {
    const { toast } = useToast();

    const handleGetInvolved = () => {
        toast({
            title: "🚧 Feature Not Implemented",
            description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
        });
    };

    return (
        <div className="relative bg-cover bg-center text-white" style={{ height: '600px' }}>
            <div className="absolute inset-0 bg-black opacity-40"></div>
            <img className="absolute inset-0 w-full h-full object-cover -z-10" alt="Lush green plant tendrils in a field" src="https://horizons-cdn.hostinger.com/5596d840-2cbf-4eb0-8c83-fde4e19bb27f/cfb4ff6c44ce7b08f2d63de1e2a7445f.jpg" />
            <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center items-center text-center">
                <motion.h1 
                    className="text-5xl md:text-7xl font-bold"
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                >
                    (EYoSA)
                </motion.h1>
                <motion.h2 
                    className="text-3xl md:text-4xl mt-4 font-semibold"
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
                >
                    Empowering Youth in Sustainable Agriculture
                </motion.h2>
                <motion.p 
                    className="mt-8 text-xl"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.6 }}
                >
                    <span className="font-bold">Next Gen Ag youth</span><br/>
                    Helping Hand for Young Farmers
                </motion.p>
                <motion.p 
                    className="mt-4 max-w-3xl"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.8 }}
                >
                    Join us in advancing sustainable agricultural practices through research, innovation, and extension.
                </motion.p>
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 1.1, type: 'spring', stiffness: 150 }}
                >
                    <Button 
                        onClick={handleGetInvolved}
                        className="mt-8 bg-[#8bc34a] hover:bg-[#7cb342] text-white font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-105"
                        size="lg"
                    >
                        Get Involved
                    </Button>
                </motion.div>
            </div>
        </div>
    );
};

export default Hero;