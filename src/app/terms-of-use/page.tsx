import type { Metadata } from "next";
import Link from "next/link";
import InnerHeader from "@/components/InnerHeader";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Review the PCHelperTeam Terms of Use governing website access, IT service estimates, data backup responsibilities, remote support tools, and California law.",
  alternates: { canonical: "/terms-of-use/" },
  openGraph: {
    title: "Terms of Use | PCHelperTeam",
    description:
      "Review the PCHelperTeam Terms of Use governing website access, IT service estimates, data backup responsibilities, remote support tools, and California law.",
    url: "/terms-of-use/",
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
    title: "Terms of Use | PCHelperTeam",
    description:
      "Review the PCHelperTeam Terms of Use governing website access, IT service estimates, data backup responsibilities, remote support tools, and California law.",
    images: ["/android-chrome-512x512.png"],
  },
};

export default function TermsOfUsePage() {
  return (
    <>
      <InnerHeader
        title="Terms of Use"
        subtitle="Terms and conditions governing your use of the PCHelperTeam website and IT services."
        breadcrumb="Terms of Use"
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

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-black border-l-4 border-primary pl-3">
              1. Acceptance of Terms &amp; Scope of Website Use
            </h2>
            <p>
              By accessing or using{" "}
              <span className="font-medium text-black">https://pchelperteam.com/</span>{" "}
              (the &ldquo;Site&rdquo;), submitting an inquiry, or engaging PCHelperTeam for technical services, you agree to be bound by these Terms of Use and our{" "}
              <Link
                prefetch={false}
                href="/privacy-policy"
                className="text-primary hover:underline font-medium"
              >
                Privacy Policy
              </Link>
              . If you do not agree to these terms, please discontinue use of the Site.
            </p>
            <p>
              PCHelperTeam provides residential and commercial IT services throughout West Los Angeles, Beverly Hills, Santa Monica, Culver City, Century City, Brentwood, Bel Air, Hollywood, and Greater Los Angeles. Separate written service agreements, Managed IT statements of work, or signed work orders may supplement or supersede specific provisions where applicable.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-black border-l-4 border-primary pl-3">
              2. IT Services, Estimates &amp; Service Authorization
            </h2>
            <p>
              PCHelperTeam offers Managed IT Solutions, On-Site &amp; Remote PC/Mac Computer Repair, Emergency Urgent Response, Cloud Access &amp; Migration, Data &amp; Cyber Security, Cabling/Wiring/Dressing, IT Server Rooms, PBX/VoIP Systems, Hardware/Software Upgrades, Device &amp; Asset Management, IT Strategy &amp; Planning, Mobile/Cellphone Support, and Formatting &amp; Data Import/Export.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Diagnostic &amp; Service Estimates:</strong> Information on this Site does not constitute a binding price quote. All estimates depend on diagnostic findings, scope of labor, urgency (including after-hours or emergency dispatch), and hardware/software costs.
              </li>
              <li>
                <strong>Client Authorization:</strong> By requesting on-site dispatch, remote access, or bench repair, you represent that you own or are legally authorized to grant access to the hardware, software, network, and accounts involved.
              </li>
              <li>
                <strong>Third-Party Software &amp; Licensing:</strong> Clients are responsible for maintaining valid licenses for operating systems, commercial applications, and cloud subscriptions unless explicitly procured through an authorized Managed IT agreement.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-black border-l-4 border-primary pl-3">
              3. Client Responsibilities &amp; Data Backup Disclaimer
            </h2>
            <p>
              Hardware diagnostics, component replacements, OS upgrades, virus/malware removal, formatting, data import/export, and server maintenance inherently carry a risk of data loss or system interruption.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Backup Responsibility:</strong> Unless you specifically engage PCHelperTeam in writing to perform a verified pre-service backup, you are solely responsible for backing up all critical files, software configurations, and credentials prior to any repair, upgrade, or troubleshooting.
              </li>
              <li>
                <strong>Data Recovery &amp; Password Retrieval:</strong> Data recovery and password retrieval services are performed on a commercially reasonable, <em>best-effort</em> basis. Because degraded drives, encrypted volumes, or corrupted media may fail further during recovery attempts, PCHelperTeam cannot guarantee complete recovery of all files or metadata.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-black border-l-4 border-primary pl-3">
              4. Remote Support &amp; Downloadable Tools
            </h2>
            <p>
              When you initiate a remote support session or access recommended software resources referenced on our{" "}
              <Link prefetch={false} href="/download" className="text-primary hover:underline">
                Download
              </Link>{" "}
              page:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                You explicitly consent to a PCHelperTeam technician viewing and controlling your device screen for the duration of the session. You may terminate the remote session at any time.
              </li>
              <li>
                Third-party software utilities recommended or linked by PCHelperTeam are owned by their respective publishers and governed by those publishers&apos; end-user license agreements (EULAs).
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-black border-l-4 border-primary pl-3">
              5. Data Destruction, Recycling &amp; Refurbished Equipment
            </h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Certified Data Destruction &amp; Media Formatting:</strong> Once you authorize data destruction, drive wiping, or media formatting, the destruction of data is permanent and irreversible. You warrant that you have retained any needed copies and have full legal authority to destroy the data.
              </li>
              <li>
                <strong>IT Recycling &amp; Charity Reuse:</strong> Equipment surrendered for recycling or charitable reuse becomes the property of PCHelperTeam (or its designated recycling/charity partner) upon handoff and cannot be reclaimed once processed.
              </li>
              <li>
                <strong>Refurbished Equipment &amp; Loaner Systems:</strong> Refurbished or used equipment carries only the express in-house warranty stated on your sales invoice. Loaner systems remain the property of PCHelperTeam and must be returned promptly in good working order upon completion of your repair.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-black border-l-4 border-primary pl-3">
              6. Intellectual Property Rights
            </h2>
            <p>
              All content on this Site—including the PCHelperTeam name, logos, service descriptions, graphics, page layouts, and source code—is the property of PCHelperTeam or its licensors and is protected by United States and international copyright, trademark, and intellectual property laws. You may view and print pages for personal or internal business evaluation only; you may not republish, redistribute, or commercially exploit Site content without prior written permission.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-black border-l-4 border-primary pl-3">
              7. Prohibited Uses &amp; Website Security
            </h2>
            <p>You agree not to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Use automated scripts, bots, or scrapers to harvest Site content or submit spam, fraudulent referrals, or malicious payloads through our contact or recommendation forms.</li>
              <li>Attempt to probe, scan, overload, or bypass security controls on the Site or its underlying hosting and mail infrastructure.</li>
              <li>Impersonate another person or entity when requesting IT support or submitting inquiries.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-black border-l-4 border-primary pl-3">
              8. Disclaimer of Warranties &amp; Limitation of Liability
            </h2>
            <p>
              THE SITE AND ALL INFORMATION ON IT ARE PROVIDED &ldquo;AS IS&rdquo; AND &ldquo;AS AVAILABLE&rdquo; WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, OR NON-INFRINGEMENT.
            </p>
            <p>
              TO THE MAXIMUM EXTENT PERMITTED BY CALIFORNIA LAW, PCHELPERTEAM SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING LOSS OF DATA, LOSS OF PROFITS, OR BUSINESS INTERRUPTION, ARISING OUT OF YOUR USE OF THE SITE OR SERVICES, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES. IN NO EVENT SHALL PCHELPERTEAM&apos;S TOTAL AGGREGATE LIABILITY EXCEED THE AMOUNT ACTUALLY PAID BY YOU TO PCHELPERTEAM FOR THE SPECIFIC SERVICE GIVING RISE TO THE CLAIM.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-black border-l-4 border-primary pl-3">
              9. Indemnification, Governing Law &amp; Contact Information
            </h2>
            <p>
              You agree to indemnify and hold harmless PCHelperTeam and its technicians, officers, and partners from claims, damages, or expenses arising from your breach of these Terms, your unauthorized submission of third-party devices or data, or your violation of applicable law.
            </p>
            <p>
              These Terms of Use are governed by the laws of the <strong>State of California</strong>, without regard to conflict-of-law principles. Any dispute arising under these Terms shall be resolved exclusively in the state or federal courts located in <strong>Los Angeles County, California</strong>.
            </p>
            <p>
              We may revise these Terms of Use at any time by updating this page. Continued use of the Site after changes are posted constitutes acceptance of the revised Terms.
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
