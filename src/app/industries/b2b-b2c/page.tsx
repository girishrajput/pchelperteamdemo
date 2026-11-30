import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "B2B & B2C Technology Solutions",
  description: "Grow your manufacturing or supply business with B2B and B2C websites, apps and online trade tools from PCHelperTeam in Los Angeles. Request a free consultation.",
  alternates: { canonical: "/industries/b2b-b2c/" },
  openGraph: {
    title: "B2B & B2C Technology Solutions | PCHelperTeam",
    description: "Grow your manufacturing or supply business with B2B and B2C websites, apps and online trade tools from PCHelperTeam in Los Angeles. Request a free consultation.",
    url: "/industries/b2b-b2c/",
    siteName: "PCHelperTeam",
    type: "website",
    locale: "en_US",
    images: [{ url: "/android-chrome-512x512.png", width: 512, height: 512, alt: "PCHelperTeam logo" }],
  },
  twitter: {
    card: "summary",
    title: "B2B & B2C Technology Solutions | PCHelperTeam",
    description: "Grow your manufacturing or supply business with B2B and B2C websites, apps and online trade tools from PCHelperTeam in Los Angeles. Request a free consultation.",
    images: ["/android-chrome-512x512.png"],
  },
};

import InnerHeader from '@/components/InnerHeader'
import TypeofService from '@/components/industries/b2b/TypeofService';
import Faq from '@/components/industries/b2b/Faq';

function page() {
  return (
    <>
      <InnerHeader 
                title="Smart B2B Solutions" 
                subtitle="Helping manufacturers and suppliers grow with easy online trade solutions." 
            />
      <TypeofService/>
      <Faq />
    </>
  )
}

export default page;