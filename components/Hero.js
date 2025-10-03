"use client";
import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const images = [
  "/hero1.jpg",
  "/hero2.jpg",
  "/hero3.jpg",
  "/hero4.jpg",
  "/hero5.jpg",
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  return (
    <section className="relative h-screen overflow-hidden flex items-center justify-center">
      {/* Background Slider */}
      <div className="absolute inset-0 w-full h-full">
        {images.map((src, idx) => (
          <div
            key={idx}
            className="absolute inset-0 w-full h-full bg-cover bg-center transition-opacity duration-1000"
            style={{ backgroundImage: `url(${src})`, opacity: current === idx ? 1 : 0 }}
          />
        ))}
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Main Content Card */}
      <div className="relative z-10 max-w-6xl w-full mx-4 p-8 md:p-12  rounded-2xl border border-white/20">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left Side Text */}
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-orange-500 leading-tight animate-fade-in-up">
              ASG Group, <br />
            </h1>
             <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight animate-fade-in-up">
              Structure of Strength
            </h1>
            <p className="mt-6 text-gray-200 text-lg animate-fade-in-up" style={{ animationDelay: '200ms', animationFillMode: 'backwards' }}>
              Excellence is the foundation upon which we build.
            </p>
            {/* <button className="mt-8 px-8 py-3 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-lg shadow-lg transition-transform transform hover:scale-105 animate-fade-in-up" style={{ animationDelay: '400ms', animationFillMode: 'backwards' }}>
              Start a Project
            </button> */}
          </div>

          {/* Right Side Stats */}
          <div className="flex flex-col md:items-end gap-6">
            <div className="flex gap-10 text-white font-semibold">
              <div className="text-center md:text-right animate-fade-in-up" style={{ animationDelay: '600ms', animationFillMode: 'backwards' }}>
                <p className="text-4xl font-bold text-orange-500">15+</p>
                <p className="text-sm uppercase tracking-widest">Years</p>
              </div>
              <div className="text-center md:text-right animate-fade-in-up" style={{ animationDelay: '800ms', animationFillMode: 'backwards' }}>
                <p className="text-4xl font-bold text-orange-500">100+</p>
                <p className="text-sm uppercase tracking-widest">Projects</p>
              </div>
              <div className="text-center md:text-right animate-fade-in-up" style={{ animationDelay: '1000ms', animationFillMode: 'backwards' }}>
                <p className="text-4xl font-bold text-orange-500">98%</p>
                <p className="text-sm uppercase tracking-widest">Satisfaction</p>
              </div>
            </div>
          </div>
        </div>

        {/* Service Cards */}
        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <div className="bg-white/10 text-white p-6 rounded-xl shadow-lg hover:bg-white/20 transition-colors duration-300 animate-fade-in-up" style={{ animationDelay: '1200ms', animationFillMode: 'backwards' }}>
            <h3 className="text-xl font-semibold mb-2">Residential Construction</h3>
            <p className="text-gray-300">
              We offer comprehensive residential construction services, from building new
              homes to remodeling projects.
            </p>
          </div>
          <div className="bg-white/10 text-white p-6 rounded-xl shadow-lg hover:bg-white/20 transition-colors duration-300 animate-fade-in-up" style={{ animationDelay: '1400ms', animationFillMode: 'backwards' }}>
            <h3 className="text-xl font-semibold mb-2">Commercial Construction</h3>
            <p className="text-gray-300">
              We provide expertise in constructing commercial spaces such as offices, retail
              outlets, and restaurants.
            </p>
          </div>
        </div>
      </div>

      {/* Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 bg-black/40 p-2 rounded-full hover:bg-black/60 transition z-20"
      >
        <ChevronLeft className="text-white w-6 h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 bg-black/40 p-2 rounded-full hover:bg-black/60 transition z-20"
      >
        <ChevronRight className="text-white w-6 h-6" />
      </button>
    </section>
  );
};

export default Hero;
