import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Privacy Policy | The Ide Project',
  description:
    'How The Ide Project collects, uses, and protects personal information on our website and app.',
}

const LAST_UPDATED = 'December 27, 2026'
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

export default function PrivacyPolicyPage() {
  return (
    <article className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <header className="mb-12">
          <h1 className="mb-4 font-serif text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            <span className="text-balance">Privacy Policy</span>
          </h1>
          <p className="text-sm text-foreground/60">Last updated: {LAST_UPDATED}</p>
          <p className="mt-6 text-base leading-relaxed text-foreground/80">
            The Ide Project (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) is a youth-led
            501(c)(3) nonprofit that supports people rebuilding their lives after wrongful
            conviction. This policy explains what information we collect through our website and
            our related app (together, the &quot;Services&quot;), how we use it, and the choices
            you have. We know that many of the people we serve have good reason to be careful
            with their personal information, so we collect as little as we need.
          </p>
        </header>

        <Section title="Information we collect">
          <p>
            <strong className="text-foreground">Information you give us</strong>
          </p>
          <BulletList
            items={[
              'Account details: your name, email address, and password (stored only as a secure hash), and the account type you choose (exoneree, volunteer, or support advisor).',
              'Profile details you choose to add: a profile photo, bio, location, and phone number. You decide whether your profile is visible to others.',
              'Messages you send to other members through the Services.',
              'Questions and answers you post on our guides and Q&A pages.',
              'Items you save, such as guides and resources.',
              'Contact form submissions: your name, email address, subject, and message.',
            ]}
          />
          <p>
            <strong className="text-foreground">Information collected automatically</strong>
          </p>
          <BulletList
            items={[
              'Session information when you sign in, including your IP address and browser or device type, used to keep your account secure.',
              'Activity within your account, such as which pages and guides you view or save, used to personalize the Services.',
              'Basic, aggregated website analytics (page views and general usage) through Vercel Analytics.',
              'Two small cookies that remember your choices on the welcome screen (see Cookies below).',
            ]}
          />
          <p>
            We do not ask for, and you should never send us, sensitive information such as your
            Social Security number, case file details, or financial account numbers.
          </p>
        </Section>

        <Section title="How we use your information">
          <BulletList
            items={[
              'To create and secure your account and let you sign in.',
              'To provide the features of the Services, including guides, saved resources, messaging, and community Q&A.',
              'To respond to inquiries sent through the contact form and to provide support.',
              'To improve the Services and understand which resources are most useful.',
              'To protect the Services and our members from abuse, fraud, and security threats.',
              'To meet legal obligations.',
            ]}
          />
          <p>
            We do not sell your personal information, and we do not use it for advertising.
          </p>
        </Section>

        <Section title="Who can see your information">
          <BulletList
            items={[
              'Other members: your name and profile photo appear in messages and Q&A you take part in. Your fuller profile is visible to others only if you leave profile visibility turned on in your account settings.',
              'Our team: a small number of authorized Ide Project staff and volunteers can access information as needed to run and support the Services.',
              'Service providers: we use trusted companies to run the Services. These include Vercel (hosting, analytics, and file storage), Neon (database), and Resend (email delivery). They process information only on our behalf.',
              'Legal reasons: we may disclose information if required by law, or to protect the safety and rights of our members, the public, or The Ide Project.',
            ]}
          />
          <p>
            Messages are not end-to-end encrypted. Please do not share anything through the
            Services that you would not want a recipient to have.
          </p>
        </Section>

        <Section title="Cookies">
          <p>We use two first-party cookies, each lasting up to one year:</p>
          <BulletList
            items={[
              <span key="id">
                <code className="rounded bg-muted px-1.5 py-0.5 text-sm">ide_user_id</code>{' '}
                is a randomly generated identifier that lets us recognize a returning visitor.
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
            You can clear these cookies at any time in your browser settings or by using the
            reset option in the site header.
          </p>
        </Section>

        <Section title="How long we keep information">
          <p>
            We keep account information for as long as your account is active. Contact form
            messages are kept in our email inbox for as long as needed to respond and keep
            records. When you ask us to delete your account, we remove your profile, saved
            items, and uploaded photo. Messages you sent to other members and Q&A posts may be
            deleted or anonymized. We may keep limited information where the law requires or to
            resolve disputes and prevent abuse.
          </p>
        </Section>

        <Section title="Your choices and rights">
          <BulletList
            items={[
              'Access and update: you can view and edit your profile information in your account settings.',
              'Visibility: you can hide your profile from other members in your account settings.',
              'Delete: you can ask us to delete your account and personal information.',
              'Copy: you can ask for a copy of the personal information we hold about you.',
            ]}
          />
          <p>
            To make a request, email us at{' '}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-accent underline underline-offset-4 hover:text-accent/80"
            >
              {CONTACT_EMAIL}
            </a>
            . We may need to confirm it is really you before acting on the request. Depending on
            where you live, you may have additional rights under local privacy laws, and we will
            honor them.
          </p>
        </Section>

        <Section title="Security">
          <p>
            We protect information with measures such as encrypted connections (HTTPS), hashed
            passwords, and restricted access to our systems. No online service can be completely
            secure, so please use a strong, unique password and sign out on shared devices.
          </p>
        </Section>

        <Section title="Children">
          <p>
            The Services are not directed to children under 13, and we do not knowingly collect
            personal information from them. If you believe a child has given us personal
            information, contact us and we will delete it.
          </p>
        </Section>

        <Section title="Not legal advice">
          <p>
            The guides and resources on the Services are for general information only. They are
            not legal, financial, medical, or mental health advice, and using them does not
            create a professional relationship with us.
          </p>
        </Section>

        <Section title="Changes to this policy">
          <p>
            We may update this policy from time to time. When we do, we will change the
            &quot;Last updated&quot; date above, and for significant changes we will post a
            notice on the Services.
          </p>
        </Section>

        <Section title="Contact us">
          <p>
            Questions about this policy or your information? Email{' '}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-accent underline underline-offset-4 hover:text-accent/80"
            >
              {CONTACT_EMAIL}
            </a>{' '}
            or use our{' '}
            <Link
              href="/contact"
              className="text-accent underline underline-offset-4 hover:text-accent/80"
            >
              contact form
            </Link>
            .
          </p>
          <address className="not-italic text-sm leading-relaxed text-foreground/70">
            The Ide Project
            <br />
            6600 Trail Bluff Dr.
            <br />
            EIN: 42-3444456
          </address>
        </Section>
      </div>
    </article>
  )
}
