export function WorkingModels() {
  const models = [
    {
      title: "Advisory",
      description: "Ongoing or one-off strategic support around a particular topic."
    },
    {
      title: "Consulting",
      description: "Work with your team to deliver a specific, time-bound, scoped project."
    },
    {
      title: "Fractional",
      description: "Join your team part-time as a fractional resource."
    }
  ];

  return (
    // <section className="max-w-6xl mx-10 py-10 md:py-20 px-4 bg-[#3B432B] text-white">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
        {/* Working Models Column */}
        <div className="col-span-1 md:col-start-1 md:col-span-6 py-10">
          <h2 className="text-xl md:text-2xl font-extrabold mb-8 md:mb-12">WORKING MODELS</h2>
          <div className="space-y-6 md:space-y-8">
            {/* Model items */}
            <div className="flex items-center py-4">
              <h3 className="text-xl md:text-2xl w-32 md:w-44">Advisory</h3>
              <h3 className="text-3xl md:text-5xl w-8 md:w-12 text-center">|</h3>
              <p className="text-md md:text-base flex-1">Ongoing or one-off strategic support around a particular topic.</p>
            </div>
            <div className="flex items-center py-4">
              <h3 className="text-xl md:text-2xl w-32 md:w-44">Consulting</h3>
              <h3 className="text-3xl md:text-5xl w-8 md:w-12 text-center">|</h3>
              <p className="text-md md:text-base flex-1">Work with your team to deliver a specific, time-bound, scoped project.</p>
            </div>
            <div className="flex items-center py-4">
              <h3 className="text-xl md:text-2xl w-32 md:w-44">Fractional</h3>
              <h3 className="text-3xl md:text-5xl w-8 md:w-12 text-center">|</h3>
              <p className="text-md md:text-base flex-1">Join your team part-time as a fractional resource.</p>
            </div>
          </div>
        </div>
        {/* Philosophy Column */}
        <div className="col-span-1 md:col-start-8 md:col-span-5 text-center mt-8 md:mt-0 bg-white text-[#4B432B] p-10 shadow-md shadow-black">
          <h2 className="text-xl md:text-2xl font-extrabold mb-8 md:mb-12">WORKING PHILOSOPHY</h2>
          <ul className="space-y-4 md:space-y-8 text-md md:text-base">
            <li>Business should make society better.</li>
            <li>At the end of the day, we're people.</li>
            <li>Many perspectives can be true at once.</li>
            <li>Everyone is an expert in something.</li>
            <li>We can experiment and grow with care.</li>
            <li>Recognize agency.</li>
            <li className="text-md m-2 font-black">mutual respect | empathy | creativity | continuous learning | relationships</li>
          </ul>
        </div>
      </div>
    // </section>
  )
}

