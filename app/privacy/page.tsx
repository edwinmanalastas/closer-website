import LegalLayout from "@/components/LegalLayout";

export const metadata = {
  title: "Privacy Policy — Closer",
  description: "Learn how Closer collects, uses, and protects your personal information.",
};

export default function PrivacyPolicy() {
  return (
    <LegalLayout title="Privacy Policy" lastUpdated="December 2026">
      <section>
        <h2 className="text-xl font-semibold text-foreground mb-4">
          1. Introduction
        </h2>
        <p className="mb-3">
          Closer Labs Inc. (&ldquo;Closer,&rdquo; &ldquo;we,&rdquo;
          &ldquo;us,&rdquo; or &ldquo;our&rdquo;), a Canadian federal
          corporation (CBCA) with its registered office in Alberta, Canada,
          operates the Closer mobile application and the website located at{" "}
          <a
            href="https://closerapp.app"
            className="text-primary hover:underline"
          >
            closerapp.app
          </a>{" "}
          (collectively, the &ldquo;Service&rdquo;). This Privacy Policy
          explains how we collect, use, share, and protect your personal
          information when you use our Service.
        </p>
        <p className="mb-3">
          By creating an account or using the Service, you agree to the
          collection and use of information in accordance with this Privacy
          Policy. If you do not agree with any part of this policy, please do
          not use the Service.
        </p>
        <p>
          This Privacy Policy applies to all users of the Closer mobile
          application on iOS and Android, as well as visitors to our website.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-foreground mb-4">
          2. Information We Collect
        </h2>

        <h3 className="font-medium text-foreground mt-6 mb-3">
          2.1 Profile Information
        </h3>
        <p className="mb-3">
          When you create an account, we collect information you provide
          directly:
        </p>
        <ul className="list-disc list-inside space-y-1.5">
          <li>
            First name (kept private until you confirm it in person with another
            user)
          </li>
          <li>Username (your public @handle)</li>
          <li>Date of birth</li>
          <li>Gender and gender preferences</li>
          <li>University (optional)</li>
          <li>
            &ldquo;Looking for&rdquo; tags (e.g., make new friends, networking,
            study buddy)
          </li>
          <li>Interests (selected from predefined categories)</li>
          <li>Profile photo and gallery photos (up to 2 additional)</li>
          <li>Status text (optional short description)</li>
          <li>Custom map emoji</li>
          <li>Phone number (used for authentication)</li>
        </ul>

        <h3 className="font-medium text-foreground mt-6 mb-3">
          2.2 Account Metadata
        </h3>
        <p className="mb-3">
          We automatically collect certain information related to your account:
        </p>
        <ul className="list-disc list-inside space-y-1.5">
          <li>Account creation date and last login timestamp</li>
          <li>Active session ID (for multi-device detection)</li>
          <li>Push notification token</li>
          <li>Onboarding progress</li>
          <li>House rules acceptance timestamp</li>
          <li>Permission statuses (notification, location)</li>
        </ul>

        <h3 className="font-medium text-foreground mt-6 mb-3">
          2.3 Location Data
        </h3>
        <p className="mb-3">
          We collect and share your real-time location{" "}
          <strong className="text-foreground">
            only while you are actively in a live session
          </strong>
          . This includes latitude, longitude, GPS accuracy, and geohash. Your
          location is updated approximately every 10 seconds while live.
        </p>
        <p className="mb-3">
          When you end your live session or go offline, your location data is
          automatically deleted from our real-time database.
        </p>
        <p className="mb-3">
          The app does{" "}
          <strong className="text-foreground">not</strong> track your location in
          the background. Location is only used while the app is open. When you
          end your live session, nearby users can no longer see your location.
        </p>
        <p className="mb-3">
          <strong className="text-foreground">During active pairing:</strong>{" "}
          When you are paired with another user, both users can see each
          other&apos;s real-time location on the map to facilitate meeting up in
          person. This location sharing ends when the pairing ends (either by
          completion, cancellation, or timeout).
        </p>
        <p>
          <strong className="text-foreground">Last known location:</strong>{" "}
          When you open the app or go live, we save your location as your
          &ldquo;last known location.&rdquo; We use it to tell you when someone
          goes live within 1km of where you last were, for up to 24 hours, and
          to choose your city for the list of people in your city. We keep only
          the most recent one, until it is replaced or you delete your account.
          It is not shown to other users in the app. Proximity notifications are
          capped at 3 every 3 hours, and this counter resets when you open the
          app.
        </p>

        <h3 className="font-medium text-foreground mt-6 mb-3">
          2.4 Chat &amp; Messaging Data
        </h3>
        <p className="mb-3">
          When you use our messaging features, we collect:
        </p>
        <ul className="list-disc list-inside space-y-1.5">
          <li>Message text content</li>
          <li>Sender ID and timestamp</li>
          <li>Message reactions</li>
          <li>Conversation participation records</li>
          <li>Unread message counts</li>
          <li>Muted friends list</li>
        </ul>

        <h3 className="font-medium text-foreground mt-6 mb-3">
          2.5 Analytics &amp; Telemetry
        </h3>
        <p className="mb-3">
          We collect anonymous usage data through Firebase Analytics, including
          event names and timestamps (e.g., &ldquo;live_start,&rdquo;
          &ldquo;message_sent&rdquo;), platform information, permission states,
          and error codes.
        </p>
        <p>
          <strong className="text-foreground">
            No personally identifiable information is included in telemetry
          </strong>{" "}
          — no email addresses, phone numbers, exact GPS coordinates, or raw
          user input. Only hashed user IDs are used for analytics purposes.
        </p>

        <h3 className="font-medium text-foreground mt-6 mb-3">
          2.6 Website
        </h3>
        <p>
          Our website at closerapp.app does not use cookies, tracking pixels,
          or third-party analytics. It is a static informational site with no
          user tracking. Firebase Analytics is used only within the mobile
          application.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-foreground mb-4">
          3. How We Use Your Information
        </h2>
        <p className="mb-3">
          We use the information we collect for the following purposes:
        </p>
        <ul className="list-disc list-inside space-y-1.5">
          <li>
            <strong className="text-foreground">
              Provide and operate the Service
            </strong>{" "}
            — create and maintain your account, display your profile to other
            users, and enable core app features (basis: contractual necessity)
          </li>
          <li>
            <strong className="text-foreground">Enable live sessions</strong> —
            show your location on the map to nearby users when you choose to go
            live, and facilitate in-person meetups through our pairing system
            (basis: your consent)
          </li>
          <li>
            <strong className="text-foreground">Send notifications</strong> —
            deliver push notifications for messages, proximity alerts when
            someone nearby goes live, pairing updates, and reminders for
            scheduled community events such as Closer Thursdays (basis: your
            consent).
            All notifications are functional and service-related. We do not
            send marketing or promotional messages. If we introduce commercial
            messages in the future, we will obtain your express consent in
            compliance with Canada&apos;s Anti-Spam Legislation (CASL).
          </li>
          <li>
            <strong className="text-foreground">
              Facilitate messaging
            </strong>{" "}
            — enable 1:1 messaging between users who have met in person and
            added each other as friends (basis: contractual necessity)
          </li>
          <li>
            <strong className="text-foreground">
              Improve and optimize the Service
            </strong>{" "}
            — analyze anonymous usage patterns to identify issues, improve
            features, and enhance the user experience (basis: legitimate
            interest)
          </li>
          <li>
            <strong className="text-foreground">Safety and moderation</strong> —
            investigate reports, enforce our Community Guidelines and Terms
            and Conditions, and protect users from harmful behavior (basis:
            legitimate interest)
          </li>
          <li>
            <strong className="text-foreground">
              Authenticate your identity
            </strong>{" "}
            — verify your phone number to prevent fake accounts and enable
            secure sign-in (basis: contractual necessity)
          </li>
          <li>
            <strong className="text-foreground">Comply with legal obligations</strong>{" "}
            — respond to lawful requests from authorities where required by
            applicable law (basis: legal obligation)
          </li>
        </ul>

        <h3 className="font-medium text-foreground mt-6 mb-3">
          Automated Decision-Making
        </h3>
        <p>
          Closer uses proximity and mutual gender preferences to determine
          which users are visible to each other on the map and in the list of
          people in your city. This matching is based on simple filters you
          control through your profile settings. The city list may also favour
          complete or recently active profiles, and profiles with clear photos
          that we pick with the help of AI tools and review ourselves.
          We do not use profiling, AI-based scoring, or automated
          decision-making that produces legal or similarly significant effects
          on users.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-foreground mb-4">
          4. How We Share Your Information
        </h2>
        <p className="mb-3">
          <strong className="text-foreground">
            We do not sell, rent, or trade your personal information.
          </strong>{" "}
          We share your data only in the following limited circumstances:
        </p>
        <ul className="list-disc list-inside space-y-1.5">
          <li>
            <strong className="text-foreground">
              With other Closer users
            </strong>{" "}
            — when you go live, nearby users can see your username, photos, and
            approximate location on the map. Your first name is only revealed
            when you introduce yourself in person.
          </li>
          <li>
            <strong className="text-foreground">
              With people in your city
            </strong>{" "}
            — even when you are not live, your profile (username, photos,
            status, university, interests, and what you&apos;re looking for)
            may appear in a list of people on Closer in your city. It never
            shows your first name, age, or exact location. We choose your city
            from your last known location or your university. You can turn this off
            anytime in Settings.
          </li>
          <li>
            <strong className="text-foreground">
              With service providers
            </strong>{" "}
            — we use Firebase (operated by Google) as our infrastructure
            provider to host data, send notifications, and process backend
            logic. See Section 5 for a complete list.
          </li>
          <li>
            <strong className="text-foreground">For legal compliance</strong> —
            we may disclose your information if required to do so by law or in
            response to valid legal requests by public authorities (e.g., a
            court order or government agency).
          </li>
          <li>
            <strong className="text-foreground">To protect safety</strong> — we
            may share information if we believe in good faith that disclosure is
            necessary to protect the safety of our users, investigate fraud, or
            respond to a safety emergency.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-foreground mb-4">
          5. Third-Party Services
        </h2>
        <p className="mb-4">
          We use the following third-party services to operate the Service. These
          providers process data on our behalf and are subject to their own
          privacy policies:
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="pb-3 pr-4 text-foreground font-medium">
                  Service
                </th>
                <th className="pb-3 pr-4 text-foreground font-medium">
                  Purpose
                </th>
                <th className="pb-3 text-foreground font-medium">
                  Data Shared
                </th>
              </tr>
            </thead>
            <tbody className="space-y-2">
              <tr className="border-b border-border/50">
                <td className="py-3 pr-4">Firebase Authentication</td>
                <td className="py-3 pr-4">Phone number sign-in</td>
                <td className="py-3">Phone number</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 pr-4">Firebase Firestore</td>
                <td className="py-3 pr-4">User profiles, reports</td>
                <td className="py-3">Profile data</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 pr-4">Firebase Realtime Database</td>
                <td className="py-3 pr-4">Location, messages, presence</td>
                <td className="py-3">Location while live, messages</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 pr-4">Firebase Storage</td>
                <td className="py-3 pr-4">Photo hosting</td>
                <td className="py-3">Profile and gallery photos</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 pr-4">Firebase Cloud Functions</td>
                <td className="py-3 pr-4">Backend logic, notifications</td>
                <td className="py-3">Processed server-side</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 pr-4">Firebase Cloud Messaging</td>
                <td className="py-3 pr-4">Push notifications</td>
                <td className="py-3">Device token</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 pr-4">Firebase Analytics</td>
                <td className="py-3 pr-4">Usage analytics</td>
                <td className="py-3">Non-PII event data</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 pr-4">Expo Location API</td>
                <td className="py-3 pr-4">GPS tracking</td>
                <td className="py-3">Location coordinates</td>
              </tr>
              <tr>
                <td className="py-3 pr-4">Sentry</td>
                <td className="py-3 pr-4">Crash reporting, error tracking</td>
                <td className="py-3">Error data, device info (no PII)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4">
          All Firebase services are operated by Google and are subject to{" "}
          <a
            href="https://firebase.google.com/support/privacy"
            className="text-primary hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google&apos;s Privacy Policy
          </a>
          . Sentry&apos;s data practices are governed by{" "}
          <a
            href="https://sentry.io/privacy/"
            className="text-primary hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Sentry&apos;s Privacy Policy
          </a>
          . Expo&apos;s data practices are governed by{" "}
          <a
            href="https://expo.dev/privacy"
            className="text-primary hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Expo&apos;s Privacy Policy
          </a>
          . We do not use any advertising networks, social media tracking
          pixels, or other third-party analytics beyond Firebase Analytics.
        </p>
        <p className="mt-3">
          Your data is stored on Firebase servers operated by Google, which may
          be located in the United States or other countries outside of Canada.
          Google provides contractual data protection commitments for data
          processed through Firebase. By using the Service, you consent to the
          transfer and storage of your data in these locations. Please be aware
          that data stored outside of Canada may be accessible to foreign
          governments, courts, or law enforcement under the laws of those
          jurisdictions.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-foreground mb-4">
          6. Permissions We Request
        </h2>

        <h3 className="font-medium text-foreground mt-4 mb-3">iOS</h3>
        <ul className="list-disc list-inside space-y-1.5">
          <li>
            <strong className="text-foreground">Location (foreground)</strong> —
            for map and live session positioning
          </li>
          <li>
            <strong className="text-foreground">Camera</strong> — for taking
            profile photos
          </li>
          <li>
            <strong className="text-foreground">Photo Library</strong> — for
            uploading profile and gallery photos
          </li>
          <li>
            <strong className="text-foreground">Push Notifications</strong> —
            for messages, proximity alerts, pairing updates, and scheduled
            event reminders
          </li>
        </ul>

        <h3 className="font-medium text-foreground mt-6 mb-3">Android</h3>
        <ul className="list-disc list-inside space-y-1.5">
          <li>
            <strong className="text-foreground">
              Location (fine)
            </strong>{" "}
            — for map and live session positioning
          </li>
          <li>
            <strong className="text-foreground">Camera</strong> — same as iOS
          </li>
          <li>
            <strong className="text-foreground">Media Library</strong> — for
            gallery access
          </li>
          <li>
            <strong className="text-foreground">Notifications</strong> — runtime
            permission for push notifications
          </li>
        </ul>

        <p className="mt-4">
          All permissions are requested at the point of use with a clear
          explanation of why the permission is needed. You can revoke any
          permission at any time through your device settings, though this may
          limit certain features of the Service.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-foreground mb-4">
          7. Data Retention
        </h2>
        <p className="mb-3">
          We retain your information only for as long as necessary to provide
          the Service and fulfill the purposes described in this policy:
        </p>
        <ul className="list-disc list-inside space-y-1.5">
          <li>
            <strong className="text-foreground">Live location:</strong>{" "}
            Automatically deleted when you go offline (5-second grace period for
            reconnection)
          </li>
          <li>
            <strong className="text-foreground">Last known location:</strong>{" "}
            Stored until replaced by a newer one or until you delete your
            account. Locations older than 24 hours are not used for proximity
            notifications, but may still be used to choose your city
          </li>
          <li>
            <strong className="text-foreground">Messages:</strong> Stored while
            friendship exists, archived when a friendship ends
          </li>
          <li>
            <strong className="text-foreground">Profile photos:</strong> Deleted
            when you remove them or delete your account
          </li>
          <li>
            <strong className="text-foreground">Push tokens:</strong> Removed on
            logout
          </li>
          <li>
            <strong className="text-foreground">Profile data:</strong> Retained
            until you delete your account
          </li>
          <li>
            <strong className="text-foreground">Analytics data:</strong>{" "}
            Retained per Firebase Analytics default retention policies (up to 14
            months)
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-foreground mb-4">
          8. Account Deletion
        </h2>
        <p className="mb-3">
          You can delete your account at any time through Settings in the app.
          When you delete your account, we perform the following steps:
        </p>
        <ol className="list-decimal list-inside space-y-1.5">
          <li>Delete all photos from cloud storage</li>
          <li>Remove your push notification token</li>
          <li>Clear your presence and location data</li>
          <li>Archive conversations and delete friendship records</li>
          <li>Delete your user profile from the database</li>
          <li>Clear all local storage on your device</li>
          <li>Sign you out of the Service</li>
        </ol>
        <p className="mt-3">
          Account deletion is permanent and cannot be undone. We aim to complete
          all data deletion within 30 days of your request, though most data is
          deleted immediately.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-foreground mb-4">
          9. Your Privacy Rights
        </h2>
        <p className="mb-3">
          Depending on your jurisdiction, you may have the following rights
          regarding your personal information:
        </p>
        <ul className="list-disc list-inside space-y-1.5">
          <li>
            <strong className="text-foreground">Access</strong> — request a copy
            of the personal data we hold about you
          </li>
          <li>
            <strong className="text-foreground">Correction</strong> — request
            that we correct inaccurate or incomplete personal data (you can also
            update most information directly in the app)
          </li>
          <li>
            <strong className="text-foreground">Deletion</strong> — request
            deletion of your personal data (available directly through the app
            via Settings, or by contacting us)
          </li>
          <li>
            <strong className="text-foreground">Data Portability</strong> —
            request a copy of your data in a structured, machine-readable format
          </li>
          <li>
            <strong className="text-foreground">
              Opt-out of notifications
            </strong>{" "}
            — you can disable proximity notifications and other notification
            types through the app&apos;s settings or your device settings
          </li>
          <li>
            <strong className="text-foreground">Withdraw consent</strong> — you
            can revoke device permissions (location, camera, photos,
            notifications) at any time through your device settings
          </li>
        </ul>
        <p className="mt-3">
          To exercise any of these rights, please contact us at{" "}
          <a
            href="mailto:support@closerapp.app"
            className="text-primary hover:underline"
          >
            support@closerapp.app
          </a>
          . We will respond to your request within 30 days.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-foreground mb-4">
          10. Children&apos;s Privacy
        </h2>
        <p className="mb-3">
          The Service is intended for users who are 18 years of age or older. We
          do not knowingly collect personal information from anyone under the
          age of 18. During account creation, users are required to provide
          their date of birth, and accounts are restricted to individuals who
          are at least 18 years old.
        </p>
        <p>
          If we learn that we have collected personal information from a user
          under 18, we will take steps to delete that information as promptly as
          possible. If you believe that a user under 18 has provided us with
          personal information, please contact us at{" "}
          <a
            href="mailto:support@closerapp.app"
            className="text-primary hover:underline"
          >
            support@closerapp.app
          </a>
          .
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-foreground mb-4">
          11. Security Measures
        </h2>
        <p className="mb-3">
          We implement appropriate technical and organizational measures to
          protect your personal information:
        </p>
        <ul className="list-disc list-inside space-y-1.5">
          <li>
            <strong className="text-foreground">
              Multi-device detection:
            </strong>{" "}
            A unique session ID is generated on login. Signing in on a new
            device automatically logs out the previous device, preventing
            unauthorized concurrent access.
          </li>
          <li>
            <strong className="text-foreground">
              GPS accuracy filtering:
            </strong>{" "}
            We reject location data with accuracy greater than 500 meters to
            prevent location spoofing.
          </li>
          <li>
            <strong className="text-foreground">Rate limiting &amp; abuse prevention:</strong>{" "}
            Server-side rate limits prevent spam and abuse in messaging.
            Photo uploads are limited to 5MB per file and restricted to
            image formats only. Additional cooldowns are applied to
            reactions and profile updates to prevent automated abuse.
          </li>
          <li>
            <strong className="text-foreground">
              Automated content screening:
            </strong>{" "}
            Profile content such as status text is automatically screened
            for prohibited content including slurs and
            identity-revealing information (e.g., your first name) to
            protect your anonymity from nearby strangers.
          </li>
          <li>
            <strong className="text-foreground">
              Database security rules:
            </strong>{" "}
            Users can only read and write their own data. Conversations and
            messages are restricted to participants only.
          </li>
          <li>
            <strong className="text-foreground">
              Encrypted transmission:
            </strong>{" "}
            All data transmitted between the app and our servers is encrypted
            using TLS/SSL.
          </li>
        </ul>
        <p className="mt-3">
          While we take reasonable precautions to protect your information, no
          method of electronic transmission or storage is 100% secure. We
          cannot guarantee absolute security of your data.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-foreground mb-4">
          12. Data Breach Notification
        </h2>
        <p className="mb-3">
          In the event of a data breach that poses a real risk of significant
          harm to you, we will:
        </p>
        <ul className="list-disc list-inside space-y-1.5">
          <li>
            Notify affected users as soon as feasible, describing the nature
            of the breach, the types of personal information involved, and
            the steps we have taken to address it
          </li>
          <li>
            Report the breach to the{" "}
            <a
              href="https://www.priv.gc.ca"
              className="text-primary hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Office of the Privacy Commissioner of Canada
            </a>{" "}
            as required under PIPEDA
          </li>
          <li>
            Provide recommendations for steps you can take to protect yourself
          </li>
        </ul>
        <p className="mt-3">
          We maintain records of all data breaches, regardless of whether they
          meet the threshold for notification, as required by Canadian privacy
          law.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-foreground mb-4">
          13. Changes to This Privacy Policy
        </h2>
        <p className="mb-3">
          We may update this Privacy Policy from time to time to reflect changes
          in our practices, technology, legal requirements, or other factors. We
          will notify you of any material changes by:
        </p>
        <ul className="list-disc list-inside space-y-1.5">
          <li>Posting the updated policy on this page with a new &ldquo;Last updated&rdquo; date</li>
          <li>Sending a notification through the app for significant changes</li>
        </ul>
        <p className="mt-3">
          We encourage you to review this Privacy Policy periodically. Your
          continued use of the Service after any changes constitutes your
          acceptance of the updated policy.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-foreground mb-4">
          14. Canadian Privacy Law
        </h2>
        <p className="mb-3">
          We comply with Canada&apos;s Personal Information Protection and
          Electronic Documents Act (PIPEDA) and applicable provincial privacy
          legislation, including Alberta&apos;s Personal Information Protection
          Act (PIPA). Where provincial privacy laws apply, we comply with the
          requirements of those laws in addition to PIPEDA.
        </p>
        <p className="mb-3">
          Under these laws, you have the right to access, correct, or delete
          your personal information at any time. We obtain meaningful consent
          before collecting, using, or disclosing your personal information,
          and we collect only the information necessary to provide the Service.
        </p>
        <p>
          To exercise your privacy rights or file a complaint, contact us at{" "}
          <a
            href="mailto:support@closerapp.app"
            className="text-primary hover:underline"
          >
            support@closerapp.app
          </a>
          . You may also contact the{" "}
          <a
            href="https://www.priv.gc.ca"
            className="text-primary hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Office of the Privacy Commissioner of Canada
          </a>{" "}
          or your provincial privacy commissioner if you believe your privacy
          rights have not been respected.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-foreground mb-4">
          15. Contact Us
        </h2>
        <p className="mb-3">
          If you have any questions, concerns, or requests regarding this
          Privacy Policy or our data practices, please contact our Privacy
          Officer at:
        </p>
        <p className="mb-3">
          <a
            href="mailto:support@closerapp.app"
            className="text-primary hover:underline"
          >
            support@closerapp.app
          </a>
        </p>
        <p>
          Our Privacy Officer is responsible for overseeing compliance with
          this Privacy Policy and applicable privacy legislation. We will
          acknowledge receipt of your inquiry and respond within 30 days.
        </p>
      </section>
    </LegalLayout>
  );
}
