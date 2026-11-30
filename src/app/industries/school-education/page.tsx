import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Education Technology Solutions",
  description: "PCHelperTeam supports schools and colleges with easy-to-use study and communication tools and IT help in Los Angeles. Contact us for a free consultation.",
  alternates: { canonical: "/industries/school-education/" },
  openGraph: {
    title: "Education Technology Solutions | PCHelperTeam",
    description: "PCHelperTeam supports schools and colleges with easy-to-use study and communication tools and IT help in Los Angeles. Contact us for a free consultation.",
    url: "/industries/school-education/",
    siteName: "PCHelperTeam",
    type: "website",
    locale: "en_US",
    images: [{ url: "/android-chrome-512x512.png", width: 512, height: 512, alt: "PCHelperTeam logo" }],
  },
  twitter: {
    card: "summary",
    title: "Education Technology Solutions | PCHelperTeam",
    description: "PCHelperTeam supports schools and colleges with easy-to-use study and communication tools and IT help in Los Angeles. Contact us for a free consultation.",
    images: ["/android-chrome-512x512.png"],
  },
};

import InnerHeader from '@/components/InnerHeader'
import TypeofService from '@/components/industries/schoolneducation/TypeofService';
import Faq from '@/components/industries/schoolneducation/Faq';

function page() {
  return (
    <>
      <InnerHeader 
                title="Modern Education Solutions" 
                subtitle="Supporting schools and colleges with easy tools for studies and communication." 
      />
      <TypeofService/>
      <Faq />
    </>
  )
}

export default page;