import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Healthcare IT Support in Los Angeles",
  description: "PCHelperTeam provides secure, IT support, data protection and managed services for Los Angeles healthcare and science practices. Call for a free IT review.",
  alternates: { canonical: "/industries/healthcare/" },
  openGraph: {
    title: "Healthcare IT Support in Los Angeles | PCHelperTeam",
    description: "PCHelperTeam provides secure, IT support, data protection and managed services for Los Angeles healthcare and science practices. Call for a free IT review.",
    url: "/industries/healthcare/",
    siteName: "PCHelperTeam",
    type: "website",
    locale: "en_US",
    images: [{ url: "/android-chrome-512x512.png", width: 512, height: 512, alt: "PCHelperTeam logo" }],
  },
  twitter: {
    card: "summary",
    title: "Healthcare IT Support in Los Angeles | PCHelperTeam",
    description: "PCHelperTeam provides secure, IT support, data protection and managed services for Los Angeles healthcare and science practices. Call for a free IT review.",
    images: ["/android-chrome-512x512.png"],
  },
};

import InnerHeader from '@/components/InnerHeader';
import TypeofService from '@/components/industries/health-care/TypeofService';
import Faq from '@/components/industries/health-care/Faq';

export default function HealthcarePage() {
  return (
    <>
      <InnerHeader
        title="Healthcare & Science IT Solutions"
        subtitle="Supporting medical practices and labs with secure, compliant, and reliable IT systems."
      />
      <TypeofService />
      <Faq />
    </>
  );
}