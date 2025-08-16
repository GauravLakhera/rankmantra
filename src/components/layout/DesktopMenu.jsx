'use client'
import { useState, useRef, useCallback, useMemo } from "react";
import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function DesktopMenu({ menu }) {
  const [isHover, toggleHover] = useState(false);
  const menuRef = useRef(null);

  const hasSubMenu = menu?.subMenu?.length;

  // Memoize the animation variants to prevent recreation
  const subMenuAnimate = useMemo(() => ({
    enter: {
      opacity: 1,
      rotateX: 0,
      transition: {
        duration: 0.5,
      },
      display: "block",
    },
    exit: {
      opacity: 0,
      rotateX: -15,
      transition: {
        duration: 0.5,
      },
      transitionEnd: {
        display: "none",
      },
    },
  }), []);

  // Memoize the position calculation function
  const subMenuPosition = useCallback(() => {
    if (!menuRef.current) return { top: "auto", bottom: "auto" };

    const rect = menuRef.current.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    if (rect.bottom + 300 > viewportHeight) {
      return { bottom: "100%" };
    } else {
      return { top: "100%" };
    }
  }, []);

  // Memoize event handlers to prevent recreation
  const handleMouseEnter = useCallback(() => {
    toggleHover(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    toggleHover(false);
  }, []);

  return (
    <motion.li
      className="group/link relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      key={menu.name}
      ref={menuRef}
    >
      <Link 
        href={menu.link || "#"} 
        className="flex items-center gap-1 cursor-pointer px-3 py-1 rounded-xl relative font-medium hover:bg-gray-50 transition-colors duration-200"
      >
        <span className="relative z-10">
          {menu.name}
          
          {/* Use CSS transform instead of motion for better performance */}
          <span
            className={`absolute left-0 bottom-[-2px] h-px bg-red-600 origin-left transition-all duration-300 ${
              isHover ? 'w-full' : 'w-0'
            }`}
          />
        </span>

        {hasSubMenu && (
          <ChevronDown 
            className="w-4 h-4 ml-1 group-hover/link:rotate-180 transition-transform duration-200" 
          />
        )}
      </Link>

      {/* Submenu Dropdown */}
      {hasSubMenu && (
        <motion.div
          className="absolute left-0 min-w-max bg-white border border-gray-200 rounded-lg shadow-lg p-4 z-50"
          initial="exit"
          animate={isHover ? "enter" : "exit"}
          variants={subMenuAnimate}
          style={subMenuPosition()}
        >
          <div
            className={`grid gap-4 ${
              menu.gridCols === 3
                ? "grid-cols-3"
                : menu.gridCols === 2
                ? "grid-cols-2"
                : "grid-cols-1"
            }`}
          >
            {menu.subMenu.map((submenu, i) => (
              <div className="relative cursor-pointer min-w-[200px]" key={submenu.name || i}>
                {menu.gridCols > 1 && menu?.subMenuHeading?.[i] && (
                  <p className="text-sm mb-3 text-gray-500 font-medium border-b border-gray-100 pb-2">
                    {menu?.subMenuHeading?.[i]}
                  </p>
                )}
                
                <Link 
                  href={submenu.link} 
                  className="flex items-center gap-x-3 font-medium   group/menubox p-2 rounded-md hover:bg-gray-50 transition-colors duration-200"
                >
                  {submenu.icon && (
                    <div className="bg-gray-100 w-8 h-8 flex items-center justify-center rounded-md group-hover/menubox:bg-red-600 group-hover/menubox:text-white transition-colors duration-300">
                      <submenu.icon className="w-4 h-4" />
                    </div>
                  )}
                  
                  <div className="flex-1">
                    <h6 className="font-medium text-gray-900 group-hover/menubox:text-red-600 transition-colors duration-200">
                      {submenu.name}
                    </h6>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </motion.li>
  );
}
