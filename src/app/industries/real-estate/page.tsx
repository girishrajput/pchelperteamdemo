import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Real Estate Websites & Lead Tools",
  description: "Boost real estate success with simple websites, apps and lead tools from PCHelperTeam, serving agents and brokers in Los Angeles. Book your free consultation.",
  alternates: { canonical: "/industries/real-estate/" },
  openGraph: {
    title: "Real Estate Websites & Lead Tools | PCHelperTeam",
    description: "Boost real estate success with simple websites, apps and lead tools from PCHelperTeam, serving agents and brokers in Los Angeles. Book your free consultation.",
    url: "/industries/real-estate/",
    siteName: "PCHelperTeam",
    type: "website",
    locale: "en_US",
    images: [{ url: "/android-chrome-512x512.png", width: 512, height: 512, alt: "PCHelperTeam logo" }],
  },
  twitter: {
    card: "summary",
    title: "Real Estate Websites & Lead Tools | PCHelperTeam",
    description: "Boost real estate success with simple websites, apps and lead tools from PCHelperTeam, serving agents and brokers in Los Angeles. Book your free consultation.",
    images: ["/android-chrome-512x512.png"],
  },
};

import InnerHeader from '@/components/InnerHeader'
import TypeofService from '@/components/industries/realestate/TypeofService';
import Faq from '@/components/industries/realestate/Faq';

function page() {
  return (
    <>
      <InnerHeader 
                title="Real Estate Through Technology" 
                subtitle="Boosting real estate success through simple websites, apps, and lead tools." 
            />
      <TypeofService/>
      <Faq />
    </>
  )
}

export default page;