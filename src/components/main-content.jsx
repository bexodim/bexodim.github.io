import React from 'react';
import { Navigation } from "./navigation"
import { Hero } from "./hero"
import { Services } from "./services"
import { WorkingModels } from "./working-models"
import { Divider } from "./divider"
import { About } from "./about"
import { ContactForm } from "./contact-form"
import { Footer } from "./footer"

function MainContent() {
  return (
    <>
      <Navigation />
      {/* Hero section - white background */}
      <section className="w-full bg-white">
        <div className="max-w-6xl mx-auto py-8 md:py-12 px-4">
          <Hero />
        </div>
      </section>

      {/* Services section - white background */}
      <section className="w-full bg-white">
        <div className="max-w-6xl mx-auto py-5 md:py-6 px-4">
          <Services />
        </div>
      </section>

      {/* Working Models section - green background */}
      <section className="w-full bg-[#3B432B] text-white">
        <div className="max-w-6xl mx-auto py-10 md:py-20 px-4">
          <WorkingModels />
        </div>
      </section>

      {/* About section - white background */}
      <section className="w-full bg-white text-[#3B432B]">
        <div className="max-w-3xl mx-auto py-10 md:py-20 px-4">
          <About />
        </div>
      </section>

      {/* Contact Form section - white background */}
      <section id="connect" className="w-full bg-[#3B432B] text-white">
        <div className="max-w-2xl mx-auto py-20 px-4">
          <ContactForm />
        </div>
      </section>

      <Footer />
    </>
  );
}

export default MainContent;
