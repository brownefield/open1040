import type { Metadata } from 'next';
import Link from 'next/link';
import { InfoCard, InfoPage, InfoSection } from '@/components/site/InfoPage';
import { SITE_LEGAL } from '@/lib/legal';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description:
    'The plain-language terms for using TaxClarity. TaxClarity is a readiness tool, not tax, legal or financial advice.',
};

const mail = `mailto:${SITE_LEGAL.contactEmail}`;

export default function TermsPage() {
  return (
    <InfoPage
      label="Terms of Use"
      title="Plain terms for a plain tool."
      intro={
        <p>
          These terms apply when you use taxclarity.io and its free tools. By using the site, you
          agree to them.
        </p>
      }
      updated={SITE_LEGAL.lastUpdated}
    >
      <InfoCard label="Most important">
        <p>
          <strong>TaxClarity is not tax, legal or financial advice.</strong> It helps you get
          organized and understand your situation. It does not prepare or file your return, and it
          does not replace a qualified tax professional.
        </p>
      </InfoCard>

      <InfoSection title="What TaxClarity is">
        <p>
          TaxClarity is a set of readiness and organization tools from {SITE_LEGAL.entityName}. It
          helps you see what you have, what’s missing and what to ask. It is not a CPA firm, a tax
          preparer or a law firm, and it is not part of or endorsed by the IRS or any state tax
          agency.
        </p>
      </InfoSection>

      <InfoSection title="Your responsibility">
        <ul>
          <li>
            You are responsible for your own tax return and for checking any figure before you rely
            on it.
          </li>
          <li>Estimates and checklists are general and may not fit your situation.</li>
          <li>
            Tax rules change. If something matters, confirm it with the IRS, your state or a
            professional.
          </li>
        </ul>
      </InfoSection>

      <InfoSection title="Free tools and paid services">
        <p>
          The core tools on this site are free. If we offer an optional paid service, its price and
          any extra terms will be shown to you before you pay, and those terms will apply to that
          service.
        </p>
      </InfoSection>

      <InfoSection title="Using the site fairly">
        <p>
          Please don’t misuse the site: no attempts to break, overload or gain unauthorized access
          to it, no use for anything unlawful, and no presenting its output as official government
          or professional advice.
        </p>
      </InfoSection>

      <InfoSection title="Open source">
        <p>
          The site’s code is open source under the MIT License, and you may use it under that
          license. The TaxClarity name and logo are not part of that license.
        </p>
      </InfoSection>

      <InfoSection title="No warranty">
        <p>
          The site and its tools are provided “as is” and “as available,” without warranties of any
          kind. We work to keep them accurate, but we don’t promise they are complete, correct,
          current or always available.
        </p>
      </InfoSection>

      <InfoSection title="Limits on liability">
        <p>
          To the fullest extent the law allows, {SITE_LEGAL.entityName} and the people who build
          TaxClarity are not liable for any loss or damage from using the site, including errors in
          estimates, missed deductions or credits, penalties or interest.
        </p>
      </InfoSection>

      <InfoSection title="Other sites">
        <p>
          The site links to other services, such as GitHub and your own email app. Those services
          have their own terms, and we aren’t responsible for them.
        </p>
      </InfoSection>

      <InfoSection title="Changes, law and contact">
        <p>
          We may update these terms. When we do, we’ll change the date at the top, and using the
          site after that means you accept the new version. These terms are governed by the laws of
          the State of {SITE_LEGAL.governingState}.
        </p>
        <p>
          Questions go to <a href={mail}>{SITE_LEGAL.contactEmail}</a>. See also our{' '}
          <Link href="/privacy">Privacy</Link> page.
        </p>
      </InfoSection>
    </InfoPage>
  );
}
