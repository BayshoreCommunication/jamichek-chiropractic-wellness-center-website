import Link from "next/link";
import type { Metadata } from "next";
import BreadcrumbSection from "@/components/shared/BreadcrumbSection";
import {
  LegalContainer,
  LegalList,
  LegalSection,
} from "@/components/legal/LegalSection";

export const metadata: Metadata = {
  title: "Privacy Policy | Jachimek Chiropractic",
  description:
    "Privacy Policy for Jachimek Chiropractic & Wellness Center in Tampa, FL. Learn how we collect, use, and protect your information, including SMS text messaging.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

// Legal name on the A2P registration, followed by the public (DBA) name
const BUSINESS_NAME =
  "Jachimek Wellness Center LLC DBA Jachimek Chiropractic & Wellness Center";

const page = () => {
  return (
    <>
      <BreadcrumbSection
        subtitle="Your Privacy Matters"
        title="Privacy Policy"
        items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      />

      <LegalContainer>
        <p className="text-sm text-gray-500">
          Effective Date: December 20, 2026
        </p>

        <p>
          {BUSINESS_NAME} (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;)
          respects your privacy. This Privacy Policy explains how we collect,
          use, and protect the information you provide when you visit
          www.jachimekchiro.com, submit a form, use our website chat, call us,
          or opt in to receive text messages from us.
        </p>

        <LegalSection title="Information We Collect">
          <p>We may collect the following information:</p>
          <LegalList
            items={[
              "Contact details you provide, such as your name, phone number, and email address.",
              "Information you include in messages, forms, or our website chat, such as the reason for your inquiry.",
              "Your text messaging preferences and consent status.",
              "Basic technical information, such as browser type, device type, and pages visited, collected automatically when you use our website.",
            ]}
          />
        </LegalSection>

        <LegalSection title="How We Use Your Information">
          <p>We use the information we collect to:</p>
          <LegalList
            items={[
              "Respond to your questions and requests.",
              "Schedule, confirm, and remind you about appointments.",
              "Send text messages you have agreed to receive.",
              "Provide and improve our services and website.",
              "Comply with legal and regulatory requirements.",
            ]}
          />
        </LegalSection>

        <LegalSection title="SMS / Text Messaging">
          <p>
            If you opt in to receive text messages from {BUSINESS_NAME}, we
            will use your mobile number to send the types of messages you
            agreed to, such as appointment reminders, scheduling updates,
            responses to your inquiries, and, if you separately agreed,
            special offers and promotions.
          </p>
          <p>
            Message frequency may vary. Message &amp; data rates may apply.
            Text HELP for assistance. Reply STOP at any time to opt out. Giving
            consent to receive text messages is not a condition of any
            purchase or service.
          </p>
          <p className="font-medium text-gray-900">
            No mobile information will be shared with third parties/affiliates
            for marketing/promotional purposes. Information sharing to
            subcontractors in support services, such as customer service, is
            permitted. All other use case categories exclude text messaging
            originator opt-in data and consent; this information will not be
            shared with any third parties.
          </p>
        </LegalSection>

        <LegalSection title="How We Share Your Information">
          <p>
            We do not sell, rent, or trade your personal information. We may
            share information only with service providers who help us operate
            our practice and website (for example, scheduling, messaging, and
            hosting providers), and only as needed to provide those services.
            We may also disclose information when required by law.
          </p>
        </LegalSection>

        <LegalSection title="Health Information">
          <p>
            Protected health information you share as a patient is handled in
            accordance with the Health Insurance Portability and
            Accountability Act (HIPAA) and our Notice of Privacy Practices,
            which is available at our office upon request. Please do not send
            sensitive medical details through our website contact form or chat.
          </p>
        </LegalSection>

        <LegalSection title="Cookies">
          <p>
            Our website may use cookies and similar technologies to keep the
            site working properly and to understand how visitors use it. You
            can disable cookies in your browser settings, but some parts of
            the site may not work as intended.
          </p>
        </LegalSection>

        <LegalSection title="Data Security">
          <p>
            We use reasonable administrative, technical, and physical
            safeguards to protect your information. No method of transmission
            over the internet is completely secure, so we cannot guarantee
            absolute security.
          </p>
        </LegalSection>

        <LegalSection title="Your Choices">
          <LegalList
            items={[
              "You can opt out of text messages at any time by replying STOP.",
              "You can ask us to update or delete your contact information by contacting us using the details below.",
            ]}
          />
        </LegalSection>

        <LegalSection title="Children's Privacy">
          <p>
            Our website is not directed to children under 13, and we do not
            knowingly collect personal information from children online.
          </p>
        </LegalSection>

        <LegalSection title="Changes to This Policy">
          <p>
            We may update this Privacy Policy from time to time. Changes will
            be posted on this page with an updated effective date.
          </p>
        </LegalSection>

        <LegalSection title="Contact Us">
          <p>
            If you have questions about this Privacy Policy, please contact
            us:
          </p>
          <div className="space-y-1">
            <p className="font-medium text-gray-900">{BUSINESS_NAME}</p>
            <p>5111 Ehrlich Road Ste 128, Tampa, Florida 33624, United States</p>
            <p>
              Phone:{" "}
              <a href="tel:+18139602225" className="text-primary hover:underline">
                813.960.2225
              </a>
            </p>
            <p>
              Email:{" "}
              <a
                href="mailto:support@jachimekchiro.com"
                className="text-primary hover:underline"
              >
                support@jachimekchiro.com
              </a>
            </p>
          </div>
          <p>
            Please also review our{" "}
            <Link
              href="/terms-and-conditions"
              className="text-primary hover:underline"
            >
              Terms &amp; Conditions
            </Link>
            .
          </p>
        </LegalSection>
      </LegalContainer>
    </>
  );
};

export default page;
