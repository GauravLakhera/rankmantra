'use client'
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation, Autoplay } from 'swiper/modules';
import Link from "next/link";
import { 
  Smartphone, 
  Globe, 
  Search, 
  Target, 
  MousePointer, 
  Share2, 
  Shield, 
  Server,
  ChevronRight,
  ArrowLeft,
  ArrowRight
} from "lucide-react";

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

gsap.registerPlugin(ScrollTrigger);

export default function ServicesSection() {
  const sectionRef = useRef(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    
    gsap.fromTo(
      ".service-header",
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        }
      }
    );

    gsap.fromTo(
      ".service-card",
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".services-grid",
          start: "top 80%",
        }
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  const services = [
    {
      icon: Smartphone,
      title: "App Development",
      description: "Expert app development services, creating custom, scalable, and user-friendly apps for iOS, Android, and cross-platform solutions."
    },
    {
      icon: Globe,
      title: "Web Development",
      description: "Specialized web development offering custom websites, eCommerce solutions, responsive designs, and seamless integrations."
    },
    {
      icon: Search,
      title: "Search Engine Optimization",
      description: "Enhance your website's visibility, improve search rankings, and drive organic traffic with effective, results-driven SEO strategies."
    },
    {
      icon: Target,
      title: "Campaign Creation",
      description: "Specialized in campaign creation, designing targeted strategies to drive engagement, conversions, and maximize results."
    },
    {
      icon: MousePointer,
      title: "PPC Packages",
      description: "Custom PPC strategies to optimize ad spend, boost traffic, and increase conversions, delivering measurable, high-impact results."
    },
    {
      icon: Share2,
      title: "SMM Packages",
      description: "Customized social media strategies to enhance brand visibility, engage your audience, and drive targeted traffic across platforms."
    },
    {
      icon: Shield,
      title: "ORM Packages",
      description: "Manage and improve your online reputation by addressing negative content, enhancing brand perception, and boosting positive reviews."
    },
    {
      icon: Server,
      title: "Web Hosting Packages",
      description: "Secure, fast, and reliable hosting solutions, ensuring excellent uptime, support, and scalability for your website."
    }
  ];

  const ServiceCard = ({ service, index }) => (
    <div className="service-card group relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 border border-gray-100 overflow-hidden">
      
      {/* Subtle hover overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-white opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      {/* Icon */}
      <div className="relative w-16 h-16 rounded-xl bg-gray-900 flex items-center justify-center mb-6 group-hover:bg-red-600 transition-colors duration-300">
        <service.icon className="w-8 h-8 text-white" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-gray-800 transition-colors">
          {service.title}
        </h3>
        <p className="text-gray-600 leading-relaxed mb-6 text-sm line-clamp-4">
          {service.description}
        </p>

        {/* Learn More Button */}
        <button className="inline-flex items-center text-sm font-semibold text-gray-700 group-hover:text-red-600 transition-colors group/btn">
          Learn More
          <ChevronRight className="w-4 h-4 ml-1 group-hover/btn:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Bottom border accent */}
      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-red-600 to-black transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
    </div>
  );

  if (!isClient) {
    return (
      <section className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Our Services
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {services.slice(0, 8).map((service, index) => (
              <ServiceCard key={index} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section 
      ref={sectionRef}
      className="py-16 lg:py-24 bg-white font-montserrat"
      id="services"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="service-header text-center mb-12 lg:mb-16">
          <div className="inline-flex items-center px-6 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium mb-6">
            <Target className="w-4 h-4 mr-2" />
            Our Services
          </div>
          <h2 className="text-[5vh] lg:text-5xl text-start md:text-center font-bold text-gray-900 mb-6 leading-tight">
            Professional Digital Solutions
            <span className="block bg-gradient-to-r from-red-600 to-black/60 bg-clip-text text-transparent mt-2">
              That Drive Results
            </span>
          </h2>
          <p className="text-lg lg:text-xl  text-start md:text-center text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Boost sales and efficiency with our comprehensive web development, SEO, 
            and digital marketing services designed to enhance your online presence.
          </p>
        </div>

        {/* Mobile Swiper */}
        <div className="block lg:hidden">
          <Swiper
            modules={[Pagination, Navigation, Autoplay]}
            spaceBetween={24}
            slidesPerView={1.1}
            centeredSlides={false}
            pagination={{
              clickable: true,
              bulletClass: 'swiper-bullet-custom',
              bulletActiveClass: 'swiper-bullet-active-custom',
            }}
            navigation={{
              prevEl: '.swiper-button-prev-custom',
              nextEl: '.swiper-button-next-custom',
            }}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              480: {
                slidesPerView: 1.3,
                spaceBetween: 24,
              },
              640: {
                slidesPerView: 1.8,
                spaceBetween: 24,
              }
            }}
            className="services-swiper pb-16"
          >
            {services.map((service, index) => (
              <SwiperSlide key={index}>
                <ServiceCard service={service} index={index} />
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Buttons */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button className="swiper-button-prev-custom w-12 h-12 rounded-full bg-gray-900 hover:bg-red-600 transition-colors duration-300 flex items-center justify-center shadow-lg">
              <ArrowLeft className="w-5 h-5 text-white" />
            </button>
            <button className="swiper-button-next-custom w-12 h-12 rounded-full bg-gray-900 hover:bg-red-600 transition-colors duration-300 flex items-center justify-center shadow-lg">
              <ArrowRight className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        {/* Desktop Grid */}
        <div className="services-grid hidden lg:grid grid-cols-2 xl:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>

        {/* View All Services CTA */}
        <div className="text-center mt-16">
          <Link
            href="/services"
            className="inline-flex items-center px-8 py-4 bg-gray-900 hover:bg-red-600 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            View All Services
            <ChevronRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </div>
    </section>
  );
}
