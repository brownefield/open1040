import type { Metadata } from 'next';
import Link from 'next/link';
import { InfoCard, InfoPage, InfoSection } from '@/components/site/InfoPage';
import { SITE_LEGAL } from '@/lib/legal';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Why TaxClarity exists, who builds it, and how it works with tax software and professionals.',
};

const mail = `mailto:${SITE_LEGAL.contactEmail}`;

export default function AboutPage() {
  return (
    <InfoPage
      label="About"
      title="Clarity before the return."
      intro={
        <p>
          Most tax stress isn’t the math. It’s not knowing what you need, what you’re missing, or
          whether your situation is simple. TaxClarity answers those questions first.
        </p>
      }
    >
      <InfoSection title="What we do">
        <p>
          TaxClarity prepares the taxpayer, not the return. Our tools help you gather your
          documents, spot what’s missing and line up questions, so whoever files your return,
          software or a professional, starts with a clear picture.
        </p>
        <ul>
          <li>
            <Link href="/prepare">Tax Readiness</Link>: a checklist and summary you can hand to your
            preparer.
          </li>
          <li>
            <Link href="/get-due-dates">GET Due Date Finder</Link>: your next Hawaii General Excise
            Tax due dates, and how to file when you earned nothing.
          </li>
          <li>
            <Link href="/open1040">Open1040</Link>: a free, open-source worksheet for simple federal
            returns that tells you plainly when you’re out of scope.
          </li>
          <li>Overtime Clarity: see what overtime really nets you after taxes.</li>
        </ul>
      </InfoSection>

      <InfoSection title="Who builds it">
        <p>
          TaxClarity is a public service project of {SITE_LEGAL.entityName}, a Hawaii company that
          builds systems and tools that serve real people. The code is open on{' '}
          <a href="https://github.com/brownefield/open1040" target="_blank" rel="noreferrer">
            GitHub
          </a>{' '}
          for anyone to read.
        </p>
      </InfoSection>

      <InfoSection title="How we work">
        <ul>
          <li>Core tools stay free, with no surprise paywalls.</li>
          <li>Tools run in your browser, and we don’t save what you enter.</li>
          <li>No ads, no data selling.</li>
        </ul>
        <p>
          Details are on our <Link href="/privacy">Privacy</Link> page.
        </p>
      </InfoSection>

      <InfoCard label="Not advice">
        <p>
          TaxClarity is an organization and readiness tool. It does not file returns and does not
          provide tax, legal, accounting or financial advice. See our{' '}
          <Link href="/terms" className="font-semibold underline underline-offset-4">
            Terms of Use
          </Link>
          .
        </p>
      </InfoCard>

      <InfoSection title="Get in touch">
        <p>
          CPAs and enrolled agents can join our free pilot for the 2027 filing season. Email{' '}
          <a href={mail}>{SITE_LEGAL.contactEmail}</a> with your firm name.
        </p>
      </InfoSection>
    </InfoPage>
  );
}
