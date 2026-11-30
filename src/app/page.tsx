import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "PCHelperTeam | IT Support & Computer Repair in LA" },
  description: "PCHelperTeam offers IT support, computer repair, managed IT, cybersecurity and cloud services for West Los Angeles homes and businesses. Call for fast help.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "PCHelperTeam | IT Support & Computer Repair in LA",
    description: "PCHelperTeam offers IT support, computer repair, managed IT, cybersecurity and cloud services for West Los Angeles homes and businesses. Call for fast help.",
    url: "/",
    siteName: "PCHelperTeam",
    type: "website",
    locale: "en_US",
    images: [{ url: "/android-chrome-512x512.png", width: 512, height: 512, alt: "PCHelperTeam logo" }],
  },
  twitter: {
    card: "summary",
    title: "PCHelperTeam | IT Support & Computer Repair in LA",
    description: "PCHelperTeam offers IT support, computer repair, managed IT, cybersecurity and cloud services for West Los Angeles homes and businesses. Call for fast help.",
    images: ["/android-chrome-512x512.png"],
  },
};

import Landing from "../Landing/page";


export default function Home() {
  return (
  
      <main>

        <Landing />
       
      </main>
  );
}
