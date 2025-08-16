'use client'
import { useState, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import Link from "next/link";

export default function MobMenu({ Menus }) {
  const [isOpen, setIsOpen] = useState(false);
  const [clicked, setClicked] = useState(null);

  // Memoize the toggle function to prevent recreation
  const toggleDrawer = useCallback(() => {
    setIsOpen(!isOpen);
    setClicked(null);
  }, [isOpen]);

  // Memoize the click handler
  const handleMenuClick = useCallback((index, hasSubMenu, link) => {
    if (hasSubMenu) {
      setClicked(clicked === index ? null : index);
    } else if (link && link !== "#") {
      // Close menu when navigating to a page
      setIsOpen(false);
      setClicked(null);
    }
  }, [clicked]);

  // Memoize animation variants
  const subMenuDrawer = useMemo(() => ({
    enter: {
      height: "auto",
      opacity: 1,
      transition: {
        height: {
          type: "spring",
          bounce: 0,
          duration: 0.4
        },
        opacity: {
          duration: 0.25,
          delay: 0.1
        }
      }
    },
    exit: {
      height: 0,
      opacity: 0,
      transition: {
        height: {
          type: "spring",
          bounce: 0,
          duration: 0.3
        },
        opacity: {
          duration: 0.25
        }
      }
    },
  }), []);

  const menuDrawer = useMemo(() => ({
    enter: {
      x: "0%",
      transition: {
        type: "spring",
        bounce: 0,
        duration: 0.4
      }
    },
    exit: {
      x: "-100%",
      transition: {
        type: "spring",
        bounce: 0,
        duration: 0.3
      }
    }
  }), []);

  return (
    <div>
      {/* Mobile Menu Toggle Button */}
      <button 
        className="lg:hidden z-[999] relative p-1 hover:bg-gray-100 rounded-md transition-colors duration-200" 
        onClick={toggleDrawer}
        aria-label={isOpen ? "Close menu" : "Open menu"}
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/50 z-[998] lg:hidden"
              onClick={toggleDrawer}
            />

            {/* Menu Content */}
            <motion.div
              className="fixed left-0 top-16 bottom-0 w-80 max-w-[85vw] overflow-y-auto bg-[#18181A] backdrop-blur-md text-white p-6 z-[999] shadow-2xl"
              initial="exit"
              animate="enter"
              exit="exit"
              variants={menuDrawer}
            >
              <nav>
                <ul className="space-y-2">
                  {Menus.map(({ name, subMenu, link }, i) => {
                    const isClicked = clicked === i;
                    const hasSubMenu = subMenu?.length;
                    
                    return (
                      <li key={name}>
                        {/* Main Menu Item */}
                        <div
                          className="flex items-center justify-between p-4 hover:bg-white/5 rounded-md cursor-pointer transition-colors duration-200"
                          onClick={() => handleMenuClick(i, hasSubMenu, link)}
                        >
                          {hasSubMenu ? (
                            <span className="font-medium">{name}</span>
                          ) : (
                            <Link 
                              href={link || "#"} 
                              className="font-medium flex-1"
                              onClick={toggleDrawer}
                            >
                              {name}
                            </Link>
                          )}
                          
                          {hasSubMenu && (
                            <ChevronDown
                              className={`w-5 h-5 transition-transform duration-200 ${
                                isClicked ? "rotate-180" : ""
                              }`}
                            />
                          )}
                        </div>

                        {/* Submenu */}
                        {hasSubMenu && (
                          <motion.div
                            initial="exit"
                            animate={isClicked ? "enter" : "exit"}
                            variants={subMenuDrawer}
                            className="overflow-hidden"
                          >
                            <ul className="ml-4 mt-2 space-y-1">
                              {subMenu.map(({ name: subName, icon: Icon, link: subLink }) => (
                                <li key={subName}>
                                  <Link
                                    href={subLink || "#"}
                                    className="flex items-center p-3 hover:bg-white/5 rounded-md transition-colors duration-200 group"
                                    onClick={toggleDrawer}
                                  >
                                    {Icon && (
                                      <div className="w-8 h-8 flex items-center justify-center rounded-md bg-white/10 group-hover:bg-white/20 transition-colors duration-200 mr-3">
                                        <Icon size={16} />
                                      </div>
                                    )}
                                    <span className="text-sm font-medium group-hover:text-white/90">
                                      {subName}
                                    </span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </nav>

              {/* Optional: Contact Button at Bottom */}
              <div className="mt-8 pt-6 border-t border-white/10">
                <Link
                  href="/contact-us"
                  className="block w-full bg-red-600 hover:bg-red-700 text-white text-center font-medium py-3 px-4 rounded-lg transition-colors duration-200"
                  onClick={toggleDrawer}
                >
                  Contact Us
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
