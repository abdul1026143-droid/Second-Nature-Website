
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";

const navigation = [
  {
    name: "Home",
    href: "#home",
  },
  {
    name: "About Us",
    href: "#about",
    dropdown: [
      "Our Team",
      "About Our Founder",
      "FAQs",
    ],
  },
  {
    name: "Services",
    href: "#services",
    dropdown: [
      "Psychotherapy & Counselling",
      "Speech Therapy",
      "Occupational Therapy",
      "Play Therapy",
      "Second Nature School",
      "Respite Care",
    ],
  },
  {
    name: "Summer Programming 2026",
    href: "#summer",
    dropdown: [
      "Kemptville Summer Camp",
      "Nepean Summer Camp",
    ],
  },
  {
    name: "Home Learning",
    href: "#learning",
  },
  {
    name: "Blog",
    href: "#blog",
  },
  {
    name: "Contact Us",
    href: "#contact",
  },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [visible, setVisible] = useState(true);

  // Hide navbar while scrolling down and show it while scrolling up
  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= 10) {
        setVisible(true);
      } else if (currentScrollY > lastScrollY) {
        setVisible(false);
      } else if (currentScrollY < lastScrollY) {
        setVisible(true);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`fixed left-1/2 top-7 z-50 w-[95%] max-w-[1800px] -translate-x-1/2 transition-transform duration-500 ease-in-out ${
        visible ? "translate-y-0" : "-translate-y-[150%]"
      }`}
    >
      <nav className="relative flex min-h-[88px] items-center justify-between rounded-full border border-white/20 bg-[#5e594e]/35 px-5 py-3 shadow-sm backdrop-blur-md md:px-10">

        {/* Logo */}
        <a
          href="#home"
          aria-label="Second Nature Family Home"
          className="flex shrink-0 items-center"
        >
          <Image
            src="/images/logo.svg"
            alt="Second Nature"
            width={140}
            height={64}
            className="h-12 w-auto object-contain md:h-16"
            priority
          />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 lg:flex xl:gap-8">
          {navigation.map((item) => (
            <div key={item.name} className="group relative">
              <a
                href={item.href}
                className={`flex items-center gap-1.5 whitespace-nowrap text-[15px] font-semibold text-white transition-opacity duration-200 hover:opacity-75 ${
                  item.name === "Home"
                    ? "relative after:absolute after:-bottom-3 after:left-0 after:h-[2px] after:w-full after:bg-white"
                    : ""
                }`}
              >
                {item.name}

                {item.dropdown && (
                  <ChevronDown
                    size={15}
                    strokeWidth={1.8}
                    className="transition-transform duration-200 group-hover:rotate-180"
                  />
                )}
              </a>

              {/* Dropdown Menu */}
              {item.dropdown && (
                <div className="invisible absolute left-0 top-full z-50 mt-5 min-w-[230px] translate-y-2 rounded-xl border border-white/20 bg-[#49463e]/95 p-3 opacity-0 shadow-xl backdrop-blur-lg transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  {item.dropdown.map((subItem) => (
                    <a
                      key={subItem}
                      href="#"
                      className="block rounded-lg px-4 py-3 text-sm text-white/90 transition-colors hover:bg-white/10 hover:text-white"
                    >
                      {subItem}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Book Now Button */}
        <a
          href="https://secondnaturetherapy.janeapp.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden shrink-0 rounded-full bg-[#f8f8f3] px-7 py-3 text-[17px] font-medium text-[#282820] transition-all duration-300 hover:bg-white hover:shadow-lg lg:block"
        >
          Book Now
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/50 text-white lg:hidden"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="mt-3 max-h-[75vh] overflow-y-auto rounded-2xl border border-white/20 bg-[#49463e]/95 p-5 shadow-xl backdrop-blur-xl lg:hidden">
          {navigation.map((item) => (
            <div
              key={item.name}
              className="border-b border-white/10 last:border-0"
            >
              <div className="flex items-center justify-between">
                <a
                  href={item.href}
                  onClick={() => {
                    if (!item.dropdown) setMobileOpen(false);
                  }}
                  className="block py-4 text-sm font-medium text-white"
                >
                  {item.name}
                </a>

                {item.dropdown && (
                  <button
                    type="button"
                    aria-label={`Toggle ${item.name} menu`}
                    onClick={() =>
                      setActiveDropdown(
                        activeDropdown === item.name
                          ? null
                          : item.name
                      )
                    }
                    className="p-3 text-white"
                  >
                    <ChevronDown
                      size={18}
                      className={
                        activeDropdown === item.name
                          ? "rotate-180"
                          : ""
                      }
                    />
                  </button>
                )}
              </div>

              {item.dropdown && activeDropdown === item.name && (
                <div className="pb-3 pl-4">
                  {item.dropdown.map((subItem) => (
                    <a
                      key={subItem}
                      href="#"
                      onClick={() => setMobileOpen(false)}
                      className="block py-2 text-sm text-white/70 hover:text-white"
                    >
                      {subItem}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}

          <a
            href="https://secondnaturetherapy.janeapp.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 block rounded-full bg-[#f8f8f3] px-6 py-3 text-center font-medium text-[#282820]"
          >
            Book Now
          </a>
        </div>
      )}
    </header>
  );
}
