
"use client";

import { Lottie } from "lottie-react";

const services = [
  {
    title: "Multidisciplinary Clinic",
    description:
      "Providing psychotherapy and counselling support for children and families.",
    image: "/images/wellness-1.png",
    animation: "/animations/clinic-test-fixed.json",
    link: "/clinic/psychotherapy",
  },
  {
    title: "Parent Coaching",
    description:
      "A collaborative partnership providing practical, strengths-based strategies for your family.",
    image: "/images/parent-coaching-home.png",
    animation: "/animations/parent-father-child-fixed.json",
    link: "https://secondnaturefamilywellnesscentre.janeapp.com/",
  },
  {
    title: "Private Elementary School",
    description:
      "An alternative learning environment for children who may be looking for a different educational experience.",
    image: "/images/home-part-3.png",
    animation: "/animations/school-teacher-fixed.json",
    link: "/education/second-nature-school",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative bg-[url('/images/texture-bg.png')] bg-cover bg-center bg-no-repeat"
    >
      <div className="mx-auto max-w-7xl pt-20 md:pt-32">
        {/* Section Heading */}
        <div className="mb-14 text-center">
          <span className="mb-6 inline-block rounded-full border border-[#45483d] px-6 py-2 text-xs font-bold tracking-widest text-[#45483d]">
            OUR SERVICES
          </span>

          <h2 className="mb-5 font-playfair text-4xl font-semibold leading-tight text-[#3D3B2B] md:text-5xl">
            A Multidisciplinary Clinic
          </h2>

          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-[#66685c] md:text-base">
            Guided by deeply skilled professionals in psychotherapy,
            education, and neurodivergent care.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              {/* 3D Tilt Wrapper */}
              <div
                className="transition-transform duration-200 ease-out [transform-style:preserve-3d]"
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();

                  const x = e.clientX - rect.left;
                  const y = e.clientY - rect.top;

                  const rotateY = (x / rect.width - 0.5) * 12;
                  const rotateX = (y / rect.height - 0.5) * -12;

                  e.currentTarget.style.transform = `
                    perspective(900px)
                    rotateX(${rotateX}deg)
                    rotateY(${rotateY}deg)
                    scale3d(1.02, 1.02, 1.02)
                  `;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform =
                    "perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
                }}
              >
                {/* Card Image - Narrower than Rectangle */}
                <div className="relative mx-5 overflow-visible">
                  <div className="overflow-hidden rounded-xl">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-[280px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Animated Lottie Badge */}
                  <div className="absolute -bottom-5 left-1/2 z-30 flex h-[58px] w-[58px] -translate-x-1/2 items-center justify-center rounded-full border-[4px] border-[#45483d] bg-[#f4cda5] shadow-[0_8px_24px_rgba(0,0,0,0.12)] lg:left-[calc(100%-50px)]">
                    <div className="h-10 w-10">
                      <Lottie
                        src={service.animation}
                        className="h-full w-full"
                        loop={true}
                        autoplay={true}
                        debug={true}
                        subscriptions={{
                          ready: () => {
                            console.log("Animation ready:", service.title);
                          },
                          error: ({ error }) => {
                            console.error(
                              "Animation error:",
                              service.title,
                              error
                            );
                          },
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="bg-white p-7 transition-colors duration-300 group-hover:bg-[#3D3B2B]">
                  <h3 className="mb-4 font-playfair text-2xl font-semibold text-[#3D3B2B] transition-colors duration-300 group-hover:text-white">
                    {service.title}
                  </h3>

                  <p className="mb-6 text-sm leading-relaxed text-[#66685c] transition-colors duration-300 group-hover:text-white">
                    {service.description}
                  </p>

                  <a
                    href={service.link}
                    className="inline-flex items-center gap-3 text-sm font-semibold text-[#45483d] transition-colors duration-300 group-hover:text-white"
                  >
                    Learn More
                    <span className="transition-transform duration-300 group-hover:translate-x-2">
                      →
                    </span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
