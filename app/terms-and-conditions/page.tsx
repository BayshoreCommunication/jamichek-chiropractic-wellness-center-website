import Link from "next/link";
import type { Metadata } from "next";
import BreadcrumbSection from "@/components/shared/BreadcrumbSection";
import {
  LegalContainer,
  LegalList,
  LegalSection,
} from "@/components/legal/LegalSection";

export const metadata: Metadata = {
  title: "Terms & Conditions | Jachimek Chiropractic",
  description:
    "Terms & Conditions for Jachimek Chiropractic & Wellness Center in Tampa, FL, including our SMS text messaging program terms.",
  alternates: {
    canonical: "/terms-and-conditions",
  },
};

// Legal name on the A2P registration, followed by the public (DBA) name
const BUSINESS_NAME =
  "Jachimek Wellness Center LLC DBA Jachimek Chiropractic & Wellness Center";

const page = () => {
  return (
    <>
      <BreadcrumbSection
        subtitle="Please Read Carefully"
        title="Terms & Conditions"
        items={[{ label: "Home", href: "/" }, { label: "Terms & Conditions" }]}
      />

      <LegalContainer>
        <p className="text-sm text-gray-500">
          Effective Date: December 20, 2026
        </p>

        <p>
          These Terms &amp; Conditions apply to your use of
          www.jachimekchiro.com and to the text messaging program operated by{" "}
          {BUSINESS_NAME}. By using our website or opting in to our text
          messages, you agree to these terms.
        </p>

        <LegalSection title="SMS / Text Messaging Terms">
          <p>
            <span className="font-medium text-gray-900">{BUSINESS_NAME}</span>{" "}
            is a chiropractic and wellness practice in Tampa, Florida. If you
            opt in, you may receive the following text messages from us:
          </p>
          <LegalList
            items={[
              "Non-marketing messages: appointment reminders, scheduling updates, and responses to your inquiries.",
              "Marketing messages (only if you separately opted in): special offers, discounts, and service updates.",
            ]}
          />
          <p>
            Consent to receive text messages is optional and is not a
            condition of any purchase or service.
          </p>
        </LegalSection>

        <LegalSection title="How to Opt Out">
          <p>
            You can cancel the SMS service at any time. Just text
            &quot;STOP&quot; to 813.960.2225. After you send &quot;STOP,&quot;
            we will send you one message to confirm that you have been
            unsubscribed. After this, you will no longer receive SMS messages
            from us. If you want to join again, just sign up as you did the
            first time and we will start sending SMS messages to you again.
          </p>
        </LegalSection>

        <LegalSection title="Help and Support">
          <p>
            If you are experiencing issues with the messaging program, you can
            reply with the keyword &quot;HELP&quot; for more assistance, or
            you can get help directly at{" "}
            <a
              href="mailto:support@jachimekchiro.com"
              className="text-primary hover:underline"
            >
              support@jachimekchiro.com
            </a>{" "}
            or{" "}
            <a href="tel:+18139602225" className="text-primary hover:underline">
              813.960.2225
            </a>
            .
          </p>
        </LegalSection>

        <LegalSection title="Message Frequency and Rates">
          <p>
            Message frequency varies based on your appointments and
            interactions with us. Message and data rates may apply for any
            messages sent to you from us and to us from you. If you have any
            questions about your text plan or data plan, it is best to contact
            your wireless provider.
          </p>
        </LegalSection>

        <LegalSection title="Carrier Liability">
          <p>Carriers are not liable for delayed or undelivered messages.</p>
        </LegalSection>

        <LegalSection title="Privacy">
          <p>
            If you have any questions regarding privacy, please read our
            privacy policy:{" "}
            <Link href="/privacy-policy" className="text-primary hover:underline">
              www.jachimekchiro.com/privacy-policy
            </Link>
            .
          </p>
        </LegalSection>

        <LegalSection title="Website Use">
          <p>
            The content on this website is for general information only and is
            not medical advice. It does not replace an evaluation by a
            licensed healthcare provider. Using this website or contacting us
            through it does not create a doctor-patient relationship.
          </p>
          <p>
            All content on this website, including text, images, and logos,
            belongs to {BUSINESS_NAME} or its licensors and may not be copied
            or reused without permission.
          </p>
        </LegalSection>

        <LegalSection title="Limitation of Liability">
          <p>
            To the fullest extent permitted by law, {BUSINESS_NAME} is not
            liable for any damages arising from your use of this website or
            your reliance on its content.
          </p>
        </LegalSection>

        <LegalSection title="Governing Law">
          <p>These terms are governed by the laws of the State of Florida.</p>
        </LegalSection>

        <LegalSection title="Changes to These Terms">
          <p>
            We may update these Terms &amp; Conditions from time to time.
            Changes will be posted on this page with an updated effective
            date.
          </p>
        </LegalSection>

        <LegalSection title="Contact Us">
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
        </LegalSection>
      </LegalContainer>
    </>
  );
};

export default page;
