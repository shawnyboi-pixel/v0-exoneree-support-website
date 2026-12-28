import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Privacy Policy | The Ide Project',
  description:
    'How The Ide Project Inc. collects, uses, and protects personal information on our website and mobile app.',
}

const EFFECTIVE_DATE = 'December 27, 2026'
const CONTACT_EMAIL = 'info@ideproject.org'

function Section({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="mb-12">
      <h2 className="mb-4 text-2xl font-bold text-foreground">{title}</h2>
      <div className="space-y-4 text-base leading-relaxed text-foreground/80">
        {children}
      </div>
    </section>
  )
}

function BulletList({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="list-disc space-y-2 pl-6">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  )
}

function EmailLink() {
  return (
    <a
      href={`mailto:${CONTACT_EMAIL}`}
      className="text-accent underline underline-offset-4 hover:text-accent/80"
    >
      {CONTACT_EMAIL}
    </a>
  )
}

export default function PrivacyPolicyPage() {
  return (
    <article className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <header className="mb-12">
          <h1 className="mb-4 font-serif text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            <span className="text-balance">Privacy Policy for Ide Project</span>
          </h1>
          <p className="text-sm text-foreground/60">Effective Date: {EFFECTIVE_DATE}</p>
          <p className="mt-6 text-base leading-relaxed text-foreground/80">
            The Ide Project Inc. (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;), a youth-led
            501(c)(3) nonprofit, operates the Ide Project website and mobile application
            (together, the &quot;Services&quot;). This Privacy Policy explains what information we
            collect, how we use it, whether it is linked to your identity or used for tracking, and
            how you can manage your data. Many of the people we serve have good reason to be
            careful with personal information, so we collect only what we need.
          </p>
        </header>

        <Section title="1. Information We Collect">
          <p>
            Depending on how you use the Services, we collect the following categories of data:
          </p>
          <BulletList
            items={[
              <span key="contact">
                <strong className="text-foreground">Contact Info:</strong> your name, email
                address, phone number, physical address, and other contact information you give
                us, including through our contact form.
              </span>,
              <span key="content">
                <strong className="text-foreground">User Content:</strong> emails or text messages
                sent or submitted through the Services (such as member messages, questions,
                answers, and comments), and photos or videos you upload or share, including your
                profile photo. Profile details you add, such as a bio and location, are also
                User Content.
              </span>,
              <span key="ids">
                <strong className="text-foreground">Identifiers:</strong> your user ID and device
                ID, and cookies that recognize a returning visitor (see Cookies below).
              </span>,
              <span key="usage">
                <strong className="text-foreground">Usage Data:</strong> product interaction data,
                such as app launches, taps, pages and guides viewed or saved, and features used.
              </span>,
              <span key="diag">
                <strong className="text-foreground">Diagnostics:</strong> crash data, performance
                data, and other diagnostic data. This also includes basic session information such
                as IP address and browser or device type.
              </span>,
            ]}
          />
          <p>
            We do not ask for, and you should never send us, sensitive information such as your
            Social Security number, case file details, or financial account numbers.
          </p>
        </Section>

        <Section title="2. How We Use Information">
          <BulletList
            items={[
              <span key="func">
                <strong className="text-foreground">App Functionality:</strong> to operate the
                Services, create and manage accounts, display user content, respond to inquiries,
                and support core features such as guides, saved resources, and messaging. We also
                use information to keep the Services secure and prevent abuse.
              </span>,
              <span key="analytics">
                <strong className="text-foreground">Analytics:</strong> to understand how the
                Services are used, monitor performance, diagnose crashes, and improve reliability.
              </span>,
              <span key="personal">
                <strong className="text-foreground">Product Personalization:</strong> to tailor
                content, features, and the overall experience within the Services.
              </span>,
            ]}
          />
          <p>We also use information as needed to meet legal obligations.</p>
        </Section>

        <Section title="3. Data Linked to You and Data Not Linked to You">
          <BulletList
            items={[
              <span key="linked">
                <strong className="text-foreground">Linked to your identity:</strong> Contact Info,
                User Content, Identifiers, and Usage Data.
              </span>,
              <span key="notlinked">
                <strong className="text-foreground">Not linked to your identity:</strong>{' '}
                Diagnostics (crash data, performance data, and other diagnostic data) are
                collected without being linked to your identity.
              </span>,
            ]}
          />
          <p>
            Other members can see your name and profile photo in messages and Q&amp;A you take
            part in. Your fuller profile is visible to others only if you leave profile visibility
            turned on in your account settings. Messages are not end-to-end encrypted, so please do
            not share anything through the Services that you would not want the recipient to have.
          </p>
        </Section>

        <Section title="4. Tracking">
          <p>
            We do not track you across apps or websites owned by other companies. We do not use
            your information for advertising, and we do not share it with data brokers or
            advertisers.
          </p>
        </Section>

        <Section title="5. Third-Party Services and Data Sharing">
          <p>
            We do not sell your personal information. We may share information with trusted
            third-party service providers that help us operate the Services. These include Vercel
            (hosting, analytics, and file storage), Neon (database storage), and Resend (email
            delivery). They process information only on our behalf.
          </p>
          <p>
            We may also share information as required by law, subpoena, or court order, or to
            protect the safety and rights of our users or the public. A small number of authorized
            Ide Project staff and volunteers can access information as needed to run and support
            the Services.
          </p>
        </Section>

        <Section title="6. Cookies">
          <p>The website uses two first-party cookies, each lasting up to one year:</p>
          <BulletList
            items={[
              <span key="id">
                <code className="rounded bg-muted px-1.5 py-0.5 text-sm">ide_user_id</code> is a
                randomly generated identifier that lets us recognize a returning visitor.
              </span>,
              <span key="pref">
                <code className="rounded bg-muted px-1.5 py-0.5 text-sm">
                  ide_user_preference
                </code>{' '}
                remembers the option you chose on the welcome screen.
              </span>,
              'If you sign in, we also use a session cookie that keeps you signed in.',
            ]}
          />
          <p>
            You can clear these cookies at any time in your browser settings or by using the reset
            option in the site header.
          </p>
        </Section>

        <Section title="7. Data Retention and Deletion">
          <p>
            We keep your personal information only for as long as necessary to provide the Services
            and fulfill the purposes described in this policy.
          </p>
          <p>
            <strong className="text-foreground">Delete your account yourself.</strong> Sign in, go
            to <em>My Account</em>, then <em>Settings</em>, and choose <em>Delete my account</em>.
            Deleting your account permanently removes your profile, photo, saved items, activity,
            questions, comments, and messages you sent. This cannot be undone.
          </p>
          <p>
            <strong className="text-foreground">Or ask us.</strong> You may also request access to,
            correction of, or deletion of your personal data or account at any time by emailing us
            at <EmailLink />. We will process deletion requests within 30 days. We may keep limited
            information where the law requires or to resolve disputes and prevent abuse. Contact
            form emails are kept in our inbox only as long as needed to respond and keep records.
          </p>
        </Section>

        <Section title="8. Children's Privacy">
          <p>
            The Services are not intended to knowingly collect personal information from children
            under the age of 13 without verifiable parental consent. If you believe a child under
            13 has provided personal information through the Services, please contact us at{' '}
            <EmailLink /> so we can delete it.
          </p>
        </Section>

        <Section title="9. Security">
          <p>
            We use reasonable administrative and technical measures to protect your information,
            including encrypted connections (HTTPS), hashed passwords, and restricted access to our
            systems. No method of electronic storage or transmission is 100% secure, so please use
            a strong, unique password and sign out on shared devices.
          </p>
        </Section>

        <Section title="10. Not Legal Advice">
          <p>
            The guides and resources in the Services are for general information only. They are not
            legal, financial, medical, or mental health advice, and using them does not create a
            professional relationship with us.
          </p>
        </Section>

        <Section title="11. Changes to This Policy">
          <p>
            We may update this Privacy Policy from time to time. When we do, we will post the
            updated version on this page and update the Effective Date above.
          </p>
        </Section>

        <Section title="12. Contact Us">
          <p>If you have any questions about this Privacy Policy or your data, please contact us:</p>
          <address className="not-italic leading-relaxed text-foreground/80">
            The Ide Project Inc.
            <br />
            Email: <EmailLink />
            <br />
            Website:{' '}
            <a
              href="https://ideproject.org"
              className="text-accent underline underline-offset-4 hover:text-accent/80"
            >
              https://ideproject.org
            </a>
            <br />
            6600 Trail Bluff Dr.
            <br />
            EIN: 42-3444456
          </address>
          <p>
            You can also use our{' '}
            <Link
              href="/contact"
              className="text-accent underline underline-offset-4 hover:text-accent/80"
            >
              contact form
            </Link>
            .
          </p>
        </Section>
      </div>
    </article>
  )
}
