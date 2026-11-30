import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Travel Agency Technology Solutions",
  description: "Help your travel business manage bookings and improve customer experiences with websites and IT support from PCHelperTeam in Los Angeles. Request a free quote.",
  alternates: { canonical: "/industries/travel/" },
  openGraph: {
    title: "Travel Agency Technology Solutions | PCHelperTeam",
    description: "Help your travel business manage bookings and improve customer experiences with websites and IT support from PCHelperTeam in Los Angeles. Request a free quote.",
    url: "/industries/travel/",
    siteName: "PCHelperTeam",
    type: "website",
    locale: "en_US",
    images: [{ url: "/android-chrome-512x512.png", width: 512, height: 512, alt: "PCHelperTeam logo" }],
  },
  twitter: {
    card: "summary",
    title: "Travel Agency Technology Solutions | PCHelperTeam",
    description: "Help your travel business manage bookings and improve customer experiences with websites and IT support from PCHelperTeam in Los Angeles. Request a free quote.",
    images: ["/android-chrome-512x512.png"],
  },
};

import InnerHeader from '@/components/InnerHeader'
import TypeofService from '@/components/industries/travel/TypeofService';
import Faq from '@/components/industries/travel/Faq';

function page() {
  return (
    <>
      <InnerHeader 
                title="Travel Agencies and Operators" 
                subtitle="Helping travel businesses manage bookings and improve customer experiences easily." 
            />
      <TypeofService/>
      <Faq />
    </>
  )
}

export default page;