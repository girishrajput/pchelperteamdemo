import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "IT Services in West Los Angeles",
  description: "Explore PCHelperTeam IT services: computer repair, managed IT, cybersecurity, cloud, networking for Los Angeles homes and businesses. Call for fast help.",
  alternates: { canonical: "/services/" },
  openGraph: {
    title: "IT Services in West Los Angeles | PCHelperTeam",
    description: "Explore PCHelperTeam IT services: computer repair, managed IT, cybersecurity, cloud, networking for Los Angeles homes and businesses. Call for fast help.",
    url: "/services/",
    siteName: "PCHelperTeam",
    type: "website",
    locale: "en_US",
    images: [{ url: "/android-chrome-512x512.png", width: 512, height: 512, alt: "PCHelperTeam logo" }],
  },
  twitter: {
    card: "summary",
    title: "IT Services in West Los Angeles | PCHelperTeam",
    description: "Explore PCHelperTeam IT services: computer repair, managed IT, cybersecurity, cloud, networking for Los Angeles homes and businesses. Call for fast help.",
    images: ["/android-chrome-512x512.png"],
  },
};

import InnerHeader from '@/components/InnerHeader'
import WeOffer from '@/components/home/WeOffer'

const ServicesPage = () => {
    return (
        <>
            {/* Hero Section */}

            <InnerHeader
                title="Our Services"
                subtitle="Comprehensive solutions tailored to your business needs."
            />
            <WeOffer />
            
        </>
    );
};



export default ServicesPage;