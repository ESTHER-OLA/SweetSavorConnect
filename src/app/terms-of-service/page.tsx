
import type { Metadata } from "next";
import {
  FileText,
  CheckCircle2,
  Users,
  CalendarDays,
  MessageCircle,
  Copyright,
  ExternalLink,
  AlertCircle,
  RefreshCw,
  Mail,
} from "lucide-react";
import LegalPageShell, {
  type LegalSection,
} from "@/components/LegalPageShell";

export const metadata: Metadata = {
  title: "Terms of Service | Sweet Savour Connect",
  description:
    "Read the terms and guidelines for using the Sweet Savour Connect website, joining our community and registering for events.",
};

const sections: LegalSection[] = [
  {
    id: "agreement",
    title: "Agreement to These Terms",
    icon: FileText,
    content: (
      <>
        <p>
          Welcome to Sweet Savour Connect (SSC). These Terms of Service
          explain the conditions that apply when you access or use our
          public website and its available services.
        </p>
        <p>
          By accessing our website, submitting an enquiry, applying to
          join our community or registering for an event, you agree to
          these Terms.
        </p>
        <p>
          If you do not agree with these Terms, please do not use the
          relevant website service.
        </p>
      </>
    ),
  },
  {
    id: "website-use",
    title: "Using Our Website",
    icon: CheckCircle2,
    content: (
      <>
        <p>
          You agree to use the SSC website responsibly and for lawful
          purposes. When using our website, you must not:
        </p>
        <ul>
          <li>Use the website for unlawful, fraudulent or misleading activities.</li>
          <li>Submit information that you know is false or deliberately misleading.</li>
          <li>Attempt to gain unauthorised access to our website or systems.</li>
          <li>Introduce malicious software, harmful code or disruptive activity.</li>
          <li>Interfere with the experience or rights of other website users.</li>
          <li>Copy, scrape or misuse website content without appropriate permission.</li>
        </ul>
        <p>
          We may restrict access where reasonably necessary to protect
          the website, our community, other users or our legitimate
          interests.
        </p>
      </>
    ),
  },
  {
    id: "contact",
    title: "Contact and Enquiry Submissions",
    icon: MessageCircle,
    content: (
      <>
        <p>
          Our contact form allows visitors to send questions, feedback,
          suggestions and other enquiries to SSC.
        </p>
        <p>When submitting an enquiry, you agree to:</p>
        <ul>
          <li>Provide accurate contact information.</li>
          <li>Ensure that your message is relevant and respectful.</li>
          <li>Avoid submitting confidential or highly sensitive information through the general enquiry form.</li>
          <li>Not use the form to send spam, abusive messages or unlawful content.</li>
        </ul>
        <p>
          Submitting an enquiry does not automatically create a formal
          relationship, guarantee a response within a particular time
          or guarantee that SSC will provide a requested service.
        </p>
      </>
    ),
  },
  {
    id: "community",
    title: "Community Membership",
    icon: Users,
    content: (
      <>
        <p>
          Visitors may use the Join Community form to submit their
          information for membership consideration or community
          administration.
        </p>
        <p>By submitting a membership request, you agree to:</p>
        <ul>
          <li>Provide information that is accurate and up to date.</li>
          <li>Submit information about yourself or information you are authorised to provide.</li>
          <li>Respect other members, organisers and community participants.</li>
          <li>Follow any reasonable community guidelines communicated by SSC.</li>
        </ul>
        <p>
          Submitting the form does not necessarily mean that membership
          has been approved or activated. Where approval or confirmation
          is required, membership will be subject to that process.
        </p>
        <p>
          SSC may review, suspend or end a membership where there is
          serious misconduct, misuse of the community or a breach of
          applicable community guidelines.
        </p>
      </>
    ),
  },
  {
    id: "events",
    title: "Event Registration and Participation",
    icon: CalendarDays,
    content: (
      <>
        <p>
          SSC may publish events and allow visitors or community members
          to register through the website.
        </p>
        <p>When registering for an event, you agree to:</p>
        <ul>
          <li>Provide accurate registration and contact details.</li>
          <li>Register using your own details or details you are authorised to provide.</li>
          <li>Follow the event instructions, schedule and participation guidelines.</li>
          <li>Notify the organisers if your registration details need to be corrected.</li>
        </ul>
        <p>
          Registration may be subject to available capacity, eligibility
          requirements or confirmation from the organisers. A submitted
          registration form should not be treated as confirmed attendance
          unless SSC provides confirmation where required.
        </p>
        <p>
          Event details, dates, venues, schedules, participation
          requirements and any applicable fees will be communicated
          on the relevant event page or through official event
          communications.
        </p>
        <p>
          Any event-specific cancellation, refund or transfer conditions
          will be communicated separately for that event and will apply
          alongside these Terms.
        </p>
      </>
    ),
  },
  {
    id: "communications",
    title: "Communications from SSC",
    icon: MessageCircle,
    content: (
      <>
        <p>
          We may use the contact details you provide to communicate
          about your enquiry, membership request, event registration
          or other service you have requested.
        </p>
        <p>
          These communications may include enquiry responses,
          registration confirmations, event reminders, changes to
          event arrangements and important administrative notices.
        </p>
        <p>
          Optional promotional or general updates will be handled in
          accordance with applicable privacy requirements. You may
          opt out of optional communications where applicable.
        </p>
      </>
    ),
  },
  {
    id: "content",
    title: "Website Content and Intellectual Property",
    icon: Copyright,
    content: (
      <>
        <p>
          Unless otherwise stated, website content created or published
          by SSC, including its branding, logos, written material,
          graphics, designs and original media, is owned by or used
          with permission by SSC and may be protected by applicable
          intellectual property laws.
        </p>
        <p>
          You may access and use website content for personal,
          non-commercial purposes. You must not reproduce, modify,
          distribute, publish or commercially exploit protected content
          without the appropriate permission.
        </p>
        <p>
          Content, trademarks or materials belonging to third parties
          remain the property of their respective owners.
        </p>
      </>
    ),
  },
  {
    id: "third-party",
    title: "Third-Party Services and Links",
    icon: ExternalLink,
    content: (
      <>
        <p>
          Our website may contain links to third-party websites,
          platforms or services for information, communication,
          registration or convenience.
        </p>
        <p>
          These external services are not necessarily controlled
          by SSC. Their availability, content, security and privacy
          practices are governed by their own terms and policies.
        </p>
        <p>
          We encourage you to review the relevant third-party terms
          and privacy policies before using those services.
        </p>
      </>
    ),
  },
  {
    id: "availability",
    title: "Website Availability and Disclaimer",
    icon: AlertCircle,
    content: (
      <>
        <p>
          We aim to keep our website and its information available,
          accurate and useful. However, we do not guarantee that
          the website will always be available, uninterrupted,
          error-free or compatible with every device.
        </p>
        <p>
          Event information and other website content may change
          as circumstances require. We will make reasonable efforts
          to communicate important changes through appropriate
          channels.
        </p>
        <p>
          To the extent permitted by applicable law, SSC is not
          responsible for losses arising solely from temporary
          website interruptions, third-party service failures or
          circumstances beyond our reasonable control.
        </p>
        <p>
          Nothing in these Terms excludes or limits a right or
          liability that cannot lawfully be excluded or limited.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes to These Terms",
    icon: RefreshCw,
    content: (
      <>
        <p>
          We may update these Terms when our website, services,
          community activities or legal obligations change.
        </p>
        <p>
          Updated Terms will be published on this page with a
          revised date. Your continued use of the website after
          an update takes effect means you acknowledge the
          updated Terms, to the extent permitted by law.
        </p>
        <p>
          If a change materially affects a particular event or
          service, we may communicate the relevant change
          separately.
        </p>
      </>
    ),
  },
  {
    id: "law",
    title: "Governing Law and Contact",
    icon: Mail,
    content: (
      <>
        <p>
          These Terms are governed by the laws of the Federal
          Republic of Nigeria, subject to any mandatory legal
          protections that apply to you.
        </p>
        <p>
          If you have questions, concerns or feedback about
          these Terms, please contact:
        </p>
        <ul>
          <li>Organisation: [Insert SSC&apos;s full legal name]</li>
          <li>Email: [Insert official SSC contact email]</li>
          <li>Address: [Insert organisation address]</li>
        </ul>
        <p>
          We encourage you to contact us first so that we can
          understand and address your concern.
        </p>
      </>
    ),
  },
];

export default function TermsOfServicePage() {
  return (
    <LegalPageShell
      type="terms"
      label="The guidelines"
      title="Terms of Service"
      description="A shared understanding makes every experience better. These Terms explain the guidelines for accessing our website, connecting with our community and participating in SSC events."
      lastUpdated="2 December 2026"
      sections={sections}
    />
  );
}
