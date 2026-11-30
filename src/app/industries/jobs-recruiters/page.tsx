import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Recruitment Platform Solutions",
  description: "Connect employers and job seekers with recruitment websites and tools built by PCHelperTeam for Los Angeles staffing firms and recruiters. Start your project.",
  alternates: { canonical: "/industries/jobs-recruiters/" },
  openGraph: {
    title: "Recruitment Platform Solutions | PCHelperTeam",
    description: "Connect employers and job seekers with recruitment websites and tools built by PCHelperTeam for Los Angeles staffing firms and recruiters. Start your project.",
    url: "/industries/jobs-recruiters/",
    siteName: "PCHelperTeam",
    type: "website",
    locale: "en_US",
    images: [{ url: "/android-chrome-512x512.png", width: 512, height: 512, alt: "PCHelperTeam logo" }],
  },
  twitter: {
    card: "summary",
    title: "Recruitment Platform Solutions | PCHelperTeam",
    description: "Connect employers and job seekers with recruitment websites and tools built by PCHelperTeam for Los Angeles staffing firms and recruiters. Start your project.",
    images: ["/android-chrome-512x512.png"],
  },
};

import InnerHeader from '@/components/InnerHeader'
import TypeofService from '@/components/industries/jobsrecruiters/TypeofService';
import Faq from '@/components/industries/jobsrecruiters/Faq';

function page() {
  return (
    <>
      <InnerHeader 
                title="Smart Recruitment Solutions" 
                subtitle="Connecting employers and job seekers with the right opportunities and talent across industries." 
            />
      <TypeofService/>
      <Faq />
    </>
  )
}

export default page;