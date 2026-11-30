import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Data Recovery & Password Retrieval",
  description: "Lost files or locked out? PCHelperTeam offers reliable data recovery and password retrieval in West Los Angeles. Call now to get your information back safely.",
  alternates: { canonical: "/services/data-recovery-password-retrieval/" },
  openGraph: {
    title: "Data Recovery & Password Retrieval | PCHelperTeam",
    description: "Lost files or locked out? PCHelperTeam offers reliable data recovery and password retrieval in West Los Angeles. Call now to get your information back safely.",
    url: "/services/data-recovery-password-retrieval/",
    siteName: "PCHelperTeam",
    type: "website",
    locale: "en_US",
    images: [{ url: "/android-chrome-512x512.png", width: 512, height: 512, alt: "PCHelperTeam logo" }],
  },
  twitter: {
    card: "summary",
    title: "Data Recovery & Password Retrieval | PCHelperTeam",
    description: "Lost files or locked out? PCHelperTeam offers reliable data recovery and password retrieval in West Los Angeles. Call now to get your information back safely.",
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
    title: "Data Recovery & Retrieval",
    subtitle: "Secure Your Information with Reliable Data Recovery & Retrieval",
    heroImage: "/services/data-recovery-and-retrieval.webp",
    features: [
      {
        icon: Settings,
        title: "Expert IT Help",
        description: "With PCHelperTeam, you get quick access to expert IT support for all your data recovery and retrieval needs. Our skilled professionals use advanced techniques to recover your lost data efficiently."
      },
      {
        icon: Headset,
        title: "Reliable Support Anytime",
        description: "Our trained IT professionals are available 24/7, every day of the year. Just give us a call, and we’ll make sure your data is recovered quickly and securely, minimizing downtime and data loss."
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
                <p>Would you like peace of mind knowing your important data can be recovered even after an unexpected loss? No worries about accidental deletions or system failures. Imagine feeling confident that your valuable information is always retrievable.</p>
                <p>That’s what you get with PCHelperTeam. We offer professional data recovery and retrieval services to ensure your critical data is never lost.</p>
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