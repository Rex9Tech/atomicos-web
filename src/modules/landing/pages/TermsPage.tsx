// src/modules/landing/pages/TermsPage.tsx

import React from "react";
import AppRoutes from "../../../AppRoutes";
import { TextLink } from "../../../design";
import { LegalLayout } from "../components/LegalLayout";
import { LANDING_DATA, TERMS_TOC } from "../constants";

export const TermsPage: React.FC = () => {
  return (
    <LegalLayout
      title="Terms & Conditions"
      subtitle={`Clear operational rules, recording responsibilities, credit metering terms, and protections governing your use of ${LANDING_DATA.appName}.`}
      lastUpdated="Effective Dec 9, 2026"
      tableOfContents={TERMS_TOC}
    >
      {/* 1. Acceptance of Terms */}
      <section id="acceptance" className="scroll-mt-28 space-y-4">
        <div className="flex items-center gap-3">
          <span className="al-tile inline-flex items-center justify-center w-8 h-8 rounded-xl font-mono font-bold text-xs tabular-nums shrink-0">
            01
          </span>
          <h2 className="font-primary text-xl sm:text-2xl font-bold tracking-tight text-base-content">
            Acceptance of Terms
          </h2>
        </div>
        <p className="text-base-content/85 text-sm sm:text-base leading-relaxed">
          Welcome to {LANDING_DATA.appName}. By accessing, browsing, registering
          for, or using any portion of the {LANDING_DATA.appName} web workspace
          (<code className="text-primary font-mono text-xs px-1.5 py-0.5 rounded-md bg-base-200/80">{LANDING_DATA.clientHost}</code>), API endpoints
          (<code className="text-primary font-mono text-xs px-1.5 py-0.5 rounded-md bg-base-200/80">{LANDING_DATA.apiHost}</code>), iOS or Android mobile applications, or shared atom preview links
          (collectively, the "Platform"), you agree to be bound by these Terms
          and Conditions with <strong>{LANDING_DATA.appName}</strong> ("we",
          "us", or "our").
        </p>
        <p className="text-base-content/85 text-sm sm:text-base leading-relaxed">
          If you do not agree to these Terms and Conditions or our accompanying{" "}
          <TextLink
            to={AppRoutes.client.public.PRIVACY_POLICY}
            className="text-primary hover:underline font-semibold"
          >
            Privacy Policy
          </TextLink>
          , you must refrain from accessing or using the Platform.
        </p>
      </section>

      <div className="w-full h-px bg-base-content/10" />

      {/* 2. Eligibility & Account Security */}
      <section id="eligibility" className="scroll-mt-28 space-y-4">
        <div className="flex items-center gap-3">
          <span className="al-tile inline-flex items-center justify-center w-8 h-8 rounded-xl font-mono font-bold text-xs tabular-nums shrink-0">
            02
          </span>
          <h2 className="font-primary text-xl sm:text-2xl font-bold tracking-tight text-base-content">
            Eligibility &amp; Account Security
          </h2>
        </div>
        <p className="text-base-content/85 text-sm sm:text-base leading-relaxed">
          To use {LANDING_DATA.appName}, you confirm that you are at least 16
          years old (or the age of legal majority in your jurisdiction) and
          possess legal authority to enter into these terms.
        </p>
        <ul className="space-y-2.5 text-sm sm:text-base text-base-content/80 list-disc list-inside pl-1">
          <li>
            <strong>Accurate Account Credentials:</strong> You agree to provide
            accurate account information during registration and verify your
            email address when requested.
          </li>
          <li>
            <strong>Platform-Scoped Sessions:</strong> Active sessions are
            isolated per platform (Web, iOS, and Android) and locked to one
            device per platform for security. You remain responsible for
            safeguarding your credentials, passcodes, and OAuth sessions.
          </li>
          <li>
            <strong>Organization Use:</strong> If you accept these terms on
            behalf of an organization, school, or business, you represent that
            you have authority to bind that organization.
          </li>
        </ul>
      </section>

      <div className="w-full h-px bg-base-content/10" />

      {/* 3. Acceptable Use Policy & Recording Consent */}
      <section id="acceptable-use" className="scroll-mt-28 space-y-4">
        <div className="flex items-center gap-3">
          <span className="al-tile inline-flex items-center justify-center w-8 h-8 rounded-xl font-mono font-bold text-xs tabular-nums shrink-0">
            03
          </span>
          <h2 className="font-primary text-xl sm:text-2xl font-bold tracking-tight text-base-content">
            Acceptable Use &amp; Recording Consent
          </h2>
        </div>
        <p className="text-base-content/85 text-sm sm:text-base leading-relaxed">
          You agree to use {LANDING_DATA.appName} lawfully and respectfully. You
          may not misuse the Platform or upload unlawful material. In
          particular:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="al-neu-inset rounded-2xl p-4 sm:p-5 space-y-1.5">
            <h3 className="font-primary font-bold text-primary text-sm">
              Meeting &amp; Audio Recording Consent
            </h3>
            <p className="text-base-content/75 leading-relaxed">
              Before recording a live meeting, lecture, or conversation in{" "}
              {LANDING_DATA.appName}, you must comply with all applicable
              one-party or all-party recording consent laws and notify
              participants where required.
            </p>
          </div>

          <div className="al-neu-inset rounded-2xl p-4 sm:p-5 space-y-1.5">
            <h3 className="font-primary font-bold text-primary text-sm">
              Infrastructure Integrity
            </h3>
            <p className="text-base-content/75 leading-relaxed">
              You must not launch automated scraping, denial-of-service
              attacks, brute-force passcode attempts, or attempt to bypass API
              rate limits or credit metering.
            </p>
          </div>

          <div className="al-neu-inset rounded-2xl p-4 sm:p-5 space-y-1.5">
            <h3 className="font-primary font-bold text-primary text-sm">
              Security Boundaries
            </h3>
            <p className="text-base-content/75 leading-relaxed">
              Tampering with JWT authentication tokens, role-based access
              controls, shared-atom access tokens, or attempting unauthorized
              access to other workspaces is strictly prohibited.
            </p>
          </div>

          <div className="al-neu-inset rounded-2xl p-4 sm:p-5 space-y-1.5">
            <h3 className="font-primary font-bold text-primary text-sm">
              Content &amp; Messaging Standards
            </h3>
            <p className="text-base-content/75 leading-relaxed">
              You must not upload malware or use shared links or messaging
              features for harassment, phishing, spam, or copyright
              infringement.
            </p>
          </div>
        </div>
      </section>

      <div className="w-full h-px bg-base-content/10" />

      {/* 4. Credits, Subscriptions & Billing */}
      <section id="subscriptions-billing" className="scroll-mt-28 space-y-4">
        <div className="flex items-center gap-3">
          <span className="al-tile inline-flex items-center justify-center w-8 h-8 rounded-xl font-mono font-bold text-xs tabular-nums shrink-0">
            04
          </span>
          <h2 className="font-primary text-xl sm:text-2xl font-bold tracking-tight text-base-content">
            Credits, Subscriptions &amp; Billing
          </h2>
        </div>
        <p className="text-base-content/85 text-sm sm:text-base leading-relaxed">
          {LANDING_DATA.appName} provides free tier access, metered usage
          credits, top-up credit packs, and recurring subscription plans. All
          online checkout and card transactions are processed securely by
          Stripe, Inc.
        </p>

        <div className="space-y-3 text-xs sm:text-sm text-base-content/80">
          <div className="al-neu-inset rounded-2xl p-4 sm:p-5 space-y-1">
            <strong className="text-base-content block text-sm">
              Credit Metering &amp; Live Usage
            </strong>
            <p className="text-xs sm:text-sm leading-relaxed text-base-content/75">
              Live meeting transcription, speaker diarization, AI summaries, and
              Ask AI conversations deduct from your active credit balance based
              on recorded minutes and model token consumption displayed in your
              workspace.
            </p>
          </div>

          <div className="al-neu-inset rounded-2xl p-4 sm:p-5 space-y-1">
            <strong className="text-base-content block text-sm">
              Recurring Subscriptions &amp; Cancellations
            </strong>
            <p className="text-xs sm:text-sm leading-relaxed text-base-content/75">
              Subscriptions renew automatically at the end of each billing cycle
              unless cancelled beforehand from your Account Settings or billing
              portal. Upon cancellation, remaining cycle benefits continue until
              the end of the prepaid period.
            </p>
          </div>

          <div className="al-neu-inset rounded-2xl p-4 sm:p-5 space-y-1">
            <strong className="text-base-content block text-sm">
              Coupons &amp; Promotional Credits
            </strong>
            <p className="text-xs sm:text-sm leading-relaxed text-base-content/75">
              Promotional coupons and bonus credits are non-transferable, have
              no cash value, and apply strictly according to the terms shown at
              redemption.
            </p>
          </div>

          <div className="al-neu-inset rounded-2xl p-4 sm:p-5 space-y-1">
            <strong className="text-base-content block text-sm">
              Refund Policy
            </strong>
            <p className="text-xs sm:text-sm leading-relaxed text-base-content/75">
              Except where required by local consumer protection law, charges
              for active subscription periods or consumed credits are
              non-refundable. If you experience a billing error or technical
              failure, contact{" "}
              <a
                href={`mailto:${LANDING_DATA.supportEmail}`}
                className="text-primary hover:underline font-semibold"
              >
                {LANDING_DATA.supportEmail}
              </a>{" "}
              within 14 days for review.
            </p>
          </div>
        </div>
      </section>

      <div className="w-full h-px bg-base-content/10" />

      {/* 5. Your Atoms, Neurons & Intellectual Property */}
      <section id="intellectual-property" className="scroll-mt-28 space-y-4">
        <div className="flex items-center gap-3">
          <span className="al-tile inline-flex items-center justify-center w-8 h-8 rounded-xl font-mono font-bold text-xs tabular-nums shrink-0">
            05
          </span>
          <h2 className="font-primary text-xl sm:text-2xl font-bold tracking-tight text-base-content">
            Your Atoms, Neurons &amp; IP Rights
          </h2>
        </div>
        <div className="space-y-3 text-sm sm:text-base text-base-content/85">
          <p>
            <strong>Your Content Ownership:</strong> You retain full ownership
            of your atoms, notes, audio recordings, transcripts, uploaded files,
            and neuron categories. You grant {LANDING_DATA.appName} only the
            limited technical license necessary to store, transcribe, summarize,
            back up, and deliver that content to you and anyone you explicitly
            invite via a Shared Atom link.
          </p>
          <p>
            <strong>Shared Atom Links:</strong> When you generate a public share
            link for an atom, anyone holding that link can view the shared
            summary or notes until you revoke sharing from your workspace.
          </p>
          <p>
            <strong>Platform Property:</strong> All {LANDING_DATA.appName}{" "}
            software, interfaces, design tokens, mascot artwork, trademarks, and
            documentation remain the exclusive property of{" "}
            {LANDING_DATA.appName} and its licensors.
          </p>
        </div>
      </section>

      <div className="w-full h-px bg-base-content/10" />

      {/* 6. AI Transcription, Diarization & Output Disclaimers */}
      <section id="ai-disclaimers" className="scroll-mt-28 space-y-4">
        <div className="flex items-center gap-3">
          <span className="al-tile inline-flex items-center justify-center w-8 h-8 rounded-xl font-mono font-bold text-xs tabular-nums shrink-0">
            06
          </span>
          <h2 className="font-primary text-xl sm:text-2xl font-bold tracking-tight text-base-content">
            AI Transcription &amp; Output Disclaimers
          </h2>
        </div>
        <p className="text-base-content/85 text-sm sm:text-base leading-relaxed">
          {LANDING_DATA.appName} integrates automated speech-to-text,
          multi-speaker diarization, AI summarization, and conversational Ask AI
          tools. You acknowledge and agree that:
        </p>
        <ul className="space-y-2 text-xs sm:text-sm text-base-content/80 list-disc list-inside pl-1">
          <li>
            Live and post-meeting transcripts, speaker labels, and AI summaries
            are probabilistic outputs that can contain transcription errors,
            misattributed speakers, or factual omissions.
          </li>
          <li>
            You should review transcripts and AI-generated notes before relying
            on them for legal, medical, financial, compliance, or official
            records.
          </li>
          <li>
            Background audio quality, accents, overlapping speakers, and device
            network conditions can affect real-time transcription accuracy.
          </li>
        </ul>
      </section>

      <div className="w-full h-px bg-base-content/10" />

      {/* 7. Account Closure & Suspension */}
      <section id="termination" className="scroll-mt-28 space-y-4">
        <div className="flex items-center gap-3">
          <span className="al-tile inline-flex items-center justify-center w-8 h-8 rounded-xl font-mono font-bold text-xs tabular-nums shrink-0">
            07
          </span>
          <h2 className="font-primary text-xl sm:text-2xl font-bold tracking-tight text-base-content">
            Account Closure &amp; Suspension
          </h2>
        </div>
        <p className="text-base-content/85 text-sm sm:text-base leading-relaxed">
          You may close your account at any time from your Settings screen or by
          contacting{" "}
          <a
            href={`mailto:${LANDING_DATA.supportEmail}`}
            className="text-primary hover:underline font-semibold"
          >
            {LANDING_DATA.supportEmail}
          </a>
          . Soft-deleted accounts and media remain in our protected Recycle Bin
          for a 30-day recovery window prior to permanent purge, as outlined in
          our{" "}
          <TextLink
            to={AppRoutes.client.public.PRIVACY_POLICY}
            className="text-primary hover:underline font-semibold"
          >
            Privacy Policy
          </TextLink>
          .
        </p>
        <p className="text-base-content/85 text-sm sm:text-base leading-relaxed">
          We reserve the right to suspend, rate-limit, or terminate access if an
          account violates these Terms, engages in payment fraud, or threatens
          platform security and availability.
        </p>
      </section>

      <div className="w-full h-px bg-base-content/10" />

      {/* 8. Disclaimer & Liability Limits */}
      <section id="warranties-liability" className="scroll-mt-28 space-y-4">
        <div className="flex items-center gap-3">
          <span className="al-tile inline-flex items-center justify-center w-8 h-8 rounded-xl font-mono font-bold text-xs tabular-nums shrink-0">
            08
          </span>
          <h2 className="font-primary text-xl sm:text-2xl font-bold tracking-tight text-base-content">
            Disclaimer &amp; Liability Limits
          </h2>
        </div>
        <div className="al-neu-inset rounded-2xl p-4 sm:p-5 space-y-3 text-xs sm:text-sm text-base-content/80">
          <p className="font-mono text-[11px] uppercase tracking-wider text-base-content/60 font-semibold">
            As-Is Provision &amp; Statutory Disclaimers
          </p>
          <p className="leading-relaxed">
            THE PLATFORM IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT
            WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT
            LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR
            PURPOSE, AND NON-INFRINGEMENT.
          </p>
          <p className="leading-relaxed">
            TO THE MAXIMUM EXTENT PERMITTED BY LAW, IN NO EVENT SHALL{" "}
            {LANDING_DATA.appName.toUpperCase()}, ITS OPERATORS, OR AFFILIATES BE
            LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR
            PUNITIVE DAMAGES, OR LOSS OF PROFITS, REVENUE, DATA, OR USE, ARISING
            OUT OF OR IN CONNECTION WITH YOUR ACCESS OR USE OF THE PLATFORM.
          </p>
        </div>
      </section>

      <div className="w-full h-px bg-base-content/10" />

      {/* 9. Governing Law */}
      <section id="governing-law" className="scroll-mt-28 space-y-4">
        <div className="flex items-center gap-3">
          <span className="al-tile inline-flex items-center justify-center w-8 h-8 rounded-xl font-mono font-bold text-xs tabular-nums shrink-0">
            09
          </span>
          <h2 className="font-primary text-xl sm:text-2xl font-bold tracking-tight text-base-content">
            Governing Law &amp; Dispute Resolution
          </h2>
        </div>
        <p className="text-base-content/85 text-sm sm:text-base leading-relaxed">
          These Terms and any dispute arising from them shall be governed by and
          construed in accordance with generally accepted international
          principles of commercial law, without regard to conflicts of law
          principles. Prior to initiating any formal claim, you agree to contact
          us first and make a good-faith effort to resolve the matter
          informally.
        </p>
      </section>

      <div className="w-full h-px bg-base-content/10" />

      {/* 10. Modifications */}
      <section id="modifications" className="scroll-mt-28 space-y-4">
        <div className="flex items-center gap-3">
          <span className="al-tile inline-flex items-center justify-center w-8 h-8 rounded-xl font-mono font-bold text-xs tabular-nums shrink-0">
            10
          </span>
          <h2 className="font-primary text-xl sm:text-2xl font-bold tracking-tight text-base-content">
            Changes to These Terms
          </h2>
        </div>
        <p className="text-base-content/85 text-sm sm:text-base leading-relaxed">
          We may update these Terms periodically as {LANDING_DATA.appName}{" "}
          evolves or to meet legal obligations. Whenever changes are published,
          the Effective Date at the top of this page will be updated. Continued
          use of the Platform after updates take effect constitutes your
          acceptance of the revised Terms.
        </p>
      </section>

      <div className="w-full h-px bg-base-content/10" />

      {/* 11. Contact Info */}
      <section id="contact-terms" className="scroll-mt-28 space-y-4">
        <div className="flex items-center gap-3">
          <span className="al-tile inline-flex items-center justify-center w-8 h-8 rounded-xl font-mono font-bold text-xs tabular-nums shrink-0">
            11
          </span>
          <h2 className="font-primary text-xl sm:text-2xl font-bold tracking-tight text-base-content">
            Contact &amp; Legal Notices
          </h2>
        </div>
        <p className="text-base-content/85 text-sm sm:text-base leading-relaxed">
          For legal notices, billing questions, or service inquiries, contact
          our team directly:
        </p>
        <div className="al-neu-inset rounded-2xl p-4 sm:p-5 space-y-2 text-sm">
          <p>
            <strong>{LANDING_DATA.appName}</strong>
          </p>
          <p className="text-xs sm:text-sm text-base-content/80">
            Support &amp; Legal Notices:{" "}
            <a
              href={`mailto:${LANDING_DATA.supportEmail}`}
              className="text-primary hover:underline font-semibold"
            >
              {LANDING_DATA.supportEmail}
            </a>
          </p>
        </div>
      </section>

      {/* Cross-Link to Privacy Policy */}
      <div className="pt-6 border-t border-base-content/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-base-content/75">
        <span>Curious about how we protect and isolate your workspace data?</span>
        <TextLink
          to={AppRoutes.client.public.PRIVACY_POLICY}
          className="text-primary hover:underline font-semibold inline-flex items-center gap-1.5"
        >
          <span>Read the Privacy Policy →</span>
        </TextLink>
      </div>
    </LegalLayout>
  );
};

export default TermsPage;
