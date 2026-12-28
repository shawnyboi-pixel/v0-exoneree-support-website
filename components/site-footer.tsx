import Link from 'next/link'
import Image from 'next/image'
import { MailingAddress } from './mailing-address'

export function SiteFooter() {
  return (
    <footer className="bg-background">
      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8 lg:py-12">
        <div className="grid gap-8 md:grid-cols-3 lg:gap-12">
          <div>
            <div className="mb-4 flex items-center gap-2.5">
              <Image src="/ide-project-logo.jpg" alt="" width={200} height={250} className="h-8 w-auto" />
              <span className="text-base font-semibold text-foreground lg:text-lg">
                The Ide Project
              </span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-foreground/60 lg:text-base">
              The Ide Project is a youth-led organization that uses innovation to rehabilitate post-release exonerees.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground/80 lg:text-base">
              Resource Pages
            </h3>
            <nav
              className="flex flex-col gap-2"
              aria-label="Footer navigation"
            >
              <Link
                href="/"
                className="text-sm text-foreground/60 transition-colors hover:text-foreground lg:text-base"
              >
                Home
              </Link>
              <Link
                href="/financial-literacy"
                className="text-sm text-foreground/60 transition-colors hover:text-foreground lg:text-base"
              >
                Financial Literacy
              </Link>
              <Link
                href="/organizations"
                className="text-sm text-foreground/60 transition-colors hover:text-foreground lg:text-base"
              >
                Support Organizations
              </Link>
              <Link
                href="/privacy"
                className="text-sm text-foreground/60 transition-colors hover:text-foreground lg:text-base"
              >
                Privacy Policy
              </Link>
            </nav>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground/80">
              Get Involved
            </h3>
            <p className="mb-3 text-sm leading-relaxed text-foreground/60">
              Exonerees, families, and supporters can all find ways to help.
            </p>
            <Link
              href="/general-resources"
              className="text-sm font-medium text-foreground transition-colors hover:text-foreground/80"
            >
              View Helpful Resources &rarr;
            </Link>
            <MailingAddress className="mt-6" />
          </div>
        </div>

        <div className="mt-10 border-t border-border/50 pt-6">
          <p className="text-center text-sm text-foreground/60">
            &copy; 2026 The Ide Project. All rights reserved. The Ide Project is a registered 501(c)(3) nonprofit organization.
          </p>
        </div>
      </div>
    </footer>
  )
}
