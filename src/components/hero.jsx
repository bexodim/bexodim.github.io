import { useSectionNavigator } from './utils/scrollnavigator'

export function Hero() {
  const { scrollToSection } = useSectionNavigator();

  return (
    // <section className="max-w-6xl mx-auto py-8 md:py-10 px-4">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="col-span-1 md:col-start-1 md:col-span-7 space-y-6">
          {/* Signature logo */}
          <div className="max-w-[250px] md:max-w-[330px] mx-auto md:mx-0">
            <img
              src="/sig_logo.png"
              alt="Signature"
              className="w-full h-auto"
            />
          </div>

          {/* Main text */}
          <p className="text-2xl md:text-2xl font-extrabold leading-relaxed text-[#3B432B] text-center md:text-left">
            I empower creative entrepreneurs and mission-driven organizations to build
            businesses and products that scale sustainably.
          </p>

          {/* CTA Button */}
          <div className="flex justify-center md:justify-start">

              <a
                href="#connect"
                onClick={(e) => scrollToSection('connect', e)}
              className="inline-block bg-[#3B432B] text-white px-8 md:px-12 py-4 md:py-6 text-sm md:text-md font-extrabold uppercase hover:bg-opacity-90 transition-colors"
            >
              Let's Connect
            </a>
          </div>
        </div>

        {/* Portrait Image */}
        <div className="col-span-1 md:col-start-8 md:col-span-5 flex mx-auto">
          <div className="w-full max-w-[300px] md:max-w-[360px] md:float-right text-center">
            <img
              src="/portrait.jpg"
              alt="Professional portrait"
              className="w-full h-auto object-cover border-2 border-[#3B432B]"
            />
            <h2 class="mt-4 text-xl">Rebecca Odim</h2>
            <h3 class="text-xl">Fractional Product Leader & Consultant</h3>
          </div>
        </div>
      </div>
    // </section>
  );
}
