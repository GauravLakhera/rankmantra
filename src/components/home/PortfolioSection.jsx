'use client'
import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Search, Code, Share2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function PortfolioSection() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  const portfolioItems = [
    {
      id: 1,
      title: 'SEO',
      icon: Search,
      imgSrc: 'https://images.pexels.com/photos/4050216/pexels-photo-4050216.jpeg',
      description: 'Boost your website visibility and rank higher on search engines with our proven SEO strategies that drive organic traffic and increase conversions.',
      link: '/portfolio/seo',
      gradient: 'from-blue-600 to-purple-700'
    },
    {
      id: 2,
      title: 'Web Development',
      icon: Code,
      imgSrc: 'https://images.pexels.com/photos/2102416/pexels-photo-2102416.jpeg',
      description: 'Custom, scalable web development solutions built with cutting-edge technology, designed for performance, user experience, and business growth.',
      link: '/portfolio/web-development',
      gradient: 'from-green-600 to-teal-700'
    },
    {
      id: 3,
      title: 'Social Media & Marketing',
      icon: Share2,
      imgSrc: 'https://images.pexels.com/photos/5081918/pexels-photo-5081918.jpeg',
      description: 'Engage your audience and amplify brand presence with strategic social media marketing campaigns that build community and drive results.',
      link: '/portfolio/social-media',
      gradient: 'from-pink-600 to-red-700'
    },
  ];

  useEffect(() => {
    // Initial animation for cards
    gsap.fromTo(
      cardsRef.current,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      }
    );

    // Setup hover animations for each card
    cardsRef.current.forEach((card) => {
      if (!card) return;

      const overlay = card.querySelector('.overlay');
      const image = card.querySelector('.card-image');
      const title = card.querySelector('.card-title');

      // Create hover timeline
      const hoverTL = gsap.timeline({ paused: true });
      
      hoverTL
        .to(image, {
          scale: 1.1,
          duration: 0.6,
          ease: 'power2.out',
        }, 0)
        .to(overlay, {
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: 'power3.out',
        }, 0.1)
        .to(title, {
          y: -10,
          duration: 0.3,
          ease: 'power2.out',
        }, 0.1);

      // Mouse events
      const handleMouseEnter = () => hoverTL.play();
      const handleMouseLeave = () => hoverTL.reverse();

      card.addEventListener('mouseenter', handleMouseEnter);
      card.addEventListener('mouseleave', handleMouseLeave);

      // Cleanup
      return () => {
        card.removeEventListener('mouseenter', handleMouseEnter);
        card.removeEventListener('mouseleave', handleMouseLeave);
      };
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="py-20 lg:py-28 font-montserrat bg-gradient-to-br from-gray-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-[6vh] lg:text-5xl font-bold text-gray-900 mb-6">
            Our Portfolio
            <span className="block bg-gradient-to-r from-red-600 via-red-700 to-black bg-clip-text text-transparent">
              Excellence
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our expertise across different domains that drive business success
          </p>
        </div>

        {/* Portfolio Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {portfolioItems.map((item, index) => (
            <div
              key={item.id}
              ref={(el) => (cardsRef.current[index] = el)}
              className="group relative bg-white  overflow-hidden shadow-lg  cursor-pointer"
            >
              {/* Image Container */}
              <div className="relative h-64 lg:h-[70vh] overflow-hidden">
                <img
                  src={item.imgSrc}
                  alt={`${item.title} portfolio showcase`}
                 
                  className=" object-cover h-max "
                  
                />
                
                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-b from-black/30 to-transparent opacity-60`}></div>
              </div>

              {/* Title with Icon */}
              <div className="card-title absolute top-6 left-6 flex items-center gap-3 z-20">
                <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-white text-2xl font-semibold drop-shadow-lg">
                  {item.title}
                </h3>
              </div>

              {/* Hover Overlay */}
              <div className="overlay absolute bottom-0 left-0 right-0 bg-gray-900/95 backdrop-blur-sm text-white p-6 transform translate-y-full opacity-0 z-30">
                <p className="text-gray-200 leading-relaxed mb-6 text-sm lg:text-base">
                  {item.description}
                </p>
                
                <Link 
                  href={item.link}
                  className="inline-flex items-center gap-2 bg-white text-gray-900 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 group/btn"
                >
                  See More
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Border Accent */}
              <div className={`absolute inset-0 border-2 border-transparent group-hover:border-white/20 rounded-2xl transition-colors duration-500`}></div>
            </div>
          ))}
        </div>

        {/* View All Portfolio CTA */}
        <div className="text-center mt-16">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 bg-gray-900 text-white px-8 py-4 rounded-full font-semibold hover:bg-red-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            View Complete Portfolio
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
