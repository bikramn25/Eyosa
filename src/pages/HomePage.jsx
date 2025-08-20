
import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import NewsletterSection from '@/components/NewsletterSection';
import PartnersSection from '@/components/PartnersSection';
import FeatureSection from '@/components/FeatureSection';
import AboutSection from '@/components/AboutSection';
import BlogSection from '@/components/BlogSection';
import Footer from '@/components/Footer';

const HomePage = () => {
    return (
        <div className="flex flex-col min-h-screen">
            <Helmet>
                <title>EYoSA - Empowering Youth in Sustainable Agriculture</title>
                <meta name="description" content="Join EYoSA in advancing sustainable agricultural practices through research, innovation, and extension. Get involved with the next generation of Ag youth." />
                <meta property="og:title" content="EYoSA - Empowering Youth in Sustainable Agriculture" />
                <meta property="og:description" content="Join EYoSA in advancing sustainable agricultural practices through research, innovation, and extension." />
            </Helmet>
            <Header />
            <main>
                <Hero />
                <NewsletterSection />
                <PartnersSection />
                <FeatureSection />
                <AboutSection />
                <BlogSection />
            </main>
            <Footer />
        </div>
    );
};

export default HomePage;
  