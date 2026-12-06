import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { LogoMark } from "@/components/brand/logo";

export const metadata: Metadata = {
  title: "Privacy policy · Imvelaphi",
  description: "What Imvelaphi keeps about you and your family, and who it is shared with.",
};

const UPDATED = "6 December 2026";
const CONTACT = "asandagwala@gmail.com";

/**
 * The privacy policy. Public: the app shell lets anyone read it without
 * signing in (Google's verification checks it from a signed-out browser).
 * Keep it in step with what the app actually stores and sends.
 */
export default function PrivacyPage() {
  return (
    <div className="h-full overflow-y-auto bg-cream text-ink">
      <div className="mx-auto max-w-2xl px-6 py-10 @container sm:py-14">
        <Link href="/" className="mb-10 flex items-center gap-3">
          <LogoMark className="text-forest" />
          <span>
            <span className="block font-display text-2xl font-semibold leading-none">Imvelaphi</span>
            <span className="mt-1 block text-[11px] uppercase tracking-[0.2em] text-moss">Family archive</span>
          </span>
        </Link>

        <p className="text-xs uppercase tracking-[0.3em] text-bead-blue-deep">Privacy policy</p>
        <h1 className="mt-3 font-display text-4xl font-semibold leading-tight sm:text-5xl">
          How we look after your family&apos;s <span className="italic text-ochre-deep">stories</span>
        </h1>
        <p className="mt-3 text-sm text-muted">Last updated {UPDATED}</p>

        <div className="mt-8 space-y-8 leading-relaxed text-ink/80">
          <p>
            Imvelaphi is a private family archive: a family tree, photo album and birthday list that relatives share
            with each other. This page explains what the app keeps, why, who else handles it, and how to have it
            removed.
          </p>

          <Section title="What we keep">
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong className="font-medium text-ink">Your account.</strong> If you sign in with Google, we receive
                your name and email address from Google. We do not receive your Google password, contacts or any other
                Google data. If you sign up with email, we keep your email address and a securely hashed password, never
                the password itself.
              </li>
              <li>
                <strong className="font-medium text-ink">Your family&apos;s records.</strong> Whatever family members
                add: names, birth and death dates, places, clan names (iziduko), occupations, stories, photos,
                gatherings, and any contact details (WhatsApp number, social media handles) someone chooses to share.
              </li>
              <li>
                <strong className="font-medium text-ink">Sign-in sessions.</strong> A cookie that keeps you signed in.
                We use no advertising or tracking cookies and no analytics.
              </li>
            </ul>
          </Section>

          <Section title="Who can see it">
            <p>
              Your family&apos;s records are visible only to people who have joined your family with its family code.
              Anyone you give the code to can see and edit the tree, so share it only with relatives you trust. Other
              families using Imvelaphi cannot see your family, and your records are never shown publicly. The sample
              family that visitors can explore is made up.
            </p>
          </Section>

          <Section title="How we use it">
            <p>
              Only to run the archive: to sign you in, show your family its tree, album and birthdays, send the emails
              you ask for (confirming your address, resetting your password), and answer questions put to the family
              assistant. We do not sell your information, use it for advertising, or share it with anyone except the
              services below.
            </p>
          </Section>

          <Section title="Services that handle it for us">
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong className="font-medium text-ink">Convex</strong> stores the family records, photos and accounts.
              </li>
              <li>
                <strong className="font-medium text-ink">Vercel</strong> serves the website.
              </li>
              <li>
                <strong className="font-medium text-ink">Google</strong> handles &ldquo;Continue with Google&rdquo;
                sign-in.
              </li>
              <li>
                <strong className="font-medium text-ink">Resend</strong> delivers our emails, so it sees the address it
                sends to.
              </li>
              <li>
                <strong className="font-medium text-ink">Google Gemini</strong> answers questions asked of the family
                assistant. When you ask one, your question and your family&apos;s records (never contact details) are
                sent to Gemini to write the answer. We do not keep the conversation; it is gone when you close the page.
              </li>
            </ul>
          </Section>

          <Section title="Removing your information">
            <div className="space-y-3">
              <p>
                You can delete your account yourself at any time with <em>Delete my account</em> (in the sidebar, or on
                the overview page on a phone). That immediately removes your name, email address and password and signs
                you out everywhere.
              </p>
              <p>
                The family tree belongs to the whole family, so people, photos and gatherings you added stay after you
                leave. Family members can edit or delete them in the app at any time. To have anything else removed,
                email{" "}
                <a href={`mailto:${CONTACT}`} className="font-medium text-ink underline underline-offset-4">
                  {CONTACT}
                </a>{" "}
                and we will do it within 30 days.
              </p>
            </div>
          </Section>

          <Section title="Children">
            <p>
              Accounts are for adults. A family tree naturally includes children; add only what your family is
              comfortable sharing with the relatives who have the family code.
            </p>
          </Section>

          <Section title="Changes and questions">
            <p>
              If this policy changes, we will update this page and the date at the top. Questions are welcome at{" "}
              <a href={`mailto:${CONTACT}`} className="font-medium text-ink underline underline-offset-4">
                {CONTACT}
              </a>
              .
            </p>
          </Section>
        </div>

        <Link
          href="/"
          className="mt-12 inline-block text-sm text-muted underline-offset-4 hover:text-ink hover:underline"
        >
          Back to Imvelaphi
        </Link>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 font-display text-2xl font-semibold text-ink">{title}</h2>
      {children}
    </section>
  );
}
