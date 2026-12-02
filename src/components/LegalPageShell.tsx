
import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  FileText,
  LockKeyhole,
  type LucideIcon,
} from "lucide-react";

export interface LegalSection {
  id: string;
  title: string;
  icon: LucideIcon;
  content: ReactNode;
}

interface LegalPageShellProps {
  label: string;
  title: string;
  description: string;
  lastUpdated: string;
  sections: LegalSection[];
  type: "privacy" | "terms";
}

export default function LegalPageShell({
  label,
  title,
  description,
  lastUpdated,
  sections,
  type,
}: LegalPageShellProps) {
  const isPrivacy = type === "privacy";

  return (
    <main className="min-h-screen bg-[#FCF9F5] text-[#30232D]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#281326] px-5 pb-20 pt-10 text-white sm:px-8 lg:pb-24">
        <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-[#A66B45]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-[#F2C078]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-[#F2C078]"
          >
            <ArrowLeft size={16} />
            Back to SSC
          </Link>

          <div className="mt-16 max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#F2C078]">
              {isPrivacy ? (
                <ShieldCheck size={15} />
              ) : (
                <FileText size={15} />
              )}
              {label}
            </div>

            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              {title}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
              {description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-white/60">
              <span className="rounded-full bg-white/10 px-4 py-2">
                Last updated: {lastUpdated}
              </span>
              <span className="rounded-full bg-white/10 px-4 py-2">
                Sweet Savour Connect
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction strip */}
      <section className="relative z-10 mx-auto -mt-8 max-w-7xl px-5 sm:px-8">
        <div className="grid gap-4 rounded-2xl border border-[#EDE3D9] bg-white p-5 shadow-[0_12px_40px_rgba(40,19,38,0.06)] sm:grid-cols-3 sm:p-7">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F8EFE7] text-[#A66B45]">
              <LockKeyhole size={22} />
            </div>
            <div>
              <p className="font-semibold">Your information</p>
              <p className="mt-1 text-xs text-[#827780]">
                Handled responsibly
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F8EFE7] text-[#A66B45]">
              <ShieldCheck size={22} />
            </div>
            <div>
              <p className="font-semibold">Your choices</p>
              <p className="mt-1 text-xs text-[#827780]">
                Understand your rights
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F8EFE7] text-[#A66B45]">
              <FileText size={22} />
            </div>
            <div>
              <p className="font-semibold">Clear guidelines</p>
              <p className="mt-1 text-xs text-[#827780]">
                No hidden surprises
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16 lg:py-20">
        {/* Table of contents */}
        <aside className="h-fit lg:sticky lg:top-8">
          <div className="rounded-2xl border border-[#EDE3D9] bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#A66B45]">
              On this page
            </p>

            <nav className="mt-5 space-y-1">
              {sections.map((section, index) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="group flex items-start gap-3 rounded-lg px-3 py-3 text-sm text-[#756A73] transition hover:bg-[#FBF5EF] hover:text-[#A66B45]"
                >
                  <span className="mt-0.5 text-xs text-[#B9A8B1]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="leading-5">{section.title}</span>
                </a>
              ))}
            </nav>

            <div className="mt-5 border-t border-[#F0E8E1] pt-5">
              <p className="text-xs leading-6 text-[#827780]">
                Have a question about this document?
              </p>
              <a
                href="mailto:REPLACE_WITH_SSC_CONTACT_EMAIL"
                className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#A66B45] hover:underline"
              >
                Contact SSC
                <ArrowRight size={15} />
              </a>
            </div>
          </div>

          <div className="mt-4 rounded-2xl bg-[#F3EAE2] p-5">
            <p className="text-sm font-semibold text-[#493440]">
              Built on trust.
            </p>
            <p className="mt-2 text-xs leading-6 text-[#827780]">
              At Sweet Savour Connect, we believe that a good community starts
              with respect, openness and responsibility.
            </p>
          </div>
        </aside>

        {/* Legal sections */}
        <div className="min-w-0">
          <div className="mb-8">
            <p className="text-sm leading-7 text-[#827780]">
              Please take a moment to read this document. It explains what to
              expect when you interact with the Sweet Savour Connect website
              and its services.
            </p>
          </div>

          <div className="space-y-5">
            {sections.map((section, index) => {
              const Icon = section.icon;

              return (
                <article
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-8 rounded-2xl border border-[#EDE3D9] bg-white p-6 shadow-[0_5px_24px_rgba(40,19,38,0.025)] transition hover:border-[#DCC8B8] sm:p-8"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F8EFE7] text-[#A66B45]">
                      <Icon size={21} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold uppercase tracking-widest text-[#B49A87]">
                        Section {String(index + 1).padStart(2, "0")}
                      </p>

                      <h2 className="mt-1 text-xl font-bold tracking-tight text-[#30232D] sm:text-2xl">
                        {section.title}
                      </h2>

                      <div className="legal-content mt-5 space-y-4 text-sm leading-8 text-[#756A73]">
                        {section.content}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Bottom contact card */}
          <div className="mt-8 overflow-hidden rounded-2xl bg-[#281326] p-7 text-white sm:p-9">
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-[#F2C078]">
            We&apos;re here to help
            </p>
            <h2 className="mt-3 text-2xl font-bold">
              Still have questions?
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-7 text-white/65">
              If anything in this document needs clarification, our team is
              available to help.
            </p>

            <a
              href="mailto:REPLACE_WITH_SSC_CONTACT_EMAIL"
              className="mt-6 inline-flex items-center gap-3 rounded-full bg-[#F2C078] px-6 py-3 text-sm font-bold text-[#281326] transition hover:bg-white"
            >
              Talk to our team
              <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#EDE3D9] bg-white px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
          <div>
            <p className="font-bold text-[#30232D]">
              Sweet Savour Connect
            </p>
            <p className="mt-1 text-xs text-[#968B93]">
              Connecting people. Creating meaningful experiences.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 text-sm text-[#756A73]">
            <Link
              href="/privacy-policy"
              className={`transition hover:text-[#A66B45] ${
                isPrivacy ? "font-bold text-[#A66B45]" : ""
              }`}
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-service"
              className={`transition hover:text-[#A66B45] ${
                !isPrivacy ? "font-bold text-[#A66B45]" : ""
              }`}
            >
              Terms of Service
            </Link>
            <Link href="/" className="transition hover:text-[#A66B45]">
              Home
            </Link>
          </div>

          <p className="text-xs text-[#968B93]">
            © {new Date().getFullYear()} Sweet Savour Connect.
          </p>
        </div>
      </footer>
    </main>
  );
}
