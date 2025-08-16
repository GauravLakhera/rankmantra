'use client'
import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { TextPlugin } from "gsap/TextPlugin";
import Link from "next/link";
import { Star, TrendingUp, Users, Award, ArrowRight } from "lucide-react";

gsap.registerPlugin(TextPlugin);

export default function HeroSection() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const flipTextRef = useRef(null);
  const heroRef = useRef(null);

  const services = [
    "Web Design", 
    "SEO Optimization", 
    "Digital Marketing", 
    "Brand Strategy",
    "E-commerce",
    "Social Media"
  ];

  useEffect(() => {
    // Main entrance animations
    const tl = gsap.timeline();
    
    tl.fromTo(".hero-badge", 
      { opacity: 0, y: -20 }, 
      { opacity: 1, y: 0, duration: 0.6, ease: "back.out(1.7)" }
    )
    .fromTo(".hero-heading", 
      { opacity: 0, y: 40 }, 
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, 
      "-=0.3"
    )
    .fromTo(".hero-subheading", 
      { opacity: 0, y: 30 }, 
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 
      "-=0.4"
    )
    .fromTo(".hero-description", 
      { opacity: 0, y: 20 }, 
      { opacity: 1, y: 0, duration: 0.6 }, 
      "-=0.3"
    )
    .fromTo(".hero-form", 
      { opacity: 0, y: 20 }, 
      { opacity: 1, y: 0, duration: 0.6 }, 
      "-=0.2"
    )
    .fromTo(".hero-stats", 
      { opacity: 0, y: 20 }, 
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 }, 
      "-=0.2"
    )
    .fromTo(".hero-illustration", 
      { opacity: 0, x: 50, scale: 0.8 }, 
      { opacity: 1, x: 0, scale: 1, duration: 1, ease: "back.out(1.2)" }, 
      "-=0.8"
    );

    // Text flipping animation
    let currentIndex = 0;
    const flipAnimation = () => {
      gsap.to(flipTextRef.current, {
        rotationX: 90,
        duration: 0.4,
        ease: "power2.in",
        onComplete: () => {
          currentIndex = (currentIndex + 1) % services.length;
          flipTextRef.current.textContent = services[currentIndex];
          gsap.fromTo(
            flipTextRef.current,
            { rotationX: -90 },
            { rotationX: 0, duration: 0.4, ease: "power2.out" }
          );
        },
      });
    };

    // Start flipping after initial animation
    const flipInterval = setInterval(flipAnimation, 2500);

    return () => clearInterval(flipInterval);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      gsap.to(".submit-button", {
        scale: 0.95,
        duration: 0.1,
        yoyo: true,
        repeat: 1
      });
      setTimeout(() => setIsSubmitted(false), 3000);
    }
  };

  return (
    <section 
      ref={heroRef}
      className="relative font-montserrat bg-transparent min-h-screen flex items-center py-16 lg:py-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 xl:gap-20 items-center">
          
          {/* Left Content */}
          <div className="space-y-6 sm:space-y-8 text-center lg:text-left"
 
          >
            
            {/* Badge */}
            <div className="hero-badge mt-2">
              <span className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                #1 Digital Agency in India
              </span>
            </div>

            {/* Main Heading */}
            <div className="hero-heading space-y-2 sm:space-y-4">
              <h1 className="font-bold text-[6vh] xl:text-8xl text-gray-900 leading-tight tracking-tight">
               
                <span className="bg-red-600/80 bg-clip-text text-transparent">
                  Rank
                </span>
                 <span className="bg-black/80 bg-clip-text text-transparent">
                 Mantra
                </span>
              </h1>
            </div>

            {/* Animated Subheading */}
            <div className="hero-subheading">
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-2 sm:gap-4 text-3xl lg:text-4xl font-bold text-black/80">
                <span className="text-lg sm:text-xl lg:text-2xl xl:text-3xl">Expert in</span>
                <span 
                  ref={flipTextRef}
                  className="bg-gradient-to-r py-2 from-red-700 via-red-900 to-black bg-clip-text text-transparent min-w-[200px] sm:min-w-[250px] lg:min-w-[380px]  border-black text-center lg:text-left"
                  style={{ perspective: "1000px" }}
                >
                  Web Design
                </span>
              </div>
            </div>

            {/* Description */}
            <div className="hero-description">
              <p className="text-base sm:text-lg  lg:text-xl text-gray-700 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Fast, results-driven and engaging - transform your business into 
                a digital powerhouse with our cutting-edge web solutions, 
                SEO mastery, and proven marketing strategies.
              </p>
            </div>

            {/* Email Form */}
            <div className="hero-form">
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto lg:mx-0">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 sm:py-4 border-2 border-red-600/40 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-700 text-sm sm:text-base font-medium transition-all duration-300"
                  required
                />
                <button
                  type="submit"
                  disabled={isSubmitted}
                  className={`submit-button group px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-bold text-sm sm:text-base text-white transition-all duration-300 transform hover:scale-105 ${
                    isSubmitted 
                      ? 'bg-green-500 shadow-lg' 
                      : 'bg-blue-100 text-blue-800  shadow-lg hover:shadow-xl'
                  }`}
                >
                  {isSubmitted ? (
                    <span className="flex items-center gap-2">
                      ✓ Sent!
                    </span>
                  ) : (
                    <span className="flex items-center gap-2 text-blue-800">
                      Get Free Quote
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  )}
                </button>
              </form>
            </div>

            {/* Statistics */}
            <div className="hero-stats grid grid-cols-2 gap-4 sm:gap-8 pt-6 max-w-md mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <div className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-800 to-red-600 bg-clip-text text-transparent">
                  99.5%
                </div>
                <div className="text-xs sm:text-sm text-gray-600 mt-1 font-medium">Client Success Rate</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-black bg-clip-text text-transparent">
                  500+
                </div>
                <div className="text-xs sm:text-sm text-gray-600 mt-1 font-medium">Projects Delivered</div>
              </div>
            </div>

            {/* Rating */}
            <div className="flex items-center justify-center lg:justify-start gap-3">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-lg sm:text-xl font-bold text-gray-900">4.9</span>
              <span className="text-sm sm:text-base text-gray-600 font-medium">from 200+ reviews</span>
            </div>
          </div>

          {/* Right Illustration */}
          <div className="hero-illustration flex justify-center lg:justify-end mt-8 lg:mt-0">
            <div className="relative max-w-sm sm:max-w-md lg:max-w-lg w-full">
              
              {/* Main Device Mockup */}
              <div className="relative z-10 bg-white rounded-2xl sm:rounded-3xl shadow-2xl p-4 sm:p-6 transform hover:scale-105 transition-transform duration-500">
                <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl sm:rounded-2xl p-3 sm:p-4 space-y-3 sm:space-y-4">
                  
                  {/* Header */}
                  <div className="flex items-center justify-between">
                    <div className="w-12 sm:w-16 h-3 sm:h-4 bg-gray-300 rounded-full"></div>
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                      <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    </div>
                  </div>
                  
                  {/* Dashboard Cards */}
                  <div className="space-y-2 sm:space-y-3">
                    <div className="bg-gradient-to-r from-gray-50 to-gray-200 rounded-lg p-2 sm:p-3 text-black/80">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-3 text-green-700 h-3 sm:w-4 sm:h-4" />
                        <span className="text-xs font-semibold">SEO Ranking</span>
                      </div>
                      <div className="text-lg sm:text-xl font-bold">#1 Position</div>
                    </div>
                    
                    <div className="bg-gradient-to-r from-gray-200 to-gray-50 rounded-lg p-2 sm:p-3 text-black/80">
                      <div className="flex items-center gap-2">
                        <Users className="w-3 text-blue-700 h-3 sm:w-4 sm:h-4" />
                        <span className="text-xs font-bold">Website Traffic</span>
                      </div>
                      <div className="text-lg sm:text-xl font-bold">+385%</div>
                    </div>
                    
                    <div className="bg-gradient-to-r from-gray-50 to-gray-200 rounded-lg p-2 sm:p-3 text-black/80">
                      <div className="flex items-center gap-2">
                        <Award className="w-3 h-3 text-yellow-700 sm:w-4 sm:h-4" />
                        <span className="text-xs font-bold">Conversion</span>
                      </div>
                      <div className="text-lg sm:text-xl font-bold">250% ROI</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-16 -left-4 sm:-left-8 bg-white rounded-xl shadow-lg p-2 sm:p-4 transform -rotate-6 ">
                <div className="text-xs text-gray-600">Page Speed</div>
                <div className="text-sm sm:text-lg font-bold text-blue-700">99/100</div>
              </div>

              <div className="absolute -bottom-20 sm:-bottom-24 -right-2 sm:-right-4 bg-white rounded-xl shadow-lg p-2 sm:p-4 transform rotate-6 animate-bounce">
                <div className="text-xs text-gray-600">Leads</div>
                <div className="text-sm sm:text-lg font-bold text-red-600">+420%</div>
              </div>

              {/* Background Decorations */}
              <div className="absolute -top-8 sm:-top-12 -right-8 sm:-right-12 w-16 sm:w-24 h-16 sm:h-24 bg-blue-200 rounded-full opacity-30 animate-pulse"></div>
              <div className="absolute -bottom-6 sm:-bottom-8 -left-6 sm:-left-8 w-12 sm:w-16 h-12 sm:h-16 bg-red-200 rounded-full opacity-40 animate-pulse delay-1000"></div>
              <div className="absolute top-1/2 -right-4 sm:-right-6 w-6 sm:w-8 h-6 sm:h-8 bg-purple-200 rounded-full opacity-50 animate-bounce delay-500"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Background Decorations */}
      <div className="absolute top-10 sm:top-20 right-10 sm:right-20 w-48 sm:w-72 h-48 sm:h-72 bg-blue-50 rounded-full opacity-30 pointer-events-none blur-3xl"></div>
      <div className="absolute bottom-10 sm:bottom-20 left-10 sm:left-20 w-32 sm:w-48 h-32 sm:h-48 bg-green-50 rounded-full opacity-40 pointer-events-none blur-2xl"></div>
    </section>
  );
}
