'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Mail,
  Phone,
  MessageSquare,
  User,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import Link from 'next/link';

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INDUSTRY_OPTIONS = [
  'Select your Industry',
  'Accounting',
  'Architecture',
  'Entertainment',
  'Financial Institutions',
  'Funds or Family Offices',
  'Healthcare and Science',
  'Law',
  'Nonprofit',
  'Real Estate',
] as const;

export default function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null);
  const selectRef = useRef<HTMLSelectElement>(null);
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const industry = params.get('industry');
    if (industry && selectRef.current) {
      const matched = INDUSTRY_OPTIONS.find(
        (opt) => opt.toLowerCase() === industry.trim().toLowerCase()
      );
      if (matched) selectRef.current.value = matched;
    }
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();

    if (!name) {
      setStatus('error');
      setFeedback('Please enter your name.');
      return;
    }
    if (!EMAIL_REGEX.test(email)) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');
    setFeedback('');

    formData.set('form_type', 'contact');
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
        setStatus('success');
        setFeedback(data.message || 'Thanks! Your message has been sent.');
        formRef.current?.reset();
      } else {
        setStatus('error');
        setFeedback(
          data.message ||
            'Could not send your message. Please call (310) 360-5060 or try again.'
        );
      }
    } catch {
      setStatus('error');
      setFeedback(
        'Network problem. Please check your connection and try again.'
      );
    }
  }

  const inputStyles =
    'w-full p-3 rounded-lg border border-gray-light focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all bg-gray-200';

  const socialLinks = [
    {
      Icon: Mail,
      href: 'https://mail.google.com/mail/?view=cm&fs=1&to=info@pchelperteam.com',
      label: 'Email',
      external: true,
    },
    { Icon: Phone, href: 'tel:+13103605060', label: 'Phone', external: false },
    {
      Icon: MessageSquare,
      href: 'https://wa.me/+13103605060',
      label: 'WhatsApp',
      external: true,
    },
    { Icon: User, href: '/contact', label: 'Contact Page', external: false },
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
            With a strong and diversified web presence, PCHelperTeam. invites
            businesses and individuals from every industry vertical to
            collaborate, innovate, and create meaningful impact in the digital
            world.
          </p>

          <div className="flex gap-4">
            {socialLinks.map(({ Icon, href, label, external }, idx) => (
              <Link
                prefetch={false}
                key={idx}
                href={href}
                aria-label={label}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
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

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              className="space-y-4"
            >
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
                  disabled={status === 'submitting'}
                  className={inputStyles}
                />
                <input
                  name="email"
                  type="email"
                  placeholder="Your Email"
                  required
                  disabled={status === 'submitting'}
                  className={inputStyles}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  name="phone"
                  type="tel"
                  placeholder="Phone Number"
                  disabled={status === 'submitting'}
                  className={inputStyles}
                />
                <input
                  name="website"
                  type="url"
                  placeholder="Website (https://...)"
                  disabled={status === 'submitting'}
                  className={inputStyles}
                />
              </div>

              <label htmlFor="service-select" className="sr-only">
                Select your Industry
              </label>
              <select
                ref={selectRef}
                id="service-select"
                name="service"
                aria-label="Select your Industry"
                defaultValue="Select your Industry"
                disabled={status === 'submitting'}
                className={inputStyles}
              >
                {INDUSTRY_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>

              <textarea
                name="message"
                placeholder="How can we help you?"
                rows={4}
                disabled={status === 'submitting'}
                className={inputStyles}
              ></textarea>

              {status === 'success' && feedback && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-lg bg-green-50 border border-green-200 p-3 text-sm text-green-800"
                >
                  <CheckCircle2 className="w-5 h-5 shrink-0 text-green-600 mt-0.5" />
                  <span>{feedback}</span>
                </div>
              )}

              {status === 'error' && feedback && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-800"
                >
                  <AlertCircle className="w-5 h-5 shrink-0 text-primary mt-0.5" />
                  <span>{feedback}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full bg-primary hover:bg-black disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-4 rounded-lg transition-colors shadow-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  'Send Message'
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
