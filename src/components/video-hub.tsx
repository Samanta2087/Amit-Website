"use client";
import React, { useState } from 'react';
import VideoCard from './video-card';
import { Button } from './ui/button';
import { motion } from 'framer-motion';

const videos = [
  { id: '1', title: 'Introduction to Three.js', category: 'Three.js', youtubeId: 'p_Po_c1p_fE', description: 'Get started with the fundamentals of Three.js and create your first 3D scene.', thumbnail: 'https://placehold.co/600x400.png', dataAiHint: '3d abstract' },
  { id: '2', title: 'React Hooks for Beginners', category: 'React', youtubeId: 'TNhaISOUy6Q', description: 'A comprehensive guide to understanding and using React Hooks effectively.', thumbnail: 'https://placehold.co/600x400.png', dataAiHint: 'code screen' },
  { id: '3', title: 'Advanced Shaders in Three.js', category: 'Three.js', youtubeId: 'C_l_2q23g2E', description: 'Dive deep into GLSL and create stunning custom shaders for your projects.', thumbnail: 'https://placehold.co/600x400.png', dataAiHint: 'colorful lines' },
  { id: '4', title: 'Building a Next.js App', category: 'Next.js', youtubeId: '1_w_n_a9sXg', description: 'Learn to build a full-stack application with the power of Next.js 14.', thumbnail: 'https://placehold.co/600x400.png', dataAiHint: 'modern architecture' },
  { id: '5', title: 'State Management with Zustand', category: 'React', youtubeId: '2e_n_l_-_yE', description: 'A minimal and fast state management solution for React applications.', thumbnail: 'https://placehold.co/600x400.png', dataAiHint: 'abstract flow' },
  { id: '6', title: 'Physics with React Three Fiber', category: 'Three.js', youtubeId: 'O9K1P6Q5U-I', description: 'Integrate physics into your 3D scenes using react-three-fiber and Cannon.js.', thumbnail: 'https://placehold.co/600x400.png', dataAiHint: 'geometric shapes' },
];

const categories = ['All', 'Three.js', 'React', 'Next.js'];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const VideoHub = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredVideos = selectedCategory === 'All'
    ? videos
    : videos.filter(video => video.category === selectedCategory);

  return (
    <section id="learn" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">Interactive Video Hub</h2>
          <p className="text-lg text-muted-foreground text-center max-w-3xl mx-auto mb-12">
            Filter through our curated list of video tutorials. Click on any card to start learning.
          </p>
        </motion.div>

        <div className="flex justify-center flex-wrap gap-4 mb-12">
          {categories.map(category => (
            <Button
              key={category}
              variant={selectedCategory === category ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category)}
              className="rounded-full px-6"
            >
              {category}
            </Button>
          ))}
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {filteredVideos.map(video => (
            <VideoCard key={video.id} video={video} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default VideoHub;
