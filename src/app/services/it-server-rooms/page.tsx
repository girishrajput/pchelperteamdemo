import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "IT & Server Room Management",
  description: "Professional server room setup and IT management from PCHelperTeam keeps Los Angeles business systems fast, cool and secure. Call for a free server room review.",
  alternates: { canonical: "/services/it-server-rooms/" },
  openGraph: {
    title: "IT & Server Room Management | PCHelperTeam",
    description: "Professional server room setup and IT management from PCHelperTeam keeps Los Angeles business systems fast, cool and secure. Call for a free server room review.",
    url: "/services/it-server-rooms/",
    siteName: "PCHelperTeam",
    type: "website",
    locale: "en_US",
    images: [{ url: "/android-chrome-512x512.png", width: 512, height: 512, alt: "PCHelperTeam logo" }],
  },
  twitter: {
    card: "summary",
    title: "IT & Server Room Management | PCHelperTeam",
    description: "Professional server room setup and IT management from PCHelperTeam keeps Los Angeles business systems fast, cool and secure. Call for a free server room review.",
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
    title: "IT & Server Rooms",
    subtitle: "Optimize Your Operations with Professional IT & Server Room Management",
    heroImage: "/services/it-and-server-rooms.webp",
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
                <p>Would you like to ensure your IT and server rooms are organized and running smoothly? No more worries about equipment failures or inefficient setups. Imagine feeling confident that your IT infrastructure is well-managed and operating at peak efficiency.</p>
                <p>That’s what you get with PCHelperTeam. We provide expert IT and server room management services to keep your critical infrastructure in top condition.</p>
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