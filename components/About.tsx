export default function About() {
  return (
    <section className="bg-white px-6 py-16 md:px-12 md:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 lg:grid-cols-2">

        {/* LEFT SIDE: Image and overlapping quote */}
        <div className="flex justify-center pt-40 md:pt-52 lg:justify-start lg:pt-60">
          <div className="relative w-full max-w-[520px]">

            {/* Quote rectangle */}
            <div className="w-full rounded-2xl bg-[#f5f3ed] px-6 pb-8 pt-[55%] md:px-8">
              <p className="text-center font-serif text-sm leading-relaxed text-[#45483d] sm:text-base">
                A gentle haven where neurodivergent children and their families are welcomed, supported, and celebrated for who they are.
              </p>
            </div>

            {/* Image overlapping the rectangle */}
            <div className="absolute -top-40 left-1/2 w-full -translate-x-1/2 md:-top-48 lg:-top-55">
              <img
                src="/images/about-home.png"
                alt="Second Nature"
                className="h-[350px] w-full object-contain md:h-[420px] lg:h-[500px]"
              />
            </div>

          </div>
        </div>

        {/* RIGHT SIDE: About content */}
        <div className="flex flex-col items-start">

          {/* Label */}
          <span className="mb-8 inline-block rounded-full border border-[#45483d] px-6 py-2 text-xs font-medium tracking-widest text-[#45483d]">
            ABOUT SECOND NATURE
          </span>

          {/* Main heading */}
       <h2 className="mb-6 whitespace-normal font-['Libre_Baskerville'] text-4xl font-normal leading-tight tracking-tight text-[#3D3B2B] lg:whitespace-nowrap lg:text-[44px]">
  We Celebrate Neurodiversity
</h2>

          {/* Subheading */}
          <p className="mb-4 text-sm font-semibold text-[#381D0D] md:text-base">
            Nurture the Soul, Nurture the Mind, Nurture the Body.
          </p>

          {/* Description */}
          <div className="mb-5 space-y-4 text-sm leading-relaxed text-[#66685c] md:text-base">
            <p>
              We offer comprehensive mental health support for children with autism, ADHD, and other neurodevelopmental needs, using an attachment-based, strengths-based, and child-led approach.
            </p>

            <p>
              We also provide parent coaching, family therapy, and adult counselling for anxiety, stress, trauma, and relationship concerns.
            </p>
          </div>

 
{/* Buttons */}
<div className="mt-4 flex flex-wrap items-center gap-4 lg:gap-6">

  {/* Multidisciplinary Clinic - Hero style */}
<a
  href="/our-services"
  className="group relative inline-flex items-center rounded-full border border-[#2C2A1F] bg-[#2C2A1F] py-3 pl-5 pr-20 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#514F3D] lg:py-3 lg:pr-24"
>
  {/* Decorative top line */}  {/* Decorative top line */}
    <span className="absolute -top-2 left-8 h-px w-[42%] bg-[#e8dfc9]" />

    {/* Decorative bottom line */}
    <span className="absolute -bottom-2 left-8 h-px w-[62%] bg-[#e8dfc9]" />

    {/* Left decorative bracket */}
    <span className="absolute -left-2 -top-2 h-[calc(100%+16px)] w-9 rounded-l-full border-y border-l border-[#e8dfc9]" />

    {/* Button text */}
    <span className="relative z-10">
      Multidisciplinary Clinic
    </span>

    {/* Circle and cone */}
    <span className="absolute right-0 top-1/2 grid h-10 w-10 -translate-y-1/2 translate-x-2 place-items-center rounded-full bg-[#8b9e5B] text-white shadow-xl transition-transform duration-[380ms] ease-out group-hover:translate-x-4 lg:h-14 lg:w-14">

      <span className="absolute left-[-8px] top-1/2 -translate-y-1/2 w-4 h-8 bg-[#8b9e5B] [clip-path:polygon(100%_0,0%_50%,100%_100%)]" />

      {/* Arrow */}
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 transition-transform duration-[380ms] ease-out group-hover:translate-x-1 lg:h-5 lg:w-5"
        fill="currentColor"
      >
        <path d="M23.5 11.2 1.2.9C.9.8.4.9.2 1.2c-.3.3-.3.7 0 1L7.5 12 .2 21.8c-.3.3-.3.7 0 1 .2.3.7.4 1 .2l22.3-10.3c.3-.1.5-.4.5-.7s-.2-.7-.5-.8Z" />
      </svg>
    </span>
  </a>

  {/* Our School - Keep original styling */}
  <a
    href="/education/private-school-program"
    className="inline-flex items-center rounded-full border border-[#45483d] px-6 py-3 text-sm font-semibold text-[#45483d] transition hover:bg-[#45483d]/5"
  >
    Our School
  </a>

</div>


        </div>

      </div>
    </section>
  );
}