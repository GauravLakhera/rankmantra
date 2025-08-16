"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  TrendingUp,
  MousePointer,
  Code,
  Users,
  Target,
  Award,
  ChevronRight,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function AboutUsSection() {
  const sectionRef = useRef(null);
  const statsRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;

    // Main content animation
    gsap.fromTo(
      ".about-content > *",
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          end: "bottom 20%",
        },
      }
    );

    // Image animation
    gsap.fromTo(
      ".about-image",
      { opacity: 0, scale: 0.8, x: 50 },
      {
        opacity: 1,
        scale: 1,
        x: 0,
        duration: 1,
        ease: "back.out(1.2)",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
        },
      }
    );

    // Stats counter animation
    gsap.fromTo(
      ".stat-number",
      { textContent: 0 },
      {
        textContent: (i, target) => target.getAttribute("data-value"),
        duration: 2,
        ease: "power2.out",
        snap: { textContent: 1 },
        scrollTrigger: {
          trigger: statsRef.current,
          start: "top 80%",
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <>
 
    <section
      ref={sectionRef}
      className="relative font-montserrat py-16  bg-gradient-to-br from-gray-50 to-white overflow-hidden"
      id="about"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 about-content">
          <div className="inline-flex items-center px-4 py-2 bg-red-50 text-red-700 rounded-full text-sm font-semibold mb-4">
            <Award className="w-4 h-4 mr-2" />
            About RankMantra
          </div>
          <h2 className="text-[5vh] lg:text-5xl text-start md:text-center font-montserrat font-bold text-gray-900 mb-6 leading-tight">
            Transforming Businesses Through
            <span className="  bg-red-700 px-2 bg-clip-text text-transparent">
              Digital     Excellence
            </span>
        
          </h2>
          <p className="text-xl text-start md:text-center text-gray-700 font-quicksand font-medium max-w-3xl mx-auto leading-relaxed">
            RankMantra is a leading digital marketing agency specializing in
            comprehensive online growth strategies that deliver measurable
            results for businesses worldwide.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          {/* Content Side */}
          <div className="about-content space-y-8">
            {/* Main Description */}
            <div className="space-y-6">
              <h3 className="text-2xl lg:text-3xl font-montserrat font-semibold text-gray-900">
                Driving Growth Through Strategic
                <span className="bg-gradient-to-r from-red-500 to-black bg-clip-text text-transparent">
                  Digital Solutions
                </span>
              </h3>

              <p className="text-lg text-gray-700 font-quicksand leading-relaxed">
                At RankMantra, we offer a comprehensive range of digital
                marketing services designed to enhance your online presence and
                drive sustainable business growth. Our expert team specializes
                in search engine optimization (SEO), social media marketing
                (SMM), pay-per-click advertising (PPC), and custom web
                development solutions.
              </p>
            </div>

            {/* Services Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  icon: Search,
                  title: "Expert SEO",
                  desc: "Advanced search engine optimization to boost rankings",
                },
                {
                  icon: TrendingUp,
                  title: "Social Media Marketing",
                  desc: "Strategic SMM campaigns for brand growth",
                },
                {
                  icon: MousePointer,
                  title: "PPC Advertising",
                  desc: "Targeted pay-per-click campaigns for instant results",
                },
                {
                  icon: Code,
                  title: "Web Development",
                  desc: "Custom websites built for performance and conversion",
                },
              ].map((service, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100"
                >
                  <service.icon className="w-8 h-8 text-red-600 mb-3" />
                  <h4 className="font-bold text-gray-900 mb-2">
                    {service.title}
                  </h4>
                  <p className="text-sm text-gray-600">{service.desc}</p>
                </div>
              ))}
            </div>

            {/* Key Benefits */}
            <div className="space-y-4">
              <h4 className="text-xl font-bold text-gray-900">
                Why Choose RankMantra?
              </h4>
              <div className="space-y-3">
                {[
                  "Expert Mentorship: Personalized guidance from industry professionals to achieve your business goals",
                  "Skill Development: Focus on proven strategies that enhance your market position",
                  "Measurable Results: Data-driven approaches ensuring trackable ROI and business growth",
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <ChevronRight className="w-5 h-5 text-red-600 mt-1 flex-shrink-0" />
                    <p className="text-gray-700">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <Link
                href="#contact"
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-black text-white font-bold rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Get Started Today
                <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Image Side */}
          <div className="about-image  h-full relative">
            <div className="relative rounded-2xl h-full overflow-hidden shadow-2xl">
              <img
                src="/images/home/1.png"
                alt="RankMantra team collaborating on digital marketing strategies in modern office"
                className="w-full h-full object-cover"
              />

              {/* Overlay Badge */}
              <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-semibold text-gray-900">
                    Active Projects
                  </span>
                </div>
                <div className="text-2xl font-bold text-gray-900 mt-1">
                  50+
                </div>
              </div>

              {/* Bottom Badge */}
              <div className="absolute bottom-6 right-6 bg-gradient-to-r from-red-600 to-black text-white rounded-lg p-3 shadow-lg">
                <div className="text-sm font-semibold">Success Rate</div>
                <div className="text-2xl font-bold">99.5%</div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-red-100 rounded-full opacity-60 animate-pulse"></div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gray-100 rounded-full opacity-40 animate-pulse delay-1000"></div>
          </div>
        </div>

        {/* Statistics Section */}

      </div>

      {/* Background Decorations */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-red-50 rounded-full opacity-30 pointer-events-none blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-48 h-48 bg-gray-50 rounded-full opacity-40 pointer-events-none blur-2xl"></div>
    </section>
        <div ref={statsRef} className="about-content">
          <div className="bg-gradient-to-r from-gray-900 to-black  p-8 lg:p-12 text-white">
            <div className="text-center mb-12">
              <h3 className="text-3xl lg:text-4xl font-bold mb-4">
                Proven Track Record of
                <span className="bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
                  Success
                </span>
              </h3>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                Our tailored strategies have consistently delivered exceptional
                results across all metrics
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  value: 500,
                  suffix: "+",
                  label: "Projects Completed",
                  icon: Target,
                },
                {
                  value: 99,
                  suffix: "%",
                  label: "Client Satisfaction",
                  icon: Award,
                },
                {
                  value: 250,
                  suffix: "%",
                  label: "Average Traffic Growth",
                  icon: TrendingUp,
                },
                { value: 30, suffix: "+", label: "Team Experts", icon: Users },
              ].map((stat, index) => (
                <div key={index} className="text-center group">
                  <stat.icon className="w-8 h-8 text-red-400 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                  <div className="text-3xl lg:text-4xl font-bold text-white mb-2">
                    <span className="stat-number" data-value={stat.value}>
                      0
                    </span>
                    <span>{stat.suffix}</span>
                  </div>
                  <div className="text-gray-300 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
       </>
  );
}
