'use client'

import { useState } from 'react'
import emailjs from '@emailjs/browser';

const CONTACT_EMAIL = 'rebecca@bexodim.com';


const submitMessage = async (formData) => {
    try {
      const result = await emailjs.sendForm(
        'service_mboykih',
        // 'template_gxzp1sa',
        'template_27sg56x',
        formData,
        'faPfKPb4j-0cmdt8I'
      );
      if (result.text === 'OK') {
        return { success: true };
      }
    } catch (error) {
      console.error('Error:', error);
      return { error: 'Failed to send message' };
    }
};

export function ContactForm() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  // Prefilled mailto link, set when sending fails so the visitor can still reach me
  const [fallbackHref, setFallbackHref] = useState(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault(); // Prevent form submission
      setIsLoading(true);
      setFallbackHref(null);
      setMessage('');
      const form = e.target;

      try {
        const result = await submitMessage(form);
        if (!result || result.error) throw result;

        setMessage('Thanks, your message is on its way. I\'ll get back to you soon.');
        setEmail('');
        form.reset();
      } catch (error) {
        const data = new FormData(form);
        const name = [data.get('first-name'), data.get('last-name')].filter(Boolean).join(' ');
        const body = `${data.get('message-content') || ''}\n\n\u2014 ${name} (${data.get('email') || ''})`;
        setFallbackHref(
          `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Message from bexodim.com')}&body=${encodeURIComponent(body)}`
        );
      } finally {
        setIsLoading(false);
      }
  };


  return (
    // <section className="max-w-6xl mx-auto py-20 px-4 bg-[#3B432B] text-white">
    <div>
      <h2 className="text-xl md:text-2xl mb-6 md:mb-8">LET'S CONNECT</h2>
        <div className="max-w-2xl">
          <p className="mb-6 md:mb-8 text-sm md:text-base">
            If you have a project in mind or think we might have some shared values and
            goals, I'd love to talk! Reach out to me at rebecca@bexodim.com or fill out the
            form below.
          </p>
        <form onSubmit={handleSubmit} className="mt-6 md:mt-8 space-y-4 md:space-y-6">
          <label className="text-xs md:text-sm font-medium leading-none">NAME (REQUIRED)</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* First Name */}
            <div className="space-y-2">
              <label className="text-xs md:text-sm font-medium leading-none">FIRST</label>
              <input
                type="text"
                name="first-name"
                required
                className="flex h-9 w-full rounded-md border px-3 py-1 text-sm md:text-base text-[#4B432B]"
              />
            </div>
            {/* Last Name */}
            <div className="space-y-2">
              <label className="text-xs md:text-sm font-medium leading-none">LAST</label>
              <input
                type="text"
                name="last-name"
                required
                className="flex h-9 w-full rounded-md border px-3 py-1 text-sm md:text-base text-[#4B432B]"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label htmlFor="email" className="text-xs md:text-sm font-medium leading-none">EMAIL (REQUIRED)</label>
            <input
                type="email"
                name="email"
                id="email"
                required
                className="flex h-9 w-full rounded-md border px-3 py-1 text-sm md:text-base text-[#4B432B]"
              />
          </div>
          <div className="space-y-2">
            <label htmlFor="message-content" className="text-xs md:text-sm font-medium leading-none">MESSAGE (REQUIRED)</label>
            <textarea
              id="message-content"
              name="message-content"
              required
              className="flex h-9 w-full rounded-md border px-3 py-1 text-sm md:text-base min-h-[200px] text-[#4B432B]"
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full sm:w-auto inline-block bg-white text-[#3B432B] px-6 md:px-12 py-4 md:py-6 text-sm md:text-md font-extrabold uppercase hover:bg-opacity-90 transition-colors"
          >{isLoading ? 'Sending...' : "Send"}</button>

          {message && (
            <p className="mt-2 text-sm" role="status">
              {message}
            </p>
          )}

          {fallbackHref && (
            <div
              role="alert"
              className="mt-2 text-sm"
              style={{ background: '#FDECEA', color: '#8A1C1C', padding: '12px 16px', borderRadius: '6px' }}
            >
              Sorry, your message didn't go through. Please email me directly at{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} style={{ fontWeight: 700, textDecoration: 'underline' }}>
                {CONTACT_EMAIL}
              </a>
              .{' '}
              <a href={fallbackHref} style={{ textDecoration: 'underline' }}>
                Open your email app with your message filled in
              </a>
            </div>
          )}
        </form>
      </div>
    </div>

  )
}

