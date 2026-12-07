import type { Metadata } from "next";
import Link from "next/link";
import InnerHeader from "@/components/InnerHeader";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read the PCHelperTeam Privacy Policy covering website inquiries, remote IT diagnostics, client device confidentiality, cookies, and California CCPA/CPRA privacy rights.",
  alternates: { canonical: "/privacy-policy/" },
  openGraph: {
    title: "Privacy Policy | PCHelperTeam",
    description:
      "Read the PCHelperTeam Privacy Policy covering website inquiries, remote IT diagnostics, client device confidentiality, cookies, and California CCPA/CPRA privacy rights.",
    url: "/privacy-policy/",
    siteName: "PCHelperTeam",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/android-chrome-512x512.png",
        width: 512,
        height: 512,
        alt: "PCHelperTeam logo",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Privacy Policy | PCHelperTeam",
    description:
      "Read the PCHelperTeam Privacy Policy covering website inquiries, remote IT diagnostics, client device confidentiality, cookies, and California CCPA/CPRA privacy rights.",
    images: ["/android-chrome-512x512.png"],
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <InnerHeader
        title="Privacy Policy"
        subtitle="How PCHelperTeam collects, protects, and handles your personal and technical information."
        breadcrumb="Privacy Policy"
      />

      <article className="bg-white text-black">
        <div className="max-w-4xl mx-auto px-4 py-14 space-y-10 leading-relaxed text-gray-dark">
          <div className="border-b border-gray-light pb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm">
            <p className="font-semibold text-black">
              Effective &amp; Last Updated: December 7, 2026
            </p>
            <p>
              Applies to{" "}
              <Link
                prefetch={false}
                href="/"
                className="text-primary hover:underline font-medium"
              >
                https://pchelperteam.com/
              </Link>
            </p>
          </div>

          <p>
            PCHelperTeam (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) respects your privacy and is committed to protecting the personal, business, and technical information you share with us. This Privacy Policy explains how we collect, use, safeguard, and disclose information when you visit{" "}
            <span className="font-medium text-black">https://pchelperteam.com/</span>, submit an inquiry or referral, or engage our IT support and computer repair services across West Los Angeles, Beverly Hills, Santa Monica, Culver City, Century City, Brentwood, Bel Air, Hollywood, and Greater Los Angeles.
          </p>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-black border-l-4 border-primary pl-3">
              1. Information We Collect
            </h2>
            <p>
              Depending on how you interact with our website and technical team, we may collect:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Contact Form Inquiries:</strong> When you complete our website contact form, we collect your name, email address, phone number, website URL, selected industry, message details, and the page URL from which the inquiry was submitted.
              </li>
              <li>
                <strong>Recommend-a-Friend Referrals:</strong> When you use our &ldquo;Recommend Us to a Friend&rdquo; modal, we collect your name, your friend&apos;s email address, and any optional referral message you provide.
              </li>
              <li>
                <strong>Phone, Email &amp; Service Communications:</strong> When you call us at{" "}
                <a href="tel:+13103605060" className="text-primary hover:underline">
                  (310) 360-5060
                </a>{" "}
                or email{" "}
                <a
                  href="mailto:info@pchelperteam.com"
                  className="text-primary hover:underline"
                >
                  info@pchelperteam.com
                </a>
                , we collect the contact information, service history, and technical descriptions needed to diagnose and resolve your issue.
              </li>
              <li>
                <strong>Remote Diagnostic &amp; On-Site Sessions:</strong> During authorized remote support sessions or on-site visits, technicians may observe system configurations, hardware serial numbers, error logs, network topology, and software licensing details required to perform requested work.
              </li>
              <li>
                <strong>Technical &amp; Server Logs:</strong> Our Apache/cPanel web server automatically records standard request metadata such as IP address, browser user-agent, referring page, and timestamps for security, spam filtering, and operational reliability.
              </li>
              <li>
                <strong>Embedded Third-Party Review Widgets:</strong> Our website loads third-party customer review feeds (such as Google and Yelp review embeds powered by Elfsight) when scrolled into view, which may process your IP address and browser headers under those providers&apos; policies.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-black border-l-4 border-primary pl-3">
              2. How We Use Collected Information
            </h2>
            <p>We use the information we collect strictly for legitimate business and service purposes, including:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Scheduling and delivering on-site and remote PC/Mac computer repair, Managed IT Solutions, Emergency Urgent Response, and IT Strategy &amp; Planning.</li>
              <li>Providing quotes, service updates, hardware/software procurement recommendations, and billing or warranty support (including refurbished equipment and loaner systems).</li>
              <li>Following up on friend referrals submitted through our website.</li>
              <li>Securing our website and email forms against automated spam, bots, and unauthorized access.</li>
              <li>Complying with applicable California and federal legal obligations.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-black border-l-4 border-primary pl-3">
              3. Client Data Confidentiality &amp; Device Handling
            </h2>
            <p>
              As a provider of Managed IT Solutions, On-Site &amp; Remote PC/Mac Repair, Cloud Access &amp; Migration, Data &amp; Cyber Security, Data Recovery &amp; Password Retrieval, IT Server Rooms, Cabling/Wiring/Dressing, PBX/VoIP Systems, and Certified Data Destruction &amp; Media Formatting, we treat client devices and stored data with strict confidentiality:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Least-Access Principle:</strong> Our technicians access client files, servers, mobile devices, or credentials only to the extent strictly necessary to diagnose, repair, migrate, or recover your data as authorized by you.
              </li>
              <li>
                <strong>No Unauthorized Copying or Inspection:</strong> We never browse personal or proprietary client files out of curiosity, nor do we retain copies of client data after service completion unless you explicitly authorize an off-device backup or staging transfer for recovery/migration.
              </li>
              <li>
                <strong>Certified Data Destruction &amp; Recycling:</strong> When you engage us for Data Destruction &amp; Medium Formatting, IT Recycling, or Charity &amp; Reuse, storage media is wiped or physically destroyed according to agreed standards before equipment is recycled or donated.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-black border-l-4 border-primary pl-3">
              4. Cookies, Tracking &amp; Third-Party Services
            </h2>
            <p>
              Our static website minimizes unnecessary tracking. However, certain third-party integrations and tools may use cookies or local storage:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Essential &amp; Hosting Functionality:</strong> Standard server/security mechanisms and browser storage needed for site delivery and form submission.
              </li>
              <li>
                <strong>Third-Party Review Widgets:</strong> Google and Yelp review embeds served via Elfsight may set functional cookies or collect usage metrics when loaded.
              </li>
              <li>
                <strong>External Links &amp; Remote Support Tools:</strong> Links to external platforms (such as Google Maps, WhatsApp, social networks, the FT Portal, or downloadable/recommended third-party remote support utilities referenced on{" "}
                <Link prefetch={false} href="/download" className="text-primary hover:underline">
                  /download
                </Link>
                ) are governed by the respective third-party privacy policies.
              </li>
            </ul>
            <p>
              You can control or disable cookies through your browser settings at any time.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-black border-l-4 border-primary pl-3">
              5. Data Sharing &amp; Disclosure
            </h2>
            <p>
              <strong>We do not sell or rent your personal information.</strong> We share information only in limited circumstances:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Trusted Infrastructure &amp; Email Providers:</strong> Website inquiries are routed through our hosting environment and transactional email providers (such as Resend or our authenticated SMTP mail server) solely to deliver your message to our team.
              </li>
              <li>
                <strong>Vendor &amp; Warranty Fulfillment:</strong> When procuring hardware, cloud licenses, or warranty replacements on your behalf, we share only the registration details required by the manufacturer or cloud vendor.
              </li>
              <li>
                <strong>Legal &amp; Safety Compliance:</strong> When required by valid legal process, subpoena, court order, or to protect the rights, property, or safety of PCHelperTeam, our clients, or others.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-black border-l-4 border-primary pl-3">
              6. Data Security &amp; Retention
            </h2>
            <p>
              We implement administrative, technical, and physical safeguards designed to protect information against unauthorized access, alteration, or disclosure—including HTTPS transport encryption, restricted email/log access, spam/honeypot filtering, and header-injection sanitization on web forms.
            </p>
            <p>
              We retain inquiry records, work orders, and invoices only for as long as needed to deliver ongoing support, honor equipment/service warranties, maintain business and tax records, or comply with legal obligations. Temporary recovery staging data, when applicable, is securely purged after client verification.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-black border-l-4 border-primary pl-3">
              7. California Privacy Rights (CCPA / CPRA)
            </h2>
            <p>
              If you are a California resident, the California Consumer Privacy Act (CCPA), as amended by the California Privacy Rights Act (CPRA), provides you with specific rights regarding your personal information:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Right to Know &amp; Access:</strong> You may request disclosure of the categories and specific pieces of personal information we have collected about you, the sources, and our business purposes.
              </li>
              <li>
                <strong>Right to Delete:</strong> You may request that we delete personal information collected from you, subject to legal and warranty/recordkeeping exceptions.
              </li>
              <li>
                <strong>Right to Correct:</strong> You may request correction of inaccurate personal information we maintain about you.
              </li>
              <li>
                <strong>Right to Non-Discrimination:</strong> We will not discriminate against you for exercising any of your California privacy rights. We do not &ldquo;sell&rdquo; or &ldquo;share&rdquo; personal information for cross-context behavioral advertising.
              </li>
            </ul>
            <p>
              To submit a verifiable privacy request, email{" "}
              <a
                href="mailto:info@pchelperteam.com"
                className="text-primary hover:underline"
              >
                info@pchelperteam.com
              </a>{" "}
              or call{" "}
              <a href="tel:+13103605060" className="text-primary hover:underline">
                (310) 360-5060
              </a>
              .
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-black border-l-4 border-primary pl-3">
              8. Children&apos;s Privacy, Updates &amp; Contact Information
            </h2>
            <p>
              Our website and IT services are intended for adults and businesses and are not directed to children under 13 years of age. We do not knowingly collect personal information from children under 13.
            </p>
            <p>
              We may update this Privacy Policy periodically to reflect changes in our practices or legal requirements. Any revisions will be posted on this page with an updated &ldquo;Last Updated&rdquo; date.
            </p>

            <div className="bg-gray-100 border border-gray-light rounded-xl p-6 mt-4 space-y-2 text-sm">
              <p className="font-bold text-black text-base">PCHelperTeam</p>
              <p>2370 Westwood Blvd. Ste. F, Los Angeles, CA 90064</p>
              <p>
                Phone:{" "}
                <a href="tel:+13103605060" className="text-primary hover:underline font-medium">
                  (310) 360-5060
                </a>
              </p>
              <p>
                Email:{" "}
                <a
                  href="mailto:info@pchelperteam.com"
                  className="text-primary hover:underline font-medium"
                >
                  info@pchelperteam.com
                </a>
              </p>
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
