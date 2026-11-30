import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Secure Data Destruction Services",
  description: "Securely destroy and format drives and storage media with PCHelperTeam in Los Angeles. Protect sensitive information before disposal. Call for service.",
  alternates: { canonical: "/services/data-destruction-medium-formatting/" },
  openGraph: {
    title: "Secure Data Destruction Services | PCHelperTeam",
    description: "Securely destroy and format drives and storage media with PCHelperTeam in Los Angeles. Protect sensitive information before disposal. Call for service.",
    url: "/services/data-destruction-medium-formatting/",
    siteName: "PCHelperTeam",
    type: "website",
    locale: "en_US",
    images: [{ url: "/android-chrome-512x512.png", width: 512, height: 512, alt: "PCHelperTeam logo" }],
  },
  twitter: {
    card: "summary",
    title: "Secure Data Destruction Services | PCHelperTeam",
    description: "Securely destroy and format drives and storage media with PCHelperTeam in Los Angeles. Protect sensitive information before disposal. Call for service.",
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
    title: "Data Destruction & Formatting",
    subtitle: "Secure Your Information with Professional Data Destruction & Formatting",
    heroImage: "/services/data-destruction-and-formatting.webp",
    features: [
      {
        icon: Settings,
        title: "Expert IT Help",
        description: "With PCHelperTeam, you get quick access to expert IT support for all your data destruction and formatting needs. Our skilled professionals use industry-standard methods to securely erase your data."
      },
      {
        icon: Headset,
        title: "Reliable Support Anytime",
        description: "Our trained IT professionals are available 24/7, every day of the year. Just give us a call, and we’ll make sure your data is thoroughly destroyed, ensuring your information remains private."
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
                <p>Would you like peace of mind knowing your old data is completely erased and unrecoverable? No worries about sensitive information falling into the wrong hands. Imagine feeling secure that your data is properly destroyed and your devices are ready for reuse or disposal.</p>
                <p>That’s what you get with PCHelperTeam. We offer reliable data destruction and formatting services to ensure your information is securely erased.</p>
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