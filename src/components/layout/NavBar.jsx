'use client'
import { Menus } from "./utils";
import DesktopMenu from "./DesktopMenu";
// import MobMenu from "./MobMenu";
import Link from "next/link";
import MobMenu from "./MobMenu";

function NavBar() {
  const scrollToTop = () => {
    window.scrollTo(0, 0);
  };

  return (
    <header
      className="h-16 text-[15px] fixed top-0 left-0 right-0 bg-white shadow-sm"
      style={{ zIndex: "9999" }}
    >
      <nav className="px-3.5 flex items-center justify-between w-full max-w-7xl mx-auto h-full">
        {/* Logo Section */}
        <div className="flex items-center z-[999] relative">
          <Link href="/">
            <img src='/logo.png' alt="Logo" className="w-48 h-auto" />
          </Link>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-x-1" onClick={scrollToTop}>
          {Menus.map((menu) => (
            <DesktopMenu menu={menu} key={menu.name} />
          ))}
        </ul>

        {/* Contact Button */}
        <div className="flex items-center">
          <Link href="/contact-us">
            <button
              aria-label="Contact Us"
              className="bg-red-600 hover:bg-red-700 text-white text-sm font-medium px-4 py-2 lg:px-5 lg:py-3 shadow rounded-xl transition-colors duration-200"
            >
              Contact Us
            </button>
          </Link>

          {/* Mobile Menu - Uncomment when ready */}
          <div className="lg:hidden ml-4" onClick={scrollToTop}>
            <MobMenu Menus={Menus} />
          </div>
        </div>
      </nav>
    </header>
  );
}

export default NavBar;
