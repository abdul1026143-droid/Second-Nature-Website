
"use client";

import { useEffect, useState } from "react";
import {
  FaFacebookF,
  FaTiktok,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa6";

const slides = [
  {
    image: "/images/hero-1.png",
    headline: "A Supportive, Nurturing Landing Place",
    buttonText: "Book Session Online",
    buttonHref: "https://secondnaturetherapy.janeapp.com/",
  },
  {
    image: "/images/hero-2.png",
    headline: "Where Learning Feels Like Belonging",
    buttonText: "See School Programs",
    buttonHref: "/school-programs",
  },
  {
    image: "/images/hero-3.png",
    headline: "Healing That Honors How You're Wired",
    buttonText: "Contact Us",
    buttonHref: "/contact",
  },
  {
    image: "/images/hero-4.png",
    headline: "Nurturing The Body, One Gentle Step At A Time",
    buttonText: "Book Online",
    buttonHref: "/book-online",
  },
];

const description =
  "For neuro-divergent children and their families. Specialized psychotherapy, a private school, and nature-inspired wellness all under one roof.";

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [typedText, setTypedText] = useState("");

  // Background slideshow
  useEffect(() => {
    const slideTimer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 8000);

    return () => window.clearInterval(slideTimer);
  }, []);

  // Typewriter headline
  useEffect(() => {
    const headline = slides[activeSlide].headline;
    let characterIndex = 0;

    setTypedText("");

    const typingTimer = window.setInterval(() => {
      characterIndex++;
      setTypedText(headline.slice(0, characterIndex));

      if (characterIndex >= headline.length) {
        window.clearInterval(typingTimer);
      }
    }, 65);

    return () => window.clearInterval(typingTimer);
  }, [activeSlide]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#51483d]"
    >
      {/* Background slideshow */}
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <img
            key={slide.image}
            src={slide.image}
            alt=""
            aria-hidden="true"
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-[1500ms] ${
              activeSlide === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Hero content */}
      <div className="relative z-10 w-full px-6 pb-16 pt-56 md:px-10 md:pt-64">

        {/* Location badge */}
        <div
          key={`location-${activeSlide}`}
          style={{ animationDelay: "0ms" }}
          className="animate-rise-fade relative -top-4 mb-8 inline-flex rounded-full border border-white/70 px-3 py-1.5"
        >
          <span className="text-[11px] font-semibold tracking-wide text-white md:text-xs">
            OTTAWA & KEMPTVILLE, ONTARIO
          </span>
        </div>

        {/* Main heading */}
        <h1
          key={`heading-${activeSlide}`}
          style={{ animationDelay: "140ms" }}
          aria-label={slides[activeSlide].headline}
          className="animate-rise-fade min-h-[2.2em] max-w-[900px] whitespace-pre-line font-serif text-[45px] font-normal leading-[1.1] tracking-normal text-white md:text-6xl"
        >
          {typedText}
          <span className="ml-1 inline-block h-[0.9em] w-[2px] translate-y-1 animate-pulse bg-white" />
        </h1>

        {/* Description */}
        <p
          key={`description-${activeSlide}`}
          style={{ animationDelay: "280ms" }}
          className="animate-rise-fade mt-8 max-w-[730px] text-base leading-8 text-white/95 md:text-xl md:leading-10"
        >
          {description}
        </p>

        {/* Animated button */}
        <div
          key={`button-${activeSlide}`}
          style={{ animationDelay: "420ms" }}
          className="animate-rise-fade mt-8"
        >
          <a
            href={slides[activeSlide].buttonHref}
            target={
              slides[activeSlide].buttonHref.startsWith("https")
                ? "_blank"
                : undefined
            }
            rel={
              slides[activeSlide].buttonHref.startsWith("https")
                ? "noopener noreferrer"
                : undefined
            }
            className="group relative inline-flex items-center rounded-full border border-[#e8dfc9] bg-[#f5f0e5] py-3 pl-5 pr-20 text-sm font-semibold text-[#292820] transition-all duration-300 hover:-translate-y-1 hover:bg-white lg:py-3 lg:pr-24"
          >
            {/* Decorative top line */}
            <span className="absolute -top-2 left-8 h-px w-[42%] bg-[#e8dfc9]" />

            {/* Decorative bottom line */}
            <span className="absolute -bottom-2 left-8 h-px w-[62%] bg-[#e8dfc9]" />

            {/* Left decorative bracket */}
            <span className="absolute -left-2 -top-2 h-[calc(100%+16px)] w-9 rounded-l-full border-y border-l border-[#e8dfc9]" />

            {/* Button text */}
            <span className="relative z-10">
              {slides[activeSlide].buttonText}
            </span>

  {/* Arrow badge */}
<span className="absolute right-0 top-1/2 grid h-10 w-10 -translate-y-1/2 translate-x-2 place-items-center rounded-full bg-[#8b9e5B] text-white shadow-xl transition-transform duration-[380ms] ease-out group-hover:translate-x-4 lg:h-14 lg:w-14">

  {/* Larger pale-yellow cone */}
  <span className="absolute left-[-8px] top-1/2 -translate-y-1/2 w-4 h-8 bg-[#8b9e5B] [clip-path:polygon(100%_0,0%_50%,100%_100%)]" />
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 transition-transform duration-[380ms] ease-out group-hover:translate-x-1 lg:h-5 lg:w-5"
                fill="currentColor"
              >
                <path d="M23.5 11.2 1.2.9C.9.8.4.9.2 1.2c-.3.3-.3.7 0 1L7.5 12 .2 21.8c-.3.3-.3.7 0 1 .2.3.7.4 1 .2l22.3-10.3c.3-.1.5-.4.5-.7s-.2-.7-.5-.8Z" />
              </svg>
            </span>
          </a>
        </div>
      </div>

      {/* Social media icons */}
      <div className="absolute right-6 top-[55%] z-20 hidden -translate-y-1/2 flex-col items-center gap-5 text-white md:flex lg:right-10">

        <span className="[writing-mode:vertical-rl] rotate-180 text-sm font-medium tracking-[5px]">
          SOCIAL MEDIA
        </span>

        <div className="h-24 w-px bg-white/80" />

        <a
          href="https://www.facebook.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f8f6ef] text-[#75634d] transition-all duration-300 hover:scale-110"
        >
          <FaFacebookF size={17} />
        </a>

        <a
          href="https://www.tiktok.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="TikTok"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f8f6ef] text-[#75634d] transition-all duration-300 hover:scale-110"
        >
          <FaTiktok size={17} />
        </a>

        <a
          href="https://www.instagram.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f8f6ef] text-[#75634d] transition-all duration-300 hover:scale-110"
        >
          <FaInstagram size={17} />
        </a>

        <a
          href="https://www.linkedin.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f8f6ef] text-[#75634d] transition-all duration-300 hover:scale-110"
        >
          <FaLinkedinIn size={17} />
        </a>
      </div>
    </section>
  );
}
