// src/modules/landing/pages/PrivacyPolicyPage.tsx

import React from "react";
import AppRoutes from "../../../AppRoutes";
import { TextLink } from "../../../design";
import { LegalLayout } from "../components/LegalLayout";
import { LANDING_DATA, PRIVACY_TOC } from "../constants";

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <LegalLayout
      title="Privacy Policy"
      subtitle={`How ${LANDING_DATA.appName} collects, isolates, encrypts, and safeguards your notes, meeting recordings, transcripts, and account data.`}
      lastUpdated="Effective Dec 9, 2026"
      tableOfContents={PRIVACY_TOC}
    >
      {/* 1. Overview & Scope */}
      <section id="overview" className="scroll-mt-28 space-y-4">
        <div className="flex items-center gap-3">
          <span className="al-tile inline-flex items-center justify-center w-8 h-8 rounded-xl font-mono font-bold text-xs tabular-nums shrink-0">
            01
          </span>
          <h2 className="font-primary text-xl sm:text-2xl font-bold tracking-tight text-base-content">
            Overview &amp; Scope
          </h2>
        </div>
        <p className="text-base-content/85 text-sm sm:text-base leading-relaxed">
          This Privacy Policy governs the collection, processing, and storage of
          personal data by <strong>{LANDING_DATA.appName}</strong> ("we", "us",
          or "our") when you access or interact with our web workspace
          (<code className="text-primary font-mono text-xs px-1.5 py-0.5 rounded-md bg-base-200/80">{LANDING_DATA.clientHost}</code>), API endpoints
          (<code className="text-primary font-mono text-xs px-1.5 py-0.5 rounded-md bg-base-200/80">{LANDING_DATA.apiHost}</code>), and mobile applications on iOS and Android.
        </p>
        <p className="text-base-content/85 text-sm sm:text-base leading-relaxed">
          We build with strict data minimization and workspace isolation:
          authentication boundaries, private object storage keys, and credit
          accounting are enforced at the platform level so your atoms, meeting
          audio, and transcripts remain under your control.
        </p>
      </section>

      <div className="w-full h-px bg-base-content/10" />

      {/* 2. Information We Collect */}
      <section id="collection" className="scroll-mt-28 space-y-4">
        <div className="flex items-center gap-3">
          <span className="al-tile inline-flex items-center justify-center w-8 h-8 rounded-xl font-mono font-bold text-xs tabular-nums shrink-0">
            02
          </span>
          <h2 className="font-primary text-xl sm:text-2xl font-bold tracking-tight text-base-content">
            Information We Collect
          </h2>
        </div>
        <p className="text-base-content/85 text-sm sm:text-base leading-relaxed">
          We limit data collection strictly to what is necessary to capture,
          transcribe, organize, and synchronize your workspace reliably:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          <div className="al-neu-inset rounded-2xl p-4 sm:p-5 space-y-2">
            <h3 className="font-primary font-bold text-primary text-sm">
              Identity &amp; Session Security
            </h3>
            <p className="text-xs sm:text-sm text-base-content/75 leading-relaxed">
              Email address, salted and hashed credentials, verification codes,
              and platform-scoped session tokens. If you sign in with Google
              OAuth, we receive your verified name, email address, and profile
              image URL.
            </p>
          </div>

          <div className="al-neu-inset rounded-2xl p-4 sm:p-5 space-y-2">
            <h3 className="font-primary font-bold text-primary text-sm">
              Atoms, Audio &amp; Transcripts
            </h3>
            <p className="text-xs sm:text-sm text-base-content/75 leading-relaxed">
              Notes, neuron categories, uploaded files, live meeting or lecture
              audio recordings, real-time transcripts, speaker diarization
              labels, and AI-generated summaries saved to your workspace.
            </p>
          </div>

          <div className="al-neu-inset rounded-2xl p-4 sm:p-5 space-y-2">
            <h3 className="font-primary font-bold text-primary text-sm">
              Credits &amp; Billing Metadata
            </h3>
            <p className="text-xs sm:text-sm text-base-content/75 leading-relaxed">
              Credit balances, usage ledger entries, subscription state, and
              coupon redemptions. Card numbers and banking credentials are
              handled directly by our PCI-DSS Level 1 payment partner, Stripe.
            </p>
          </div>

          <div className="al-neu-inset rounded-2xl p-4 sm:p-5 space-y-2">
            <h3 className="font-primary font-bold text-primary text-sm">
              Client Diagnostics &amp; Telemetry
            </h3>
            <p className="text-xs sm:text-sm text-base-content/75 leading-relaxed">
              App crash traces, platform/device metadata, app version numbers,
              and route triggers captured strictly for debugging and reliability
              monitoring.
            </p>
          </div>
        </div>
      </section>

      <div className="w-full h-px bg-base-content/10" />

      {/* 3. How We Use Your Data */}
      <section id="processing" className="scroll-mt-28 space-y-4">
        <div className="flex items-center gap-3">
          <span className="al-tile inline-flex items-center justify-center w-8 h-8 rounded-xl font-mono font-bold text-xs tabular-nums shrink-0">
            03
          </span>
          <h2 className="font-primary text-xl sm:text-2xl font-bold tracking-tight text-base-content">
            How We Use Your Data
          </h2>
        </div>
        <p className="text-base-content/85 text-sm sm:text-base leading-relaxed">
          Your information is processed exclusively for transparent, product-core
          purposes:
        </p>
        <ul className="space-y-2.5 text-sm sm:text-base text-base-content/80 list-disc list-inside pl-1">
          <li>
            <strong>Workspace Sync &amp; Delivery:</strong> Authenticating your
            devices, storing atoms and neurons, and pushing live WebSocket
            updates for recordings, transcripts, and AI responses.
          </li>
          <li>
            <strong>AI Transcription &amp; Summarization:</strong> Processing
            audio streams and uploaded files to generate transcripts, speaker
            labels, action items, translations, and Ask AI answers you request.
          </li>
          <li>
            <strong>Notifications &amp; Receipts:</strong> Sending push alerts,
            in-app notifications, email verification codes, password resets, and
            billing confirmations.
          </li>
          <li>
            <strong>Abuse Prevention:</strong> Enforcing single-device-per-platform
            session limits, rate limits, and unauthorized access checks.
          </li>
          <li>
            <strong>Zero Data Brokering:</strong> {LANDING_DATA.appName} never
            sells, rents, or trades your personal information, recordings, or
            notes to advertisers or data brokers.
          </li>
        </ul>
      </section>

      <div className="w-full h-px bg-base-content/10" />

      {/* 4. Storage, Security & Retention */}
      <section id="storage-security" className="scroll-mt-28 space-y-4">
        <div className="flex items-center gap-3">
          <span className="al-tile inline-flex items-center justify-center w-8 h-8 rounded-xl font-mono font-bold text-xs tabular-nums shrink-0">
            04
          </span>
          <h2 className="font-primary text-xl sm:text-2xl font-bold tracking-tight text-base-content">
            Storage, Security &amp; Retention
          </h2>
        </div>
        <p className="text-base-content/85 text-sm sm:text-base leading-relaxed">
          We apply defense-in-depth protections across transport, database, and
          media storage layers:
        </p>

        <div className="space-y-3 text-sm text-base-content/80">
          <div className="al-neu-inset rounded-2xl p-4 sm:p-5 space-y-1.5">
            <h3 className="font-primary font-bold text-base-content text-sm">
              Transport &amp; Database Encryption
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed text-base-content/75">
              All client, WebSocket, and API traffic is encrypted in transit via
              TLS 1.3. Workspace records are stored in firewalled PostgreSQL
              databases with strict per-user authorization scoping.
            </p>
          </div>

          <div className="al-neu-inset rounded-2xl p-4 sm:p-5 space-y-1.5">
            <h3 className="font-primary font-bold text-base-content text-sm">
              Self-Hosted Media Storage (Garage S3)
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed text-base-content/75">
              Audio recordings, uploaded documents, and media assets are stored
              in self-hosted S3-compatible Garage object storage using random
              storage keys and served via authenticated, time-limited signed
              URLs.
            </p>
          </div>

          <div className="al-neu-inset rounded-2xl p-4 sm:p-5 space-y-1.5">
            <h3 className="font-primary font-bold text-base-content text-sm">
              Recycle Bin &amp; Safe Soft Deletion
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed text-base-content/75">
              Deleted accounts, atoms, and media enter our protected Recycle Bin
              for a 30-day safety window to prevent accidental loss before being
              permanently purged from databases and object storage.
            </p>
          </div>
        </div>
      </section>

      <div className="w-full h-px bg-base-content/10" />

      {/* 5. Third-Party Sub-processors */}
      <section id="subprocessors" className="scroll-mt-28 space-y-4">
        <div className="flex items-center gap-3">
          <span className="al-tile inline-flex items-center justify-center w-8 h-8 rounded-xl font-mono font-bold text-xs tabular-nums shrink-0">
            05
          </span>
          <h2 className="font-primary text-xl sm:text-2xl font-bold tracking-tight text-base-content">
            Third-Party Sub-processors
          </h2>
        </div>
        <p className="text-base-content/85 text-sm sm:text-base leading-relaxed">
          We partner with vetted infrastructure providers strictly to power
          requested platform features:
        </p>

        <div className="al-neu-inset rounded-2xl p-2 sm:p-3 overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="border-b border-base-content/10 text-primary font-primary text-xs uppercase tracking-wider">
                <th className="py-3 px-3">Sub-processor</th>
                <th className="py-3 px-3">Purpose</th>
                <th className="py-3 px-3">Region</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-base-content/10 text-base-content/85">
              <tr>
                <td className="py-3 px-3 font-semibold text-base-content">
                  Google LLC (Gemini API &amp; Identity)
                </td>
                <td className="py-3 px-3">
                  Live transcription, speaker diarization, AI summaries/chat &amp;
                  optional OAuth 2.0 sign-in
                </td>
                <td className="py-3 px-3">Global</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-semibold text-base-content">
                  Stripe, Inc.
                </td>
                <td className="py-3 px-3">
                  Payment processing, subscriptions, credit packs &amp; PCI
                  compliance
                </td>
                <td className="py-3 px-3">United States</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-semibold text-base-content">
                  OneSignal, Inc.
                </td>
                <td className="py-3 px-3">
                  Push notifications &amp; transactional email delivery
                </td>
                <td className="py-3 px-3">United States</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-semibold text-base-content">
                  Cloudflare, Inc.
                </td>
                <td className="py-3 px-3">
                  DNS routing, DDoS mitigation &amp; TLS termination
                </td>
                <td className="py-3 px-3">Global</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="w-full h-px bg-base-content/10" />

      {/* 6. Cookies, Tokens & Local Storage */}
      <section id="cookies-storage" className="scroll-mt-28 space-y-4">
        <div className="flex items-center gap-3">
          <span className="al-tile inline-flex items-center justify-center w-8 h-8 rounded-xl font-mono font-bold text-xs tabular-nums shrink-0">
            06
          </span>
          <h2 className="font-primary text-xl sm:text-2xl font-bold tracking-tight text-base-content">
            Cookies, Tokens &amp; Local Storage
          </h2>
        </div>
        <p className="text-base-content/85 text-sm sm:text-base leading-relaxed">
          {LANDING_DATA.appName} uses client storage strictly for authentication,
          offline cache encryption, and UI preferences. We never use third-party
          advertising cookies or cross-site tracking pixels.
        </p>
        <ul className="space-y-2 text-xs sm:text-sm text-base-content/80 list-disc list-inside pl-1">
          <li>
            <strong>Session &amp; Auth Tokens:</strong> Encrypted JSON Web Tokens
            (JWT) stored locally to authenticate API and WebSocket requests.
          </li>
          <li>
            <strong>Offline &amp; UI Preferences:</strong> Encrypted local media
            caches on mobile, plus theme and language preferences.
          </li>
        </ul>
      </section>

      <div className="w-full h-px bg-base-content/10" />

      {/* 7. Your Rights & Choices (GDPR/CCPA) */}
      <section id="user-rights" className="scroll-mt-28 space-y-4">
        <div className="flex items-center gap-3">
          <span className="al-tile inline-flex items-center justify-center w-8 h-8 rounded-xl font-mono font-bold text-xs tabular-nums shrink-0">
            07
          </span>
          <h2 className="font-primary text-xl sm:text-2xl font-bold tracking-tight text-base-content">
            Your Rights &amp; Choices (GDPR &amp; CCPA)
          </h2>
        </div>
        <p className="text-base-content/85 text-sm sm:text-base leading-relaxed">
          Regardless of your location, {LANDING_DATA.appName} provides clear
          controls over your personal workspace data:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs sm:text-sm">
          <div className="al-neu-inset rounded-2xl p-4 space-y-1">
            <strong className="text-base-content block">
              Right to Access &amp; Portability
            </strong>
            <p className="text-base-content/75 leading-relaxed">
              Request an export of your profile data, atoms, transcripts, and
              transaction records.
            </p>
          </div>
          <div className="al-neu-inset rounded-2xl p-4 space-y-1">
            <strong className="text-base-content block">
              Right to Rectification
            </strong>
            <p className="text-base-content/75 leading-relaxed">
              Update or edit your account profile, atoms, speaker labels, and
              neurons directly in-app.
            </p>
          </div>
          <div className="al-neu-inset rounded-2xl p-4 space-y-1">
            <strong className="text-base-content block">
              Right to Erasure ("Right to be Forgotten")
            </strong>
            <p className="text-base-content/75 leading-relaxed">
              Delete individual atoms, revoke shared links, or delete your
              entire account from Settings.
            </p>
          </div>
          <div className="al-neu-inset rounded-2xl p-4 space-y-1">
            <strong className="text-base-content block">
              Right to Withdraw Consent
            </strong>
            <p className="text-base-content/75 leading-relaxed">
              Disable push notifications or cancel active subscriptions at any
              time with immediate effect.
            </p>
          </div>
        </div>
      </section>

      <div className="w-full h-px bg-base-content/10" />

      {/* 8. AI Workflows & Workspace Isolation */}
      <section id="ai-processing" className="scroll-mt-28 space-y-4">
        <div className="flex items-center gap-3">
          <span className="al-tile inline-flex items-center justify-center w-8 h-8 rounded-xl font-mono font-bold text-xs tabular-nums shrink-0">
            08
          </span>
          <h2 className="font-primary text-xl sm:text-2xl font-bold tracking-tight text-base-content">
            AI Workflows &amp; Workspace Isolation
          </h2>
        </div>
        <p className="text-base-content/85 text-sm sm:text-base leading-relaxed">
          Audio chunks, transcripts, uploaded documents, and Ask AI prompts are
          transmitted over encrypted TLS strictly to fulfill features you
          actively trigger (live transcription, speaker diarization,
          summarization, translation, and chat). All atoms and chat threads are
          scoped per user workspace and are{" "}
          <strong>never used by {LANDING_DATA.appName} to train public AI models</strong>
          . Revoking a Shared Atom token immediately disables external preview
          access.
        </p>
      </section>

      <div className="w-full h-px bg-base-content/10" />

      {/* 9. Children's Privacy */}
      <section id="children-privacy" className="scroll-mt-28 space-y-4">
        <div className="flex items-center gap-3">
          <span className="al-tile inline-flex items-center justify-center w-8 h-8 rounded-xl font-mono font-bold text-xs tabular-nums shrink-0">
            09
          </span>
          <h2 className="font-primary text-xl sm:text-2xl font-bold tracking-tight text-base-content">
            Children&apos;s Privacy
          </h2>
        </div>
        <p className="text-base-content/85 text-sm sm:text-base leading-relaxed">
          {LANDING_DATA.appName} is intended for individuals who are at least 16
          years old (or the minimum legal age in their jurisdiction). We do not
          knowingly collect personal information from children. If you believe
          a child has provided personal data, please notify us for prompt
          removal.
        </p>
      </section>

      <div className="w-full h-px bg-base-content/10" />

      {/* 10. Policy Updates */}
      <section id="policy-updates" className="scroll-mt-28 space-y-4">
        <div className="flex items-center gap-3">
          <span className="al-tile inline-flex items-center justify-center w-8 h-8 rounded-xl font-mono font-bold text-xs tabular-nums shrink-0">
            10
          </span>
          <h2 className="font-primary text-xl sm:text-2xl font-bold tracking-tight text-base-content">
            Changes to this Policy
          </h2>
        </div>
        <p className="text-base-content/85 text-sm sm:text-base leading-relaxed">
          We may update this Privacy Policy periodically to reflect product
          improvements, new sub-processors, or regulatory updates. When
          updated, we revise the Effective Date at the top and notify registered
          users for material changes via in-app alert or email.
        </p>
      </section>

      <div className="w-full h-px bg-base-content/10" />

      {/* 11. Contact Info */}
      <section id="contact-info" className="scroll-mt-28 space-y-4">
        <div className="flex items-center gap-3">
          <span className="al-tile inline-flex items-center justify-center w-8 h-8 rounded-xl font-mono font-bold text-xs tabular-nums shrink-0">
            11
          </span>
          <h2 className="font-primary text-xl sm:text-2xl font-bold tracking-tight text-base-content">
            Contact &amp; Legal Inquiries
          </h2>
        </div>
        <p className="text-base-content/85 text-sm sm:text-base leading-relaxed">
          For privacy requests, data exports, or legal inquiries, please contact
          our team:
        </p>
        <div className="al-neu-inset rounded-2xl p-4 sm:p-5 space-y-2 text-sm">
          <p>
            <strong>{LANDING_DATA.appName}</strong>
          </p>
          <p className="text-xs sm:text-sm text-base-content/80">
            Privacy, Support &amp; Legal Email:{" "}
            <a
              href={`mailto:${LANDING_DATA.supportEmail}`}
              className="text-primary hover:underline font-semibold"
            >
              {LANDING_DATA.supportEmail}
            </a>
          </p>
        </div>
      </section>

      {/* Cross-Link to Terms */}
      <div className="pt-6 border-t border-base-content/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-base-content/75">
        <span>Looking for our usage terms, recording consent rules, and billing?</span>
        <TextLink
          to={AppRoutes.client.public.TERMS_AND_CONDITIONS}
          className="text-primary hover:underline font-semibold inline-flex items-center gap-1.5"
        >
          <span>Read the Terms &amp; Conditions →</span>
        </TextLink>
      </div>
    </LegalLayout>
  );
};

export default PrivacyPolicyPage;
