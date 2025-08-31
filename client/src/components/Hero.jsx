import React, { useEffect, useState } from "react";
import hero from "../assets/api/api.js";

const Hero = () => {
  const [darkMode, setDarkMode] = useState(false); 
  const heroData = hero[0]; 

  if (!heroData) return null;

  return (
    
      <section className="px-6 md:px-20 py-12 bg-gradient-to-r from-yellow-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 rounded-lg relative min-h-screen transition-colors duration-500">
        <div className="flex flex-col-reverse md:flex-row items-center gap-8">
          <div className="flex-1 space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold">
              {heroData.title.split("Cosmic")[0]}
              <span className="text-purple-600"> Cosmic</span>
              {heroData.title.split("Cosmic")[1]}
            </h1>
            <p className="text-gray-700 dark:text-gray-300">
              {heroData.subtitle}
            </p>
            <div className="flex gap-4 mt-4">
              <a
                href={heroData.ctaLink}
                className="px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition"
              >
                {heroData.ctaText}
              </a>
              <button className="px-6 py-3 border rounded-lg font-semibold hover:bg-gray-200 dark:hover:bg-gray-700 transition">
                Call Now
              </button>
            </div>

            {/* Badges */}
            <div className="flex gap-6 mt-8">
              {heroData.badges.map((badge, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 bg-white dark:bg-gray-800 px-4 py-2 rounded-lg shadow-md"
                >
                  <span className="text-xl">⭐</span>
                  <span className="text-sm font-medium">{badge.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="flex-1 relative">
            <div className="w-100 max-w-md mx-auto">
              <img
                src={heroData.imageUrl}
                alt="Hero"
                className="rounded-full shadow-xl ring-4 ring-yellow-200 dark:ring-purple-600"
              />
            </div>
          </div>
        </div>
      </section>
  );
};
export default Hero;
