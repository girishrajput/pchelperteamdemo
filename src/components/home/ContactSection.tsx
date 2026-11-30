'use client';

import { Mail, Phone, MessageSquare, User } from 'lucide-react';
import Link from 'next/link';

export default function ContactSection() {

  async function handleAction(formData: FormData) {
    formData.set('page_url', window.location.href);
    try {
      const res = await fetch('/send-mail.php', {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });
      let data: { success?: boolean; message?: string } = {};
      try {
        data = await res.json();
      } catch {
        // Non-JSON reply (e.g. PHP not available on this host)
      }
      if (res.ok && data.success) {
        alert(data.message || "Thanks! Your message has been sent.");
      } else {
        alert(
          "Error: " +
            (data.message ||
              "could not send your message. Please call (310) 360-5060 or try again.")
        );
      }
    } catch {
      alert("Error: network problem. Please check your connection and try again.");
    }
  }

  // Common styles for inputs to keep the code clean
  const inputStyles = "w-full p-3 rounded-lg border border-gray-light focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all bg-gray-200";

  const socialLinks = [
    { Icon: Mail, href: "https://mail.google.com/mail/?view=cm&fs=1&to=info@pchelperteam.com", label: "Email" },
    { Icon: Phone, href: "tel:+13103605060", label: "Phone" },
    { Icon: MessageSquare, href: "https://wa.me/+13103605060", label: "WhatsApp" },
    { Icon: User, href: "/contact", label: "Profile" },
  ];

  return (
    <section className="bg-gray-200 py-10 px-6 lg:px-12 flex items-center">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12">

        {/* Left Side: Content & Social Icons */}
        <div className="lg:w-1/2">
          <h2 className="text-5xl font-bold text-black mb-6 leading-tight">
            Join Hands with Us
          </h2>
          <p className="text-gray-dark text-lg leading-relaxed mb-12 max-w-xl">
            With a strong and diversified web presence, PCHelperTeam. invites businesses
            and individuals from every industry vertical to collaborate, innovate, and
            create meaningful impact in the digital world.
          </p>

          <div className="flex gap-4">
      {socialLinks.map(({ Icon, href, label }, idx) => (
        <Link prefetch={false}
          key={idx}
          href={href}
          aria-label={label}
          className="w-12 h-12 rounded-full border border-gray-light flex items-center justify-center text-gray-dark hover:text-primary hover:border-primary hover:bg-white transition-all cursor-pointer shadow-sm"
        >
          <Icon size={20} strokeWidth={1.5} />
        </Link>
      ))}
    </div>
        </div>

        {/* Right Side: Contact Form Card */}
        <div className="lg:w-1/2 w-full">
          <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-10 border border-gray-light">
            <h3 className="text-2xl font-bold text-black mb-8 text-center lg:text-left">
              Let&apos;s Talk About Your Idea
            </h3>

            <form action={handleAction} className="space-y-4">
              {/* Honeypot: hidden from humans, filled by bots */}
              <input
                name="company_fax"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  name="name"
                  type="text"
                  placeholder="Your Name"
                  required
                  className={inputStyles}
                />
                <input
                  name="email"
                  type="email"
                  placeholder="Your Email"
                  required
                  className={inputStyles}
                />
              </div>

              {/* NEW FIELDS: Phone and Website */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  name="phone"
                  type="tel"
                  placeholder="Phone Number"
                  className={inputStyles}
                />
                <input
                  name="website"
                  type="url"
                  placeholder="Website (https://...)"
                  className={inputStyles}
                />
              </div>

              <label htmlFor="service-select" className="sr-only">Select your Industry</label>
              <select id="service-select" name="service" aria-label="Select your Industry" className={inputStyles}>
                <option value="Select your Industry">Select your Industry</option>
    <option value="Accounting">Accounting</option>
    <option value="Architecture">Architecture</option>
    <option value="Entertainment">Entertainment</option>
    <option value="Financial Institutions">Financial Institutions</option>
    <option value="Funds or Family Offices">Funds or Family Offices</option>
    <option value="Healthcare and Science">Healthcare and Science</option>
    <option value="Law">Law</option>
    <option value="Nonprofit">Nonprofit</option>
    <option value="Real Estate">Real Estate</option>
              </select>

              <textarea 
                name="message" 
                placeholder="How can we help you?"
                rows={4}
                className={inputStyles}
              ></textarea>

              <button 
                type="submit" 
                className="w-full bg-primary hover:bg-black text-white font-bold py-4 rounded-lg transition-colors shadow-lg"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

      </div>
    </section>
  );
}