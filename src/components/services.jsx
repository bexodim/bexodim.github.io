export function Services() {
  const services = [
    {
      title: "ENABLE CREATIVE BUSINESSES",
      description:
        "Turn your creative passions into a sustainable business that align with your goals.",
      details: "pitch decks, financial models, go to market strategy",
    },
    {
      title: "OPTIMIZE OPERATIONS",
      description:
        "Work smarter, not harder so you can focus on your most impactful work.",
      details: "process templates, tooling optimization, custom tooling",
    },
    {
      title: "TECH / PRODUCT STRATEGY",
      description:
        "Build the right thing, at the right time, and meet your customers where they are.",
      details: "user interviews, roadmapping, go to market strategy",
    },
    {
      title: "DATA & DECISION MAKING",
      description:
        "Understand the range and depth of opportunity for your product or service offering.",
      details: "data collection, research reports, business dashboards",
    },
  ]

  return (
    // <section className="max-w-6xl mx-auto py-5 md:py-10 px-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6 mx-20">
        {services.map((service) => (
          <div key={service.title} className="space-y-3 md:space-y-4 text-[#3B432B] p-4">
            <h3 className="font-semibold text-base md:text-xl text-center">{service.title}</h3>
            <p className="text-sm md:text-base">{service.description}</p>
            <p className="text-sm md:text-lg italic font-black">{service.details}</p>
          </div>
        ))}
      </div>
    // </section>
  )
}

