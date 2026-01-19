"use client";

import { useState, useEffect } from "react";

export default function Hero() {
  const words = [
    "coders",
    "dreamers",
    "entrepreneurs",
    "innovators",
    "builders",
  ];

  const backgroundImages = [
    "https://images.unsplash.com/photo-1698919585695-546e4a31fc8f?q=80&w=1331&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1610097453820-0c3c8aac0202?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1549692520-acc6669e2f0c?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1623479322729-28b25c16b011?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  ];

  const [currentWord, setCurrentWord] = useState(0);
  const [currentBgImage, setCurrentBgImage] = useState(0);

  useEffect(() => {
    const wordInterval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % words.length);
    }, 2000);
    return () => clearInterval(wordInterval);
  }, [words.length]);

  useEffect(() => {
    const bgInterval = setInterval(() => {
      setCurrentBgImage((prev) => (prev + 1) % backgroundImages.length);
    }, 6000);
    return () => clearInterval(bgInterval);
  }, [backgroundImages.length]);

  return (
    <section className="relative min-h-screen overflow-hidden flex items-center justify-center">
      {/* Background Image Carousel */}
      <div className="absolute inset-0">
        {backgroundImages.map((image, index) => (
          <div
            key={index}
            className="absolute inset-0 transition-opacity duration-1000"
            style={{
              backgroundImage: `url(${image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              opacity: index === currentBgImage ? 1 : 0,
            }}
          />
        ))}
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50" />
      </div>
      {/* Content Container */}
      <div className="relative z-20 flex min-h-screen w-full flex-col px-4 text-center">
  
  {/* Spacer (controls vertical position) */}
  <div className="flex-1" />

  {/* Center Content */}
  <div className="flex flex-col items-center">
    <h1 className="premium-headline">
      Innovating through <span className="gradient-text">Softwares</span>
    </h1>

    <div className="premium-subtitle mt-6">
      <span className="text-gray-300">We are </span>
      <span className="gradient-text font-semibold inline-block min-w-44">
        {words[currentWord]}
      </span>
    </div>
  </div>

  {/* Spacer (CHANGE THIS HEIGHT) */}
  <div className="h-54" />

  {/* Buttons */}
  <div className="flex justify-center gap-10 pb-25">
    <button className="premium-button primary">Get Started</button>
    <button className="premium-button secondary">Learn More</button>
  </div>
</div>

   
    </section>
  );
}
