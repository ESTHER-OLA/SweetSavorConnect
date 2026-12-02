
import type { Metadata } from "next";
import {
  ShieldCheck,
  Database,
  ClipboardList,
  Share2,
  Clock,
  Lock,
  UserRoundCheck,
  Cookie,
  Mail,
} from "lucide-react";
import LegalPageShell, {
  type LegalSection,
} from "@/components/LegalPageShell";

export const metadata: Metadata = {
  title: "Privacy Policy | Sweet Savour Connect",
  description:
    "Learn how Sweet Savour Connect collects, uses, stores and protects your personal information when you contact us, join our community or register for events.",
};

const sections: LegalSection[] = [
  {
    id: "introduction",
    title: "Introduction",
    icon: ShieldCheck,
    content: (
      <>
        <p>
          Welcome to Sweet Savour Connect (SSC). Your privacy matters to us.
          We respect the trust you place in us when you visit our website,
          contact our team, become part of our community or register for one
          of our events.
        </p>
        <p>
          This Privacy Policy explains how we collect, use, store, disclose
          and protect personal information submitted through our website.
        </p>
        <p>
          For this policy, Sweet Savour Connect is referred to as
          &quot;SSC&quot;, &quot;we&quot;, &quot;us&quot; or &quot;our&quot;.
          The organisation responsible for your information is:
        </p>
        <ul>
          <li>
            Organisation: [Insert SSC&apos;s full legal name]
          </li>
          <li>
            Location: [Insert business or organisation address]
          </li>
          <li>
            Privacy contact: [Insert privacy contact email]
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "information",
    title: "Information We Collect",
    icon: Database,
    content: (
      <>
        <p>
          We collect information that you voluntarily provide when using
          specific features of our website.
        </p>

        <p className="font-semibold">A. Contact and enquiry form</p>
        <p>
          When you send us an enquiry, we may collect your name, email
          address, phone number, subject and the message or other details
          you choose to provide.
        </p>

        <p className="font-semibold">B. Join Community form</p>
        <p>
          When you apply to join the SSC community, we collect the details
          requested in the membership form. These may include your name,
          contact details and other information needed to manage your
          membership.
        </p>

        <p className="font-semibold">C. Event registration form</p>
        <p>
          When you register for an SSC event, we collect the information
          requested in the relevant registration form. This may include
          your name, contact details and event-specific registration
          information.
        </p>

        <p className="font-semibold">D. Technical information</p>
        <p>
          Our website hosting and infrastructure providers may process
          basic technical information, such as IP addresses, browser
          details, device information and server logs, to operate, secure
          and troubleshoot the website.
        </p>

        <p>
          Please only submit information that is relevant to your enquiry,
          membership or event registration. Do not submit passwords,
          payment card details or other highly sensitive information
          through our general forms.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use",
    title: "How We Use Your Information",
    icon: ClipboardList,
    content: (
      <>
        <p>We use the information collected for purposes such as:</p>
        <ul>
          <li>Responding to questions, enquiries and feedback.</li>
          <li>Reviewing and managing community membership requests.</li>
          <li>Maintaining membership and community records.</li>
          <li>Processing event registrations and attendee lists.</li>
          <li>Sending relevant event updates and registration information.</li>
          <li>Communicating important changes to activities you have registered for.</li>
          <li>Maintaining the security and proper operation of our website.</li>
          <li>Meeting applicable legal and administrative obligations.</li>
        </ul>
        <p>
          We do not use information submitted through one form for an
          unrelated purpose unless we have a lawful basis to do so or have
          informed you where required.
        </p>
      </>
    ),
  },
  {
    id: "lawful-basis",
    title: "Why We Are Allowed to Process Your Information",
    icon: ShieldCheck,
    content: (
      <>
        <p>
          We process personal information only where an appropriate lawful
          basis applies. Depending on the interaction, this may include:
        </p>
        <ul>
          <li>
            <strong>Your request:</strong> to respond to an enquiry or take
            steps you request when applying to join the community or
            registering for an event.
          </li>
          <li>
            <strong>Legitimate interests:</strong> to administer our
            community, manage events, maintain records and protect our
            website, where those interests do not override your rights.
          </li>
          <li>
            <strong>Consent:</strong> where you have freely agreed to a
            particular use of your information that requires consent.
          </li>
          <li>
            <strong>Legal obligations:</strong> where processing is
            necessary to comply with applicable laws.
          </li>
        </ul>
        <p>
          Where we rely on consent, you may withdraw it. Withdrawal does
          not affect processing that was lawful before the withdrawal.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "When We Share Information",
    icon: Share2,
    content: (
      <>
        <p>
          We do not sell your personal information. We may share it only
          where reasonably necessary for the purposes described in this
          policy.
        </p>
        <p>These recipients may include:</p>
        <ul>
          <li>
            Authorised SSC team members who handle enquiries, membership
            administration and event registrations.
          </li>
          <li>
            Website hosting, database and infrastructure providers that
            support the operation and storage of website information.
          </li>
          <li>
            Email or communication service providers used to deliver
            messages relating to your enquiry, membership or event.
          </li>
          <li>
            Professional advisers, regulators or public authorities where
            disclosure is required or permitted by law.
          </li>
        </ul>
        <p>
          Service providers should only process information for authorised
          purposes and under appropriate safeguards.
        </p>
        <p>
          We will not disclose your information to unrelated third parties
          for their independent marketing without an appropriate lawful
          basis.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    title: "How Long We Keep Your Information",
    icon: Clock,
    content: (
      <>
        <p>
          We keep personal information only for as long as it is reasonably
          necessary to fulfil the purpose for which it was collected, meet
          applicable legal obligations, resolve disputes and maintain
          appropriate organisational records.
        </p>
        <ul>
          <li>
            Enquiry information is retained for as long as needed to
            respond to and manage the enquiry.
          </li>
          <li>
            Community information is retained while needed for membership
            administration and any applicable record-keeping obligations.
          </li>
          <li>
            Event registration information is retained for event
            administration and any necessary follow-up or record-keeping.
          </li>
        </ul>
        <p>
          When information is no longer required, we will take appropriate
          steps to delete it or anonymise it, subject to applicable legal
          requirements and legitimate retention needs.
        </p>
      </>
    ),
  },
  {
    id: "security",
    title: "How We Protect Your Information",
    icon: Lock,
    content: (
      <>
        <p>
          We take reasonable technical and organisational measures to
          protect personal information against unauthorised access,
          disclosure, alteration, loss or misuse.
        </p>
        <p>
          Access to personal information should be limited to people and
          service providers who need it for authorised purposes.
        </p>
        <p>
          However, no website, online service or electronic transmission
          can be guaranteed to be completely secure. We cannot promise
          absolute security, but we are committed to taking reasonable
          steps to safeguard the information entrusted to us.
        </p>
      </>
    ),
  },
  {
    id: "your-rights",
    title: "Your Privacy Rights",
    icon: UserRoundCheck,
    content: (
      <>
        <p>
          Subject to applicable law, including the Nigeria Data Protection
          Act 2023, you may have the right to:
        </p>
        <ul>
          <li>Ask whether we hold or process your personal information.</li>
          <li>Request access to your personal information.</li>
          <li>Request correction of inaccurate or incomplete information.</li>
          <li>Request deletion of information where the law allows.</li>
          <li>Request restriction of certain processing activities.</li>
          <li>Object to certain processing activities.</li>
          <li>Withdraw consent where processing is based on your consent.</li>
          <li>Request a copy of your information in a portable format where applicable.</li>
        </ul>
        <p>
          To exercise a right or raise a privacy concern, contact us using
          the privacy contact details at the end of this policy. We may
          need to verify your identity before acting on a request.
        </p>
        <p>
          You may also lodge a complaint with the Nigeria Data Protection
          Commission (NDPC) where you believe your data protection rights
          have been infringed.
        </p>
        <p>
          Official regulator:
          {" "}
          <a
            href="https://ndpc.gov.ng/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Nigeria Data Protection Commission
          </a>
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and Website Technologies",
    icon: Cookie,
    content: (
      <>
        <p>
          Our website may use essential technologies that support
          functionality, security and the proper operation of the site.
        </p>
        <p>
          If we introduce analytics, advertising or other non-essential
          cookies or tracking technologies, we will provide appropriate
          information and obtain consent where required by law.
        </p>
        <p>
          You can also manage cookies through your browser settings.
          Disabling certain cookies may affect some website features.
        </p>
      </>
    ),
  },
  {
    id: "contact",
    title: "Contact Us and Policy Updates",
    icon: Mail,
    content: (
      <>
        <p>
          If you have questions about this Privacy Policy, want to exercise
          your privacy rights or have concerns about how your information
          is handled, please contact:
        </p>
        <ul>
          <li>Organisation: [Insert SSC&apos;s full legal name]</li>
          <li>Email: [Insert privacy contact email]</li>
          <li>Address: [Insert organisation address]</li>
        </ul>
        <p>
          We may update this Privacy Policy when our services, practices
          or legal obligations change. Any revised version will be
          published on this page with an updated revision date.
        </p>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPageShell
      type="privacy"
      label="Your privacy matters"
      title="Privacy Policy"
      description="Your trust is important to us. Here's how Sweet Savour Connect handles the information you share when you reach out, join our community or register for an event."
      lastUpdated="2 December 2026"
      sections={sections}
    />
  );
}
