import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Matrimonial Website Solutions",
  description: "Launch an easy, effective digital matchmaking website or app with PCHelperTeam. We build matrimonial platforms for families in LA. Get free consultation.",
  alternates: { canonical: "/industries/matrimonial/" },
  openGraph: {
    title: "Matrimonial Website Solutions | PCHelperTeam",
    description: "Launch an easy, effective digital matchmaking website or app with PCHelperTeam. We build matrimonial platforms for families in LA. Get free consultation.",
    url: "/industries/matrimonial/",
    siteName: "PCHelperTeam",
    type: "website",
    locale: "en_US",
    images: [{ url: "/android-chrome-512x512.png", width: 512, height: 512, alt: "PCHelperTeam logo" }],
  },
  twitter: {
    card: "summary",
    title: "Matrimonial Website Solutions | PCHelperTeam",
    description: "Launch an easy, effective digital matchmaking website or app with PCHelperTeam. We build matrimonial platforms for families in LA. Get free consultation.",
    images: ["/android-chrome-512x512.png"],
  },
};

import InnerHeader from '@/components/InnerHeader'
import TypeofService from '@/components/industries/matrimonial/TypeofService';
import Faq from '@/components/industries/matrimonial/Faq';

function page() {
  return (
    <>
      <InnerHeader 
                title="Digital Matrimonial Solutions" 
                subtitle="Bringing brides, grooms, and families together with easy and effective digital matchmaking." 
            />
      <TypeofService/>
      <Faq />
    </>
  )
}

export default page;