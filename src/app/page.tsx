import AboutSection from '@/components/about-section';
import ContactForm from '@/components/contact-form';
import HeroSection from '@/components/hero-section';
import VideoHub from '@/components/video-hub';
import { generateOgImage, GenerateOgImageInput } from '@/ai/flows/generate-og-image';
import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  const ogImageParams: GenerateOgImageInput = {
    title: 'AMIT BHARTI - Immersive Learning',
    description: 'Explore the future of education with our interactive 3D video hub. Dive into a world of knowledge.',
    author: 'AMIT BHARTI Team',
    topic: '3D Web Development, Online Education, Three.js',
    userContext: 'A potential student or tech enthusiast interested in cutting-edge web experiences.',
  };

  let ogImageUrl = 'https://placehold.co/1200x630.png';
  try {
    const result = await generateOgImage(ogImageParams);
    ogImageUrl = result.imageUrl;
  } catch (error) {
    console.error('Failed to generate OG image:', error);
  }

  return {
    title: ogImageParams.title,
    description: ogImageParams.description,
    openGraph: {
      title: ogImageParams.title,
      description: ogImageParams.description,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: 'AMIT BHARTI OG Image',
        },
      ],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: ogImageParams.title,
      description: ogImageParams.description,
      images: [ogImageUrl],
    },
  };
}

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <VideoHub />
      <AboutSection />
      <ContactForm />
    </div>
  );
}
