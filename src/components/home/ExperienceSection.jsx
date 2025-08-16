'use client'
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceSection() {
  const sectionRef = useRef(null);
  const numberRef = useRef(null);
  const circleRef = useRef(null);

  useEffect(() => {
    // Enhanced number counter animation
    gsap.fromTo(
      numberRef.current,
      { textContent: 0 },
      {
        textContent: 10,
        duration: 2.5,
        ease: "power2.out",
        snap: { textContent: 1 },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      }
    );

    // Staggered content animations
    gsap.fromTo(
      ".experience-content",
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.3,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      }
    );

    // Interactive hover pulse on circle
    const pulse = gsap.to(circleRef.current, {
      scale: 1.05,
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      ease: "power2.inOut",
      paused: true,
    });

    const el = circleRef.current;
    if (el) {
      const handleMouseEnter = () => pulse.play();
      const handleMouseLeave = () => pulse.pause().progress(0);
      
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      };
    }

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative font-montserrat py-20 lg:py-28 bg-gradient-to-br from-gray-50 via-white to-gray-100 overflow-hidden"
    >
      {/* Decorative floating elements */}
      <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
      <div className="absolute top-3/4 right-1/4 w-3 h-3 bg-gray-400 rounded-full animate-bounce delay-1000"></div>
      <div className="absolute bottom-1/3 left-1/3 w-1.5 h-1.5 bg-gray-600 rounded-full animate-pulse delay-500"></div>

      {/* Background gradient blobs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-gradient-to-br from-red-200 to-red-400 opacity-20 blur-3xl pointer-events-none animate-pulse"></div>
      <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 opacity-30 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left Content */}
          <div className="experience-content">
            {/* Enhanced decorative dot */}
            <div className="relative mb-12">
              <div className="w-4 h-4 bg-gray-900 rounded-full"></div>
              <div className="absolute top-0 left-0 w-4 h-4 bg-gray-900 rounded-full animate-ping opacity-20"></div>
            </div>
            
            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-gray-900 leading-[0.9] mb-8">
              We are a creative{" "}
              <br className="hidden sm:block" />
              bold digital agency{" "}
              <br className="hidden sm:block" />
              based in{" "}
              <span className="relative inline-block">
                India
                {/* Enhanced skewed underline */}
                <div className="absolute bottom-1 left-0 w-full h-4 bg-red-500 -z-10 transform -skew-x-12 rounded-md shadow-sm"></div>
              </span>
              .
            </h2>
          </div>

          {/* Right Content */}
          <div className="experience-content flex flex-col lg:flex-row items-center lg:items-start gap-12">
            
            {/* Enhanced Circle with Number */}
            <div className="relative flex-shrink-0">
              <div
                ref={circleRef}
                className="relative w-64 h-64 rounded-full bg-black/90 flex items-center justify-center shadow-2xl cursor-pointer transition-all duration-300 hover:shadow-3xl"
              >
                {/* Animated rotating ring */}
                {/* <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-yellow-400 animate-spin opacity-60"></div> */}
                
                {/* Enhanced diagonal texture */}
                <div className="absolute inset-2 rounded-full bg-[repeating-linear-gradient(-45deg,transparent,transparent_4px,rgba(255,255,255,0.03)_4px,rgba(255,255,255,0.03)_8px)]"></div>
                
                {/* Subtle inner glow */}
                <div className="absolute inset-4 rounded-full bg-gradient-to-br from-white/5 to-transparent"></div>
                
                {/* Number */}
                <div className="text-white text-8xl font-bold relative z-10 select-none">
                  <span ref={numberRef}>0</span>
                  <span className="text-4xl align-top">+</span>
                </div>
              </div>
              
              {/* Floating shadow */}
              <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-32 h-8 bg-gray-900/20 rounded-full blur-xl"></div>
            </div>

            {/* Enhanced Text Content */}
            <div className="max-w-sm text-center lg:text-left">
              <div className="inline-block px-4 py-2 bg-gray-900 text-white text-sm font-bold rounded-r-full mb-4 tracking-widest">
                10+ YEARS OF EXPERIENCE
              </div>
              <p className="text-lg text-gray-700 leading-relaxed font-medium">
                We are dedicated to providing{" "}
                <span className="text-gray-900 font-semibold">outstanding digital</span>{" "}
                and design services that meet the functional and aesthetic needs of your business.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
