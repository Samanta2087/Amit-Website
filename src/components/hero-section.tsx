"use client";

import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

const HeroSection = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const currentMount = mountRef.current;
    
    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.z = 5;
    
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    currentMount.appendChild(renderer.domElement);

    // Particles
    const particlesCount = 5000;
    const positions = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount * 3; i++) {
        positions[i] = (Math.random() - 0.5) * 10;
    }
    const particlesGeometry = new THREE.BufferGeometry();
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particlesMaterial = new THREE.PointsMaterial({
        color: 0xff0000,
        size: 0.005
    });
    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);

    // YouTube Play Button
    const playButtonGroup = new THREE.Group();
    const torusGeometry = new THREE.TorusGeometry(0.7, 0.08, 16, 100);
    const torusMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.5, roughness: 0.2 });
    const torus = new THREE.Mesh(torusGeometry, torusMaterial);
    playButtonGroup.add(torus);

    const triangleShape = new THREE.Shape();
    triangleShape.moveTo(-0.3, -0.4);
    triangleShape.lineTo(0.5, 0);
    triangleShape.lineTo(-0.3, 0.4);
    triangleShape.lineTo(-0.3, -0.4);
    const triangleGeometry = new THREE.ShapeGeometry(triangleShape);
    const triangleMaterial = new THREE.MeshStandardMaterial({ color: 0xff0000, metalness: 0.5, roughness: 0.2, side: THREE.DoubleSide });
    const triangle = new THREE.Mesh(triangleGeometry, triangleMaterial);
    playButtonGroup.add(triangle);
    scene.add(playButtonGroup);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    const pointLight = new THREE.PointLight(0xffffff, 1);
    pointLight.position.set(2, 3, 4);
    scene.add(pointLight);

    // Mouse movement
    let mouseX = 0, mouseY = 0;
    const onDocumentMouseMove = (event: MouseEvent) => {
        mouseX = (event.clientX / window.innerWidth) * 2 - 1;
        mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    document.addEventListener('mousemove', onDocumentMouseMove);

    // Animation loop
    const animate = () => {
        requestAnimationFrame(animate);
        particles.rotation.x += 0.0001;
        particles.rotation.y += 0.0002;

        playButtonGroup.rotation.y += 0.001;
        
        camera.position.x += (mouseX * 0.5 - camera.position.x) * 0.05;
        camera.position.y += (mouseY * 0.5 - camera.position.y) * 0.05;
        camera.lookAt(scene.position);
        
        renderer.render(scene, camera);
    };
    animate();

    // Handle resize
    const handleResize = () => {
        camera.aspect = currentMount.clientWidth / currentMount.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('mousemove', onDocumentMouseMove);
      if (renderer.domElement) {
        currentMount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      <div ref={mountRef} className="absolute top-0 left-0 h-full w-full" />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white bg-black/30">
        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-4"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Welcome to <span className="text-primary">AMIT BHARTI</span>
        </motion.h1>
        <motion.p
          className="text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Discover a new dimension of learning with our interactive 3D video courses.
        </motion.p>
      </div>
       <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <a href="#learn" aria-label="Scroll down">
            <ArrowDown className="h-8 w-8 text-white animate-bounce" />
        </a>
      </motion.div>
    </section>
  );
};

export default HeroSection;
