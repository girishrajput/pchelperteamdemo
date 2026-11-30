import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "E-commerce Websites & Apps",
  description: "PCHelperTeam builds simple e-commerce websites, apps and secure payment options for growing online businesses in Los Angeles. Talk to us about your store today.",
  alternates: { canonical: "/industries/e-commerce/" },
  openGraph: {
    title: "E-commerce Websites & Apps | PCHelperTeam",
    description: "PCHelperTeam builds simple e-commerce websites, apps and secure payment options for growing online businesses in Los Angeles. Talk to us about your store today.",
    url: "/industries/e-commerce/",
    siteName: "PCHelperTeam",
    type: "website",
    locale: "en_US",
    images: [{ url: "/android-chrome-512x512.png", width: 512, height: 512, alt: "PCHelperTeam logo" }],
  },
  twitter: {
    card: "summary",
    title: "E-commerce Websites & Apps | PCHelperTeam",
    description: "PCHelperTeam builds simple e-commerce websites, apps and secure payment options for growing online businesses in Los Angeles. Talk to us about your store today.",
    images: ["/android-chrome-512x512.png"],
  },
};

import InnerHeader from '@/components/InnerHeader'
import TypeofService from '@/components/industries/e-commerce/TypeofService';
import Faq from '@/components/industries/e-commerce/Faq';

function page() {
  return (
    <>
      <InnerHeader 
                title="Smart E-commerce Solutions" 
                subtitle="Supporting B2B businesses with simple websites, apps, and smooth payment options." 
            />
      <TypeofService/>
      <Faq />
    </>
  )
}

export default page;