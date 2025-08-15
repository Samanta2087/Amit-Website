"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Image from 'next/image';
import VideoPlayer from './video-player';
import { PlayCircle } from 'lucide-react';

interface Video {
  id: string;
  title: string;
  category: string;
  youtubeId: string;
  description: string;
  thumbnail: string;
  dataAiHint: string;
}

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
    },
  },
};

const VideoCard = ({ video }: { video: Video }) => {
  const [isPlayerOpen, setPlayerOpen] = useState(false);

  return (
    <>
      <motion.div
        variants={itemVariants}
        style={{ perspective: '1000px' }}
        onClick={() => setPlayerOpen(true)}
      >
        <motion.div
          whileHover={{ scale: 1.05, rotateY: 10, rotateX: -5 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="cursor-pointer h-full"
        >
          <Card className="h-full transform-style-3d bg-card shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col">
            <CardHeader className="relative">
              <div className="aspect-video relative overflow-hidden rounded-t-lg">
                <Image
                  src={video.thumbnail}
                  alt={video.title}
                  layout="fill"
                  objectFit="cover"
                  data-ai-hint={video.dataAiHint}
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <PlayCircle className="w-16 h-16 text-white/80" />
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-grow flex flex-col justify-between">
                <div>
                    <CardTitle className="text-xl mb-2">{video.title}</CardTitle>
                    <CardDescription>{video.description}</CardDescription>
                </div>
                <div className="mt-4">
                     <span className="inline-block bg-primary/20 text-primary rounded-full px-3 py-1 text-sm font-semibold">
                        {video.category}
                    </span>
                </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
      <VideoPlayer
        isOpen={isPlayerOpen}
        onClose={() => setPlayerOpen(false)}
        youtubeId={video.youtubeId}
        title={video.title}
      />
    </>
  );
};

export default VideoCard;
