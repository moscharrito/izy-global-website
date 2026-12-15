/**
 * Single source of truth for the SMS program terms and the mobile opt-in
 * privacy statement.
 *
 * This text is reproduced verbatim as supplied for carrier / A2P 10DLC
 * campaign registration — do not reword, reorder, or "fix" it. The mixed
 * straight and curly quotation marks around STOP and HELP are intentional
 * and match the source exactly.
 *
 * Rendered in two places:
 *   - /sms-terms            — the standalone page carriers are pointed at
 *   - /#sms-terms           — the section on the home page
 *
 * `revealTerms` / `revealPrivacy` carry the home page's scroll-reveal
 * classes. The standalone page omits them, because only the home page runs
 * the IntersectionObserver that adds `.in`; without it, `.reveal` elements
 * would stay at opacity 0.
 */
export function SmsPolicy({
  revealTerms = '',
  revealPrivacy = '',
}: {
  revealTerms?: string;
  revealPrivacy?: string;
}) {
  return (
    <div className="policy-grid">
      <article
        className={`policy glass ${revealTerms}`.trim()}
        aria-labelledby="smsTermsHeading"
      >
        <span className="policy-kicker">Text messaging program</span>
        <h3 id="smsTermsHeading">Izy Global Services LLC SMS Terms</h3>
        <ol>
          <li>
            When you opt-in to Izy Global Services LLC, you agree to receive pharmacy
            prescription delivery and pickup notifications text messages related to
            notifications about prescription deliveries and pickups, including delivery
            windows and pickup reminders.
          </li>
          <li>
            You can cancel the SMS service at any time. Just text &quot;STOP&#8221;. After you
            send the SMS message &quot;STOP&quot; to us, we will send you an SMS message to
            confirm that you have been unsubscribed. After this, you will no longer receive
            SMS messages from us. If you want to join again, just sign up as you did the
            first time and we will start sending SMS messages to you again.
          </li>
          <li>
            If you are experiencing issues with the messaging program you can reply with the
            keyword &#8220;HELP&#8221; for more assistance, or you can get help directly at{' '}
            <a href="mailto:contracts@izyglobalservices.com">contracts@izyglobalservices.com</a>.
          </li>
          <li>Carriers are not liable for delayed or undelivered messages.</li>
          <li>
            As always, message and data rates may apply for any messages sent to you from us
            and to us from you. You will receive Message frequency may vary. If you have any
            questions about your text plan or data plan, it is best to contact your wireless
            provider.
          </li>
        </ol>
      </article>

      <article
        className={`policy privacy ${revealPrivacy}`.trim()}
        aria-labelledby="smsPrivacyHeading"
      >
        <span className="policy-kicker">Privacy</span>
        <h3 id="smsPrivacyHeading">Izy Global Services LLC Privacy Policy</h3>
        <p>
          Izy Global Services LLC will not share consumer opt-in data and consent with any
          third parties for their own use case; excluding aggregators and providers of the
          Text Messaging services.
        </p>
      </article>
    </div>
  );
}
