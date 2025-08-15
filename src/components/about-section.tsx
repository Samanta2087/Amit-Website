"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { BookOpen, Rocket, Target } from 'lucide-react';

const timelineEvents = [
  {
    icon: <Rocket className="h-6 w-6 text-primary" />,
    date: '2022 - Q1',
    title: 'Project Inception',
    description: 'The idea for AMIT BHARTI was born, aiming to revolutionize online education with immersive 3D content.',
  },
  {
    icon: <BookOpen className="h-6 w-6 text-primary" />,
    date: '2023 - Q2',
    title: 'First Course Launch',
    description: 'Our flagship "Introduction to Three.js" course went live, receiving positive feedback from early adopters.',
  },
  {
    icon: <Target className="h-6 w-6 text-primary" />,
    date: '2024 - Present',
    title: 'Expanding Horizons',
    description: 'Continuously adding new courses and features, pushing the boundaries of interactive learning.',
  },
];

const AboutSection = () => {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -100 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 10,
      },
    },
  };
  
    const itemVariantsRight = {
    hidden: { opacity: 0, x: 100 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 10,
      },
    },
  };

  return (
    <section id="about" className="py-20 bg-background/80">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">About Us</h2>
          <p className="text-lg text-muted-foreground text-center max-w-3xl mx-auto mb-16">
            We are a team of passionate developers and educators dedicated to making learning more engaging and effective through technology.
          </p>
        </motion.div>

        <div className="flex flex-col md:flex-row items-center gap-12">
          <motion.div 
            className="md:w-1/3"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 mx-auto">
              <Image
                src="https://placehold.co/400x400.png"
                alt="Profile photo"
                layout="fill"
                objectFit="cover"
                className="rounded-full shadow-2xl border-4 border-primary"
                data-ai-hint="portrait person"
              />
            </div>
          </motion.div>

          <div className="md:w-2/3">
            <div className="relative">
              <div className="absolute left-1/2 -translate-x-1/2 w-1 h-full bg-border rounded-full"></div>
              <motion.div 
                className="space-y-12"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                {timelineEvents.map((event, index) => (
                  <motion.div
                    key={index}
                    className="relative flex items-center"
                    variants={index % 2 === 0 ? itemVariants : itemVariantsRight}
                  >
                    <div className={`flex w-1/2 ${index % 2 === 0 ? 'justify-end pr-8' : 'pl-8'}`}>
                      <div className="bg-card p-6 rounded-lg shadow-lg w-full">
                        <p className="text-primary font-semibold">{event.date}</p>
                        <h3 className="text-xl font-bold mt-1">{event.title}</h3>
                        <p className="text-muted-foreground mt-2">{event.description}</p>
                      </div>
                    </div>
                    <div className="absolute left-1/2 -translate-x-1/2 w-12 h-12 bg-card rounded-full flex items-center justify-center border-4 border-primary z-10">
                        {event.icon}
                    </div>
                     <div className={`w-1/2 ${index % 2 === 0 ? 'pl-8' : 'pr-8'}`}></div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
