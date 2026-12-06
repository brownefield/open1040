import type { Metadata } from 'next';
import Link from 'next/link';
import { InfoCard, InfoPage, InfoSection } from '@/components/site/InfoPage';
import { SITE_LEGAL } from '@/lib/legal';

export const metadata: Metadata = {
  title: 'Privacy',
  description:
    'What TaxClarity does and does not do with your information. Free tools run in your browser, and we don’t save what you enter.',
};

const mail = `mailto:${SITE_LEGAL.contactEmail}`;

export default function PrivacyPage() {
  return (
    <InfoPage
      label="Privacy"
      title="Your answers stay with you."
      intro={
        <p>
          TaxClarity’s free tools are built to run in your browser. This page explains, tool by
          tool, where your information goes and where it doesn’t.
        </p>
      }
      updated={SITE_LEGAL.lastUpdated}
    >
      <InfoCard label="The short version">
        <ul>
          <li>We don’t ask you to create an account.</li>
          <li>We don’t save the answers you type into our free tools on our servers.</li>
          <li>We don’t use advertising or tracking cookies.</li>
          <li>We may count page visits with a cookieless counter that never sees what you type.</li>
          <li>We don’t sell or share your information.</li>
        </ul>
      </InfoCard>

      <InfoSection title="Tax Readiness">
        <p>
          So you can finish over more than one sitting, Tax Readiness saves your answers in your
          browser’s own storage on the device you’re using. They are not sent to us.
        </p>
        <ul>
          <li>
            <strong>Start over</strong> on the first step clears the saved answers from that
            browser. Clearing your browser’s site data does the same.
          </li>
          <li>
            On a shared or public computer, use Start over when you’re done, because the next person
            using that browser could see your answers.
          </li>
          <li>
            <strong>Save as PDF</strong> and <strong>Copy</strong> happen on your device.
          </li>
          <li>
            <strong>Email</strong> opens your own email app with the summary filled in. You choose
            whether to send it and who gets it, and it goes from your email account, not ours. We
            don’t receive a copy.
          </li>
          <li>
            If your preparer sent you a link, that link carries the preparer’s name and email so the
            page can show them. It doesn’t send anything to the preparer or to us.
          </li>
        </ul>
      </InfoSection>

      <InfoSection title="GET Due Date Finder">
        <p>
          The GET Due Date Finder works out your due dates in your browser. It doesn’t save your
          choices or send them to us.
        </p>
      </InfoSection>

      <InfoSection title="Open1040">
        <p>
          Open1040 keeps what you enter only in the page’s memory. Closing or refreshing the tab
          erases it. It asks for only the last four digits of your Social Security number, for your
          own reference, and never the full number.
        </p>
        <p>
          Reading a W-2 photo with the standard reader happens in your browser. Open1040 may offer
          an optional enhanced reader when the standard one can’t read a photo clearly. It only runs
          if you choose it. If you do, your W-2 image passes through our server to Anthropic, the AI
          company that reads it and returns the numbers. We don’t save the image. Anthropic handles
          it under its own commercial terms and privacy policy. If you’d rather not send the image
          anywhere, type the numbers in by hand instead.
        </p>
      </InfoSection>

      <InfoSection title="Overtime Clarity">
        <p>
          Overtime Clarity runs at its own address. This page covers taxclarity.io; check that
          tool’s own page for how it handles what you enter.
        </p>
      </InfoSection>

      <InfoSection title="When you email us">
        <p>
          If you write to <a href={mail}>{SITE_LEGAL.contactEmail}</a>, for example to join the
          preparer pilot, we receive what you send and use it to reply and to run the pilot. We
          don’t add you to a marketing list. Ask us any time and we’ll delete your messages.
        </p>
      </InfoSection>

      <InfoSection title="What our host sees">
        <p>
          TaxClarity is hosted on Vercel. Like any website, the hosting servers may record basic
          technical details of each visit, such as your IP address, browser type and the page you
          asked for, to keep the site secure and running. These records don’t include the answers
          you type into the tools.
        </p>
      </InfoSection>

      <InfoSection title="Visit counts">
        <p>
          To learn which pages people find useful, we may count visits with Vercel Web Analytics. It
          records things like the page you opened, the site that sent you, and your browser, device
          type and country. It doesn’t use cookies, it doesn’t follow you to other sites, and it
          never sees the answers you type into the tools.
        </p>
      </InfoSection>

      <InfoSection title="Children">
        <p>TaxClarity is meant for adults and isn’t directed to children under 13.</p>
      </InfoSection>

      <InfoSection title="Changes and questions">
        <p>
          If how we handle information changes, we’ll update this page and the date at the top.
          Questions go to <a href={mail}>{SITE_LEGAL.contactEmail}</a>. See also our{' '}
          <Link href="/terms">Terms of Use</Link>.
        </p>
        <p>TaxClarity is run by {SITE_LEGAL.entityName}.</p>
      </InfoSection>
    </InfoPage>
  );
}
