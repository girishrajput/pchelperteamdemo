import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "IT Equipment Recycling in LA",
  description: "Support sustainability with secure IT and e-waste recycling from PCHelperTeam in LA. We responsibly recycle old computers and electronics. Schedule a pickup.",
  alternates: { canonical: "/services/recycling/" },
  openGraph: {
    title: "IT Equipment Recycling in LA | PCHelperTeam",
    description: "Support sustainability with secure IT and e-waste recycling from PCHelperTeam in LA. We responsibly recycle old computers and electronics. Schedule a pickup.",
    url: "/services/recycling/",
    siteName: "PCHelperTeam",
    type: "website",
    locale: "en_US",
    images: [{ url: "/android-chrome-512x512.png", width: 512, height: 512, alt: "PCHelperTeam logo" }],
  },
  twitter: {
    card: "summary",
    title: "IT Equipment Recycling in LA | PCHelperTeam",
    description: "Support sustainability with secure IT and e-waste recycling from PCHelperTeam in LA. We responsibly recycle old computers and electronics. Schedule a pickup.",
    images: ["/android-chrome-512x512.png"],
  },
};

import React from 'react';
import { Settings, Headset } from 'lucide-react';
import InnerHeader from '@/components/InnerHeader';
import WhyChooseUs from '@/components/services/WhyChooseUs';
import ServiceHeroImage from '@/components/services/ServiceHeroImage';
import Solutions from '@/components/services/Solutions';

const Page = () => {
  const pageData = {
    title: "Recycling",
    subtitle: "Support Sustainability with Expert IT Recycling Services",
    heroImage: "/services/recycling.webp",
    features: [
      {
        icon: Settings,
        title: "Expert IT Help",
        description: "With PCHelperTeam, you get quick access to expert IT support for all your IT and server room needs. Our skilled professionals ensure your server rooms are properly configured, maintained, and optimized for performance."
      },
      {
        icon: Headset,
        title: "Reliable Support Anytime",
        description: "Our trained IT professionals are available 24/7, every day of the year. Just give us a call, and we’ll make sure your IT and server rooms are running efficiently, with minimal downtime and maximum reliability."
      }
    ]
  };

  return (
    <>
      <InnerHeader title={pageData.title} subtitle={pageData.subtitle} />

      <main className="w-full font-sans antialiased text-black overflow-x-hidden bg-white">
        <section className="bg-white py-10 px-6 md:px-12 lg:px-24">
          <WhyChooseUs
            heading={<>Stay Ahead of Problems</>}
            description={
              <>
                <p>Would you like to ensure your old IT equipment is disposed of responsibly? No more concerns about e-waste harming the environment. Imagine feeling confident that your outdated devices are being recycled properly and sustainably.</p>
                <p>That’s what you get with PCHelperTeam. We provide reliable IT recycling services to ensure your old technology is disposed of in an eco-friendly manner.</p>
              </>
            }
            features={pageData.features}
          />
          <ServiceHeroImage imageSrc={pageData.heroImage} altText={pageData.title} />
        </section>

        <section className="bg-zinc-100 py-24 px-6 md:px-12 lg:px-24">
          <Solutions title="Solutions" />
        </section>
      </main>
    </>
  );
};

export default Page;