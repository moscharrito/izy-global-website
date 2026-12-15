import type { Metadata } from 'next';
import Link from 'next/link';
import { SmsPolicy } from '@/components/SmsPolicy';

export const metadata: Metadata = {
  title: 'SMS Terms & Privacy — Izy Global Services LLC',
  description:
    'Text messaging program terms and mobile opt-in privacy policy for Izy Global Services LLC pharmacy prescription delivery and pickup notifications.',
  robots: { index: true, follow: true },
};

export default function SmsTermsPage() {
  return (
    <>
      {/* Slim dark bar so the page still reads as part of the site */}
      <header className="site">
        <div className="wrap nav">
          <Link className="brand" href="/" aria-label="Izy Global Services LLC — home">
            <span className="brand-mark" aria-hidden="true">
              <span>IG</span>
            </span>
            <span className="brand-text">
              <strong>IZY GLOBAL SERVICES</strong>
              <small>LLC · Service-Disabled Veteran-Owned</small>
            </span>
          </Link>
        </div>
      </header>

      <main id="main">
        <section className="block">
          <div className="wrap">
            <div className="sec-head">
              <span className="eyebrow">Policies</span>
              <h1>SMS terms &amp; privacy</h1>
              <p>
                Text messaging program terms for prescription delivery and pickup
                notifications, and how we handle mobile opt-in data.
              </p>
            </div>

            <SmsPolicy />

            <p className="policy-note">
              Questions about the messaging program? Email{' '}
              <a href="mailto:contracts@izyglobalservices.com">
                contracts@izyglobalservices.com
              </a>
              .
            </p>
            <p className="policy-note">
              <Link href="/">← Back to Izy Global Services</Link>
            </p>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div className="foot-bottom" style={{ paddingTop: 0 }}>
            <span>
              © {new Date().getFullYear()} Izy Global Services LLC. All rights reserved.
            </span>
            <span>Texas-based · Serving clients nationwide</span>
          </div>
        </div>
      </footer>
    </>
  );
}
